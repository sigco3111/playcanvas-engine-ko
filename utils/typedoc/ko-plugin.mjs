import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { copyFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { Converter, Renderer } from 'typedoc';

const themeKorean = {
    theme_hierarchy_summary: '계층 요약',
    theme_hierarchy_view_summary: '계층 요약 보기',
    theme_loading: '불러오는 중...',
    theme_folder: '폴더',
    theme_copy: '복사',
    theme_copied: '복사했습니다!',
    theme_normally_hidden: '현재 필터 설정에서는 일반적으로 이 멤버가 표시되지 않습니다.',
    theme_hierarchy_expand: '펼치기',
    theme_hierarchy_collapse: '접기',
    theme_search_no_results_found_for_0: '{0}에 대한 검색 결과가 없습니다.',
    theme_search_placeholder: '문서 검색',
    tag_example: '예제',
    tag_remarks: '참고 사항',
    tag_throws: '예외',
    tag_see: '관련 항목',
    tag_deprecated: '지원 중단 예정',
    tag_since: '추가된 버전',
    tag_template: '타입 매개변수',
    flag_optional: '선택 사항',
    failed_to_resolve_link_to_0_in_comment_for_1: '{1} 주석에서 "{0}" 링크를 확인할 수 없습니다.',
    output_0_could_not_be_generated: '위 오류로 인해 {0} 출력을 생성하지 못했습니다.',
    output_0_generated_at_1: '{1}에 {0} 출력을 생성했습니다.'
};

const categoryNames = new Map(Object.entries({
    'Animation': '애니메이션', 'Animation (Legacy)': '애니메이션(레거시)',
    'Annotations': '주석', 'Asset': '에셋', 'Camera': '카메라',
    'Controllers': '컨트롤러', 'Debug': '디버그', 'Exporter': '내보내기',
    'Framework': '프레임워크', 'Gaussian Splatting': '가우시안 스플래팅',
    'Gizmo': '기즈모', 'Graphics': '그래픽', 'Input': '입력',
    'Input Devices': '입력 장치', 'Math': '수학', 'Other': '기타', 'Physics': '물리',
    'Post-Processing': '후처리', 'Rendering': '렌더링', 'Script': '스크립트',
    'Sound': '사운드', 'Supporting Types': '보조 타입', 'User Interface': '사용자 인터페이스'
}));

/**
 * Translate only rendered TypeDoc prose. Reflection names, signatures, inline links,
 * code examples, source URLs, and the engine's source/runtime remain untouched.
 * The catalog is keyed by the exact upstream text so edits upstream cannot silently
 * pick up a translation for a different version of a sentence.
 *
 * @param {import('typedoc').Application} app - The TypeDoc application.
 */
export function load(app) {
    app.internationalization.addTranslations('ko', themeKorean);
    const catalog = JSON.parse(readFileSync(new URL('./ko-catalog.json', import.meta.url), 'utf8'));
    app.renderer.on(Renderer.EVENT_BEGIN, () => {
        app.renderer.postRenderAsyncJobs.push(async ({ outputDirectory }) => {
            const assets = join(outputDirectory, 'assets');
            await mkdir(assets, { recursive: true });
            await Promise.all(['NotoSansKR.woff2', 'NotoSansKR-OFL.txt'].map(file =>
                copyFile(new URL(`../../examples/src/static/fonts/${file}`, import.meta.url), join(assets, file))
            ));
        });
    });
    app.renderer.on(Renderer.EVENT_BEGIN, ({ project }) => {
        let localized = 0;
        let proseParts = 0;
        // Walk the reflection tree rather than project.reflections: members merged in from ignored
        // base classes during conversion are rendered on the derived class page but are not always
        // registered in the project map.
        const allReflections = [];
        const seenReflections = new Set();
        const collect = node => {
            if (!node || typeof node !== 'object' || seenReflections.has(node)) return;
            if (typeof node.kind === 'number') {
                seenReflections.add(node);
                allReflections.push(node);
            }
            for (const child of node.children || []) collect(child);
            for (const sig of [node.getSignature, node.setSignature, ...(node.signatures || [])]) collect(sig);
            for (const param of node.typeParameters || []) collect(param);
            for (const param of node.parameters || []) collect(param);
        };
        collect(project);
        for (const reflection of Object.values(project.reflections)) collect(reflection);
        for (const reflection of allReflections) {
            const containers = [reflection, ...(reflection.groups || [])];
            for (const container of containers) {
                for (const category of container.categories || []) {
                    category.title = categoryNames.get(category.title) ?? category.title;
                }
            }
            const comment = reflection.comment;
            if (!comment) continue;
            // TransformFeedback's English summary has a doubled backtick: TypeDoc mistakes part of
            // the walkthrough for inline code. Repair the exact known prefix, preserving both examples.
            const repair = catalog.summaryRepairs?.[reflection.name];
            const summaryRepaired = repair?.prefix?.every(({ kind, text }, i) =>
                comment.summary[i]?.kind === kind && comment.summary[i]?.text === text);
            if (summaryRepaired) {
                const count = repair.prefix.filter(({ kind, text }) => kind === 'text' && /[A-Za-z]{2,}/.test(text)).length;
                proseParts += count;
                localized += count;
                comment.summary.splice(0, repair.prefix.length, { kind: 'text', text: repair.korean });
            }
            const summaries = catalog.summaries[reflection === project ? "@project" : reflection.name];
            if (summaries) {
                for (const [index, section] of Object.entries(summaries)) {
                    const part = comment.summary[Number(index)];
                    if (part?.kind === 'text' && part.text === section.source) {
                        part.text = section.korean;
                        localized++;
                    }
                }
            }
            for (const parts of [comment.summary, ...comment.blockTags.map(tag => tag.content)]) {
                const original = parts.map(part => part.text);
                for (const [index, part] of parts.entries()) {
                    if (part.kind !== 'text' || (summaryRepaired && parts === comment.summary && index === 0)) continue;
                    const isProse = /[A-Za-z]{2,}/.test(part.text);
                    const id = createHash('sha256').update(part.text).digest('hex');
                    const contextual = catalog.contextProse?.[id]?.find(entry =>
                        (!entry.symbol || entry.symbol === reflection.name) &&
                    entry.previous === (original[index - 1] ?? null) && entry.following === (original[index + 1] ?? null));
                    if (!isProse && !contextual) continue;
                    proseParts++;
                    if (contextual) {
                        part.text = contextual.korean;
                        localized++;
                    } else if (Object.hasOwn(catalog.prose, id)) {
                        part.text = catalog.prose[id];
                        localized++;
                    }
                }
            }
        }
        app.logger.info(`Korean API catalog: ${localized} of ${proseParts} prose parts localized.`);
    }, 1000);
}
