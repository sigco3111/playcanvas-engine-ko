import {
    BindingTwoWay,
    BooleanInput,
    ColorPicker,
    LabelGroup,
    Panel,
    SelectInput,
    SliderInput,
    VectorInput
} from '@playcanvas/pcui/react';
import { useEffect, useState } from 'react';

import {
    SSAOTYPE_COMBINE,
    SSAOTYPE_LIGHTING,
    TONEMAP_ACES,
    TONEMAP_ACES2,
    TONEMAP_AGX,
    TONEMAP_AGX_PUNCHY,
    TONEMAP_FILMIC,
    TONEMAP_HEJL,
    TONEMAP_LINEAR,
    TONEMAP_NEUTRAL
} from 'playcanvas';

/**
 * @import { Observer } from '@playcanvas/observer'
 * @import { ReactElement, ReactNode } from 'react'
 */

/**
 * A panel of an effect, which shows the settings of the effect only while it is enabled.
 *
 * @param {{ observer: Observer, name: string, title: string, children: ReactNode }} props - The
 * panel props.
 * @returns {ReactElement} The panel.
 */
function EffectPanel({ observer, name, title, children }) {
    const path = `settings.${name}.enabled`;
    const [enabled, setEnabled] = useState(observer.get(path) ?? false);

    useEffect(() => {
        // observer.on returns an EventHandle to unbind with - the observer has no 'off' method
        const event = observer.on(`${path}:set`, () => setEnabled(observer.get(path)));
        return () => event?.unbind();
    }, [observer, path]);

    return (
        <Panel headerText={title}>
            <LabelGroup text='활성화'>
                <BooleanInput
                    type='toggle'
                    binding={new BindingTwoWay()}
                    link={{ observer, path }}
                />
            </LabelGroup>
            {enabled && children}
        </Panel>
    );
}

/**
 * The debug views, with the effects and the anti-aliasing methods they need: a view shows nothing
 * unless one of them is enabled. The depth is generated for the effects which use it.
 *
 * @type {{ v: string, t: string, effects?: string[], methods?: string[] }[]}
 */
const DEBUG_VIEWS = [
    { v: 'none', t: '없음' },
    { v: 'scene', t: '장면' },
    {
        v: 'depth',
        t: '깊이',
        effects: ['ssao', 'dof', 'fog', 'lensFlare'],
        methods: ['taa', 'taaUpscale']
    },
    { v: 'bloom', t: '블룸', effects: ['bloom'] },
    { v: 'ssao', t: '환경광 차폐', effects: ['ssao'] },
    { v: 'dofcoc', t: '피사계 심도 착란원', effects: ['dof'] },
    { v: 'dofblur', t: '피사계 심도 흐림', effects: ['dof'] },
    { v: 'lensflare', t: '렌즈 플레어', effects: ['lensFlare'] },
    { v: 'autoexposure', t: '자동 노출', effects: ['autoExposure'] },
    { v: 'smaaedges', t: 'SMAA 윤곽', methods: ['smaa', 'msaaSmaa'] },
    { v: 'smaaweights', t: 'SMAA 가중치', methods: ['smaa', 'msaaSmaa'] },
    { v: 'vignette', t: '비네트', effects: ['vignette'] }
];

/**
 * The debug view select, listing only the debug views which show something with the current
 * settings. When the selected view stops showing anything, the debug view is turned off.
 *
 * @param {{ observer: Observer }} props - The select props.
 * @returns {ReactElement} The select.
 */
function DebugSelect({ observer }) {
    const getViews = () => {
        // a disabled camera frame shows no debug views
        if (!observer.get('settings.frame.enabled')) {
            return DEBUG_VIEWS.slice(0, 1);
        }
        const method = observer.get('settings.antialiasing.method');
        return DEBUG_VIEWS.filter(
            ({ effects, methods }) =>
                (!effects && !methods) ||
                effects?.some((name) => observer.get(`settings.${name}.enabled`)) ||
                methods?.includes(method)
        );
    };
    const [views, setViews] = useState(getViews);

    useEffect(() => {
        const event = observer.on('*:set', () => {
            const available = getViews();
            const ids = available.map((view) => view.v).join();
            setViews((previous) =>
                ids === previous.map((view) => view.v).join() ? previous : available
            );
            if (!available.some((view) => view.v === observer.get('settings.frame.debug'))) {
                observer.set('settings.frame.debug', 'none');
            }
        });
        return () => event?.unbind();
    }, [observer]);

    // the select does not update its options once created, so it is recreated when they change
    return (
        <LabelGroup key={views.map((view) => view.v).join()} text='디버그'>
            <SelectInput
                binding={new BindingTwoWay()}
                link={{ observer, path: 'settings.frame.debug' }}
                type='string'
                options={views.map(({ v, t }) => ({ v, t }))}
            />
        </LabelGroup>
    );
}

/**
 * @param {{ observer: Observer }} props - The control panel props.
 * @returns {ReactElement} The control panel.
 */
export function Controls({ observer }) {
    /**
     * @param {string} text - The label.
     * @param {string} path - The path of the setting.
     * @param {number} min - The minimum value.
     * @param {number} max - The maximum value.
     * @param {number} [precision] - The number of decimals.
     * @returns {ReactElement} The slider.
     */
    const slider = (text, path, min, max, precision = 2) => (
        <LabelGroup text={text}>
            <SliderInput
                binding={new BindingTwoWay()}
                link={{ observer, path: `settings.${path}` }}
                min={min}
                max={max}
                precision={precision}
            />
        </LabelGroup>
    );

    /**
     * @param {string} text - The label.
     * @param {string} path - The path of the setting.
     * @returns {ReactElement} The toggle.
     */
    const toggle = (text, path) => (
        <LabelGroup text={text}>
            <BooleanInput
                type='toggle'
                binding={new BindingTwoWay()}
                link={{ observer, path: `settings.${path}` }}
            />
        </LabelGroup>
    );

    /**
     * @param {string} text - The label.
     * @param {string} path - The path of the setting.
     * @param {{ v: string | number, t: string }[]} options - The options.
     * @param {'string' | 'number'} [type] - The type of the values.
     * @returns {ReactElement} The select.
     */
    const select = (text, path, options, type = 'string') => (
        <LabelGroup text={text}>
            <SelectInput
                binding={new BindingTwoWay()}
                link={{ observer, path: `settings.${path}` }}
                type={type}
                options={options}
            />
        </LabelGroup>
    );

    /**
     * @param {string} text - The label.
     * @param {string} path - The path of the setting.
     * @returns {ReactElement} The color picker.
     */
    const color = (text, path) => (
        <LabelGroup text={text}>
            <ColorPicker
                binding={new BindingTwoWay()}
                link={{ observer, path: `settings.${path}` }}
            />
        </LabelGroup>
    );

    /**
     * @param {string} text - The label.
     * @param {string} path - The path of the setting.
     * @returns {ReactElement} The vector input.
     */
    const vector = (text, path) => (
        <LabelGroup text={text}>
            <VectorInput
                dimensions={3}
                binding={new BindingTwoWay()}
                link={{ observer, path: `settings.${path}` }}
                min={-2}
                max={2}
                step={0.05}
                precision={3}
            />
        </LabelGroup>
    );

    return (
        <>
            <Panel headerText='카메라 프레임'>
                {toggle('활성화', 'frame.enabled')}
                {slider('해상도', 'frame.scale', 0.2, 1, 1)}
                {select(
                    'Tone Mapping',
                    'frame.toneMapping',
                    [
                        { v: TONEMAP_LINEAR, t: '선형' },
                        { v: TONEMAP_FILMIC, t: 'Filmic' },
                        { v: TONEMAP_HEJL, t: 'Hejl' },
                        { v: TONEMAP_ACES, t: 'ACES' },
                        { v: TONEMAP_ACES2, t: 'ACES2' },
                        { v: TONEMAP_NEUTRAL, t: '중립' },
                        { v: TONEMAP_AGX, t: 'AgX' },
                        { v: TONEMAP_AGX_PUNCHY, t: 'AgX 고대비' }
                    ],
                    'number'
                )}
                <DebugSelect observer={observer} />
            </Panel>
            <Panel headerText='안티앨리어싱'>
                {select('방식', 'antialiasing.method', [
                    { v: 'none', t: '없음' },
                    { v: 'msaa', t: 'MSAA' },
                    { v: 'smaa', t: 'SMAA' },
                    { v: 'msaaSmaa', t: 'MSAA + SMAA' },
                    { v: 'taa', t: 'TAA' },
                    { v: 'taaUpscale', t: 'TAA 업스케일' }
                ])}
                {slider('선명도', 'antialiasing.sharpness', 0, 1)}
            </Panel>
            <EffectPanel observer={observer} name='bloom' title='블룸'>
                {slider('강도', 'bloom.intensity', 0, 100, 0)}
                {slider('흐림 단계', 'bloom.blurLevel', 1, 16, 0)}
                {slider('임계값', 'bloom.threshold', 0, 10, 1)}
                {toggle('고화질', 'bloom.highQuality')}
            </EffectPanel>
            <EffectPanel observer={observer} name='ssao' title='환경광 차폐'>
                {select('유형', 'ssao.type', [
                    { v: SSAOTYPE_LIGHTING, t: '조명' },
                    { v: SSAOTYPE_COMBINE, t: '합성' }
                ])}
                {slider('강도', 'ssao.intensity', 0, 1)}
                {slider('반경', 'ssao.radius', 0.1, 3)}
                {slider('샘플', 'ssao.samples', 1, 64, 0)}
                {toggle('흐림', 'ssao.blur')}
            </EffectPanel>
            <EffectPanel observer={observer} name='dof' title='피사계 심도'>
                {slider('초점 거리', 'dof.focusDistance', 1, 20, 1)}
                {slider('초점 범위', 'dof.focusRange', 0.1, 10, 1)}
                {slider('흐림 반경', 'dof.blurRadius', 1, 10, 1)}
                {toggle('근거리 흐림', 'dof.nearBlur')}
                {toggle('고화질', 'dof.highQuality')}
            </EffectPanel>
            <EffectPanel observer={observer} name='fog' title='볼류메트릭 안개'>
                {slider('밀도', 'fog.density', 0, 0.3, 3)}
                {slider('강도', 'fog.intensity', 0, 5)}
                {slider('비등방성', 'fog.anisotropy', -0.9, 0.9)}
                {toggle('스포트라이트', 'fog.spotLights')}
                {toggle('점 광원', 'fog.omniLights')}
            </EffectPanel>
            <EffectPanel observer={observer} name='lensFlare' title='렌즈 플레어'>
                {slider('강도', 'lensFlare.intensity', 0, 3)}
                {slider('크기 배율', 'lensFlare.scale', 0.1, 2)}
            </EffectPanel>
            <EffectPanel observer={observer} name='autoExposure' title='자동 노출'>
                {slider('보정', 'autoExposure.compensation', -5, 3, 1)}
                {slider('어둠에서 밝음으로', 'autoExposure.speedDarkToLight', 0.1, 10, 1)}
                {slider('밝음에서 어둠으로', 'autoExposure.speedLightToDark', 0.1, 10, 1)}
            </EffectPanel>
            <EffectPanel observer={observer} name='grading' title='색 보정'>
                {slider('채도', 'grading.saturation', 0, 2)}
                {slider('밝기', 'grading.brightness', 0, 3)}
                {slider('대비', 'grading.contrast', 0.5, 1.5)}
                {color('색조', 'grading.tint')}
                {select('채널 믹서', 'grading.mixer', [
                    { v: 'none', t: '없음' },
                    { v: 'monochrome', t: '단색' },
                    { v: 'sepia', t: '세피아' },
                    { v: 'swapRedBlue', t: '빨강과 파랑 바꾸기' },
                    { v: 'infraredFilm', t: '적외선 필름' },
                    { v: 'nightVision', t: '야간 투시' },
                    { v: 'deepSea', t: '심해' },
                    { v: 'redPlanet', t: '붉은 행성' },
                    { v: 'neonNights', t: '네온의 밤' },
                    { v: 'alienPlanet', t: '외계 행성' },
                    { v: 'oppositeHues', t: '반대 색조' }
                ])}
                {vector('빨간색 믹서', 'grading.mixerRed')}
                {vector('초록색 믹서', 'grading.mixerGreen')}
                {vector('파란색 믹서', 'grading.mixerBlue')}
            </EffectPanel>
            <EffectPanel observer={observer} name='colorEnhance' title='색상 보정'>
                {slider('어두운 영역', 'colorEnhance.shadows', -3, 3)}
                {slider('밝은 영역', 'colorEnhance.highlights', -3, 3)}
                {slider('중간 밝기', 'colorEnhance.midtones', -1, 1)}
                {slider('생동감', 'colorEnhance.vibrance', -1, 1)}
                {slider('안개 제거', 'colorEnhance.dehaze', -1, 1)}
            </EffectPanel>
            <EffectPanel observer={observer} name='colorLut' title='색상 LUT'>
                {select('테이블', 'colorLut.lut', [
                    { v: 'lut-teal-orange', t: '청록과 주황' },
                    { v: 'lut-late-sunset', t: '늦은 일몰' },
                    { v: 'lut-moonlight', t: '달빛' },
                    { v: 'lut-sofia', t: 'Sofia' },
                    { v: 'lut-bw', t: '흑백' }
                ])}
                {slider('강도', 'colorLut.intensity', 0, 1)}
            </EffectPanel>
            <EffectPanel observer={observer} name='vignette' title='비네트'>
                {slider('안쪽', 'vignette.inner', 0, 3)}
                {slider('바깥쪽', 'vignette.outer', 0, 3)}
                {slider('곡률', 'vignette.curvature', 0.01, 10)}
                {slider('강도', 'vignette.intensity', 0, 1)}
                {color('색상', 'vignette.color')}
            </EffectPanel>
            <EffectPanel observer={observer} name='fringing' title='색 번짐'>
                {slider('강도', 'fringing.intensity', 0, 100, 0)}
            </EffectPanel>
            <Panel headerText='장면'>
                {slider('하늘 밝기', 'scene.sky', 0, 30, 1)}
                {slider('발광', 'scene.emissive', 0, 5)}
                {toggle('애니메이션', 'scene.animate')}
                {toggle('텍스트', 'scene.text')}
            </Panel>
        </>
    );
}
