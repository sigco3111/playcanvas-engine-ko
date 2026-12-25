import { zipSync, strToU8, strFromU8 } from 'fflate';

import { VERSION } from './constants.mjs';
import { getExampleSnapshot } from './example-snapshot.mjs';
import { categoryLabel, exampleLabel } from './ko-labels.mjs';
import { readState } from './url-state.mjs';

// matches the module specifier of `from '...'`, side-effect `import '...'`, and dynamic `import('...')`
const IMPORT_RE = /(\b(?:from|import)[\s(]*)(['"])([^'"\n]+)\2/g;

// matches runtime asset url string literals like './assets/x.glb' or '/scripts/y.js'
const ASSET_RE = /['"`](\.?\/(?:assets|scripts)\/[\w./-]+)['"`]/g;

// files imported for their raw text contents (mirrors the iframe runtime's blob behavior)
const RAW_EXT = /\.(?:vert|frag|wgsl|glsl|html|css|txt)$/;

// the `// @config` comment block (browser-safe copy of utils/example-source.mjs configRegex)
const CONFIG_RE = /^[ \t]*\/\/ @config[ \t]*(?:\r?\n[ \t]*\/\/[^\r\n]*)*(?:\r?\n|$)/gm;

// Resolve relative to the gallery so project downloads work on a GitHub Pages subpath.
const STATIC_BASE = new URL('./static', document.baseURI).href;

// install the newest published release; the exact dev/beta version the site runs is often unpublished
const PC_RANGE = 'latest';

const OBSERVER_VERSION = '1.7.1';
const VITE_VERSION = '8.4.5';
const KOREAN_UI_FONT = '/assets/fonts/NotoSansKR.woff2';

// license files whose terms require them to ship with the assets they cover, mapped to those
// assets' url prefixes. attribution is preserved generally via @credit -> CREDITS.md; this
// co-locates the actual file only when its assets are bundled, avoiding blanket sidecar probing.
const COLOCATED_LICENSES = {
    '/assets/spine/celestial-circus/license.txt': ['/assets/spine/celestial-circus/'],
    '/assets/spine/snowglobe/license.txt': ['/assets/spine/snowglobe/'],
    '/assets/spine/spineboy/license.txt': ['/assets/spine/spineboy/'],
    '/assets/fonts/roboto-license.txt': [
        '/assets/fonts/roboto-regular.json',
        '/assets/fonts/roboto-bold.json',
        '/assets/fonts/roboto-hangul-regular.json',
        '/assets/fonts/roboto-hangul-bold.json'
    ],
    '/assets/fonts/DemoColorEmoji-OFL.txt': ['/assets/fonts/DemoColorEmoji.woff2'],
    '/assets/fonts/NotoSansKR-OFL.txt': ['/assets/fonts/roboto-hangul-', '/assets/fonts/NotoSansKR.woff2'],
    '/assets/fonts/roboto-extralight-license.txt': ['/assets/fonts/roboto-extralight.json']
};

/**
 * @param {string} spec - Import specifier.
 * @param {Set<string>} vendored - Collects relative asset-module paths to vendor (e.g. 'assets/scripts/misc/x.mjs').
 * @returns {string} Rewritten specifier.
 */
const rewriteSpec = (spec, vendored) => {
    if (spec === 'examples/context') {
        return './context.mjs';
    }
    if (spec.startsWith('examples/assets/')) {
        const rel = spec.slice('examples/'.length);
        if (/\.(?:mjs|js)$/.test(rel)) {
            vendored.add(rel);
        }
        return `./${rel}`;
    }
    if (/^\.{1,2}\//.test(spec) && RAW_EXT.test(spec.split('?')[0])) {
        return `${spec}?raw`;
    }
    return spec;
};

/**
 * @param {string} source - Module source.
 * @param {Set<string>} vendored - Collects asset-module paths to vendor.
 * @returns {string} Source with import specifiers rewritten for a standalone project.
 */
const rewriteImports = (source, vendored) => source.replace(IMPORT_RE, (m, pre, q, spec) => {
    const next = rewriteSpec(spec, vendored);
    return next === spec ? m : `${pre}${q}${next}${q}`;
});

/**
 * Strips the @config block then trims leading blank lines (mirrors build-examples.mjs transformSource).
 *
 * @param {string} source - The example source.
 * @returns {string} The transformed source.
 */
const transformSource = source => source.replace(CONFIG_RE, '').replace(/^(?:[ \t]*\r?\n)+/, '');

/**
 * @param {string[]} sources - Source strings to scan.
 * @returns {{ urls: string[], dynamic: string[] }} Static asset urls (normalized to '/assets/..') and dynamic-dir prefixes.
 */
const scanAssetUrls = (sources) => {
    const urls = new Set();
    const dynamic = new Set();
    for (const src of sources) {
        if (!src) {
            continue;
        }
        for (const [, raw] of src.matchAll(ASSET_RE)) {
            const u = raw.replace(/^\.?\//, '/');
            const last = u.slice(u.lastIndexOf('/') + 1);
            // no extension on the final segment -> likely a directory used to build urls dynamically
            if (!last.includes('.')) {
                dynamic.add(u);
                continue;
            }
            urls.add(u);
        }
    }
    return { urls: [...urls], dynamic: [...dynamic] };
};

/**
 * An asset can load images from beside itself, which the example source never names. A font
 * loads its texture pages: 'name.png', then 'name1.png', 'name2.png' and so on (mirrors
 * FontHandler). A sprite sheet loads the image its `meta.image` names (mirrors
 * TextureAtlasHandler). A bundled Spine atlas lists its texture page filenames.
 *
 * @param {string} url - Url of a bundled asset.
 * @param {Uint8Array} bytes - The asset's contents.
 * @returns {string[]} Same-directory image URLs referenced by the asset.
 */
const companionImages = (url, bytes) => {
    if (url.startsWith('/assets/spine/') && url.endsWith('.atlas')) {
        const directory = url.slice(0, url.lastIndexOf('/') + 1);
        return [...new Set(strFromU8(bytes).split(/\r?\n/)
            .filter(line => /^[A-Za-z0-9][\w.-]*\.png[ \t]*$/.test(line))
            .map(line => directory + line.trimEnd()))];
    }
    if (!url.endsWith('.json')) {
        return [];
    }
    let data;
    try {
        data = JSON.parse(strFromU8(bytes));
    } catch {
        return [];
    }
    const image = data?.meta?.image;
    if (typeof image === 'string' && !/^(?:[a-z][\w+.-]*:|\/)/i.test(image)) {
        // the site's own path for the image beside the sheet
        return [new URL(image, `https://site${url}`).pathname];
    }
    if (!data?.info || !data.chars) {
        return [];
    }
    const first = url.replace('.json', '.png');
    const count = Array.isArray(data.info.maps) ? data.info.maps.length : 1;
    return Array.from({ length: count }, (_, i) => (i === 0 ? first : first.replace('.png', `${i}.png`)));
};

// mirrors the example's runtime context (examples/context): an empty observer the example seeds itself
/**
 * @param {string} deviceType - Graphics device type.
 * @returns {string} The context shim source.
 */
const renderContextShim = deviceType => /* javascript */ `import { Observer } from '@playcanvas/observer';

export const data = new Observer({});
export const deviceType = ${JSON.stringify(deviceType)};
export const win = window;
`;

/**
 * @param {string} name - Project (package) name.
 * @returns {string} The package.json contents.
 */
const renderPackageJson = name => `${JSON.stringify({
    name,
    private: true,
    version: '0.0.0',
    type: 'module',
    scripts: { dev: 'vite', build: 'vite build', preview: 'vite preview' },
    dependencies: { playcanvas: PC_RANGE, '@playcanvas/observer': OBSERVER_VERSION },
    devDependencies: { vite: VITE_VERSION }
}, null, 2)}\n`;

const VITE_CONFIG = /* javascript */ `import { defineConfig } from 'vite';

export default defineConfig({
    assetsInclude: ['**/*.glb', '**/*.bin', '**/*.wasm'],
    server: { host: '127.0.0.1' },
    preview: { host: '127.0.0.1' }
});
`;

/**
 * @param {string} title - Page title.
 * @param {boolean} hasKoreanUi - Whether the example uses the local Korean UI font.
 * @returns {string} The index.html contents.
 */
const renderIndexHtml = (title, hasKoreanUi) => /* html */ `<!DOCTYPE html>
<html lang="ko">
    <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
        <title>${title.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')}</title>
        <style>${hasKoreanUi ? `
            @font-face { font-family: 'PlayCanvas Korean'; src: url('.${KOREAN_UI_FONT}') format('woff2'); font-weight: 100 900; font-display: swap; }
            body { font-family: 'PlayCanvas Korean', system-ui, sans-serif; }` : ''}
            html, body { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; background: #000; }
            #appInner { position: absolute; inset: 0; }
            #application-canvas { width: 100%; height: 100%; display: block; }
            #controlPanel { position: absolute; top: 0; right: 0; max-height: 100%; overflow: auto; z-index: 1; }
        </style>
    </head>
    <body>
        <div id="appInner"><canvas id="application-canvas"></canvas></div>
        <div id="controlPanel"></div>
        <script type="module" src="/src/main.mjs"></script>
    </body>
</html>
`;

// Classic scripts shipped as assets expect the global `pc` namespace used by the gallery.
const LEGACY_PLAYCANVAS_GLOBAL = /* javascript */ `import * as pc from 'playcanvas';
globalThis.pc = pc;
`;

const MAIN = /* javascript */ `import seed from './data.json';
import { data } from './context.mjs';

import './example.mjs';

// replay the captured control state after the example initializes (mirrors the examples browser)
for (const [path, value] of Object.entries(seed)) {
    if (data.has(path)) {
        data.set(path, value);
    }
}
`;

/**
 * @param {string} title - Example title.
 * @param {string[]} dynamic - Dynamic asset prefixes that were not bundled.
 * @param {string[]} failed - Asset urls that could not be fetched.
 * @returns {string} The README contents.
 */
const renderReadme = (title, dynamic, failed) => {
    let md = /* markdown */ `# ${title}

독립적으로 실행할 수 있는 PlayCanvas 예제입니다. Vite 프로젝트 형식으로 내보냈습니다.

\`\`\`bash
npm install
npm run dev
\`\`\`

터미널에 출력된 로컬 URL을 브라우저에서 여세요.

내보낼 때의 조작 값은 \`src/data.json\`에 저장되어 있으며, 예제를 불러온 뒤 적용됩니다.
`;
    if (VERSION) {
        md += `\n> 배포된 최신 버전인 \`playcanvas@${PC_RANGE}\`를 사용합니다. 이 예제는 \`${VERSION}\`을 기준으로 작성되어 동작이 조금 다를 수 있습니다.\n`;
    }
    if (dynamic.length) {
        md += `\n> **참고:** 아래 에셋은 실행 중에 경로를 정하므로 포함되지 않았습니다. 예제에서 에셋을 불러오려면 인터넷 연결이 필요할 수 있습니다.\n${dynamic.map(d => `> - \`${d}\``).join('\n')}\n`;
    }
    if (failed.length) {
        md += `\n> **경고:** 아래 에셋을 가져오지 못해 포함하지 않았습니다.\n${failed.map(f => `> - \`${f}\``).join('\n')}\n`;
    }
    return md;
};

/**
 * Renders the author-written `@credit` attribution into a standalone CREDITS.md.
 *
 * @param {{ title: string, author: string, source?: string, license?: string }[]} credits - Parsed @credit entries.
 * @returns {string} The CREDITS.md contents.
 */
const renderCredits = credits => `# 출처 및 라이선스

이 예제에서 사용하는 타사 에셋:

${credits.map((c) => {
        const lines = [`## ${c.title}`, `- **제작자:** ${c.author}`];
        if (c.source) {
            lines.push(`- **출처:** ${c.source}`);
        }
        if (c.license) {
            lines.push(`- **라이선스:** ${c.license}`);
        }
        return lines.join('\n');
    }).join('\n\n')}\n`;

/**
 * Builds a standalone, runnable Vite project for a single example and returns the zip bytes.
 *
 * @param {object} opts - Options.
 * @param {Record<string, string>} opts.files - Example source buffers keyed by filename.
 * @param {string} opts.category - Kebab category.
 * @param {string} opts.exampleName - Kebab example name.
 * @param {string} opts.deviceType - Graphics device type to hardcode in the shim.
 * @param {object} opts.data - The example's current control state, replayed after it loads.
 * @param {{ title: string, author: string, source?: string, license?: string }[]} [opts.credits] - Parsed @credit attribution, written to CREDITS.md.
 * @returns {Promise<Uint8Array>} The zip archive bytes.
 */
export const buildProjectZip = async ({ files, category, exampleName, deviceType, data, credits }) => {
    const root = `${category}-${exampleName}`;
    const title = `${categoryLabel(category)} / ${exampleLabel(category, exampleName)}`;
    /** @type {Record<string, Uint8Array>} */
    const out = {};
    /**
     * @param {string} p - Path within the project root.
     * @param {string} text - File contents.
     */
    const add = (p, text) => {
        out[`${root}/${p}`] = strToU8(text);
    };

    /** @type {Set<string>} */
    const vendored = new Set();

    // example source: strip @config, rewrite imports
    add('src/example.mjs', rewriteImports(transformSource(files['example.mjs'] ?? ''), vendored));

    // ship the example's remaining own files (shaders/text) verbatim; the controls UI is dropped
    for (const [name, src] of Object.entries(files)) {
        if (name === 'example.mjs' || name === 'controls.jsx') {
            continue;
        }
        if (/\.(?:mjs|js)$/.test(name)) {
            add(`src/${name}`, rewriteImports(src, vendored));
        } else {
            add(`src/${name}`, src);
        }
    }

    // vendor non-published asset modules (e.g. assets/scripts/misc/*.mjs), recursing into their imports
    /** @type {Set<string>} */
    const vendoredSeen = new Set();
    /** @type {string[]} */
    const failed = [];
    /**
     * @param {string} rel - Asset-relative module path (e.g. 'assets/scripts/misc/x.mjs').
     * @returns {Promise<void>} Resolves once the module (and its imports) are vendored.
     */
    const vendorModule = async (rel) => {
        if (vendoredSeen.has(rel)) {
            return;
        }
        vendoredSeen.add(rel);
        const res = await fetch(`${STATIC_BASE}/${rel}`);
        if (!res.ok) {
            failed.push(`/${rel}`);
            return;
        }
        /** @type {Set<string>} */
        const nested = new Set();
        add(`src/${rel}`, rewriteImports(await res.text(), nested));
        await Promise.all([...nested].map(vendorModule));
    };
    await Promise.all([...vendored].map(vendorModule));

    // Discover assets before scaffolding so the standalone entry can initialize classic scripts.
    const { urls, dynamic } = scanAssetUrls(Object.entries(files).filter(([name]) => /\.(m?js|css)$/.test(name)).map(([, src]) => src));
    const hasKoreanUi = Object.values(files).some(source => /['"]PlayCanvas Korean['"]/.test(source));
    if (hasKoreanUi && !urls.includes(KOREAN_UI_FONT)) {
        urls.push(KOREAN_UI_FONT);
    }

    // scaffold
    add('src/context.mjs', renderContextShim(deviceType));
    add('src/data.json', `${JSON.stringify(data ?? {}, null, 2)}\n`);
    const requiresLegacyGlobal = urls.some(url => /^\/(?:assets\/)?scripts\/.*\.js$/.test(url));
    if (requiresLegacyGlobal) {
        add('src/legacy-globals.mjs', LEGACY_PLAYCANVAS_GLOBAL);
    }
    add('src/main.mjs', requiresLegacyGlobal ? `import './legacy-globals.mjs';\n${MAIN}` : MAIN);
    add('index.html', renderIndexHtml(title, hasKoreanUi));
    add('package.json', renderPackageJson(root));
    add('vite.config.mjs', VITE_CONFIG);

    // Copy referenced files and any associated font, sprite, or atlas pages into public/.
    /** @type {Set<string>} */
    const fetched = new Set();
    /**
     * @param {string} u - Asset url, from the site root.
     * @returns {Promise<void>} Resolves once the asset, and any pages it has, are bundled.
     */
    const fetchAsset = async (u) => {
        if (fetched.has(u)) {
            return;
        }
        fetched.add(u);
        const res = await fetch(`${STATIC_BASE}${u}`);
        if (!res.ok) {
            failed.push(u);
            return;
        }
        const bytes = new Uint8Array(await res.arrayBuffer());
        out[`${root}/public${u}`] = bytes;
        await Promise.all(companionImages(u, bytes).map(fetchAsset));
    };
    await Promise.all(urls.map(fetchAsset));

    // co-locate license files whose terms require shipping the file with the assets they cover
    await Promise.all(Object.entries(COLOCATED_LICENSES).map(async ([lic, covers]) => {
        if (urls.some(u => covers.some(c => u.startsWith(c)))) {
            await fetchAsset(lic);
        }
    }));

    if (dynamic.length) {
        console.warn('[download] dynamic asset prefixes not bundled:', dynamic);
    }
    if (failed.length) {
        console.warn('[download] assets that could not be fetched:', failed);
    }

    add('README.md', renderReadme(title, dynamic, failed));

    // preserve author-written attribution (@credit blocks) as a dedicated CREDITS.md
    if (credits?.length) {
        add('CREDITS.md', renderCredits(credits));
    }

    return zipSync(out, { level: 0 });
};

/**
 * Builds the current example's project zip and triggers a browser download.
 *
 * @returns {Promise<void>} Resolves once the download has been triggered.
 */
export const downloadExampleProject = async () => {
    const snap = getExampleSnapshot();
    if (!snap) {
        return;
    }
    const deviceType = window.activeGraphicsDevice ?? readState().device ??
        localStorage.getItem('preferredGraphicsDevice') ?? 'webgl2';
    const bytes = await buildProjectZip({
        files: snap.files,
        category: snap.category,
        exampleName: snap.example,
        deviceType,
        data: snap.data,
        credits: snap.credits
    });
    const part = /** @type {BlobPart} */ (bytes);
    const url = URL.createObjectURL(new Blob([part], { type: 'application/zip' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `${snap.category}-${snap.example}.zip`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
};
