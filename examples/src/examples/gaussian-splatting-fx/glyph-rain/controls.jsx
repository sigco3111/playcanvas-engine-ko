import {
    BindingTwoWay,
    BooleanInput,
    ColorPicker,
    Label,
    LabelGroup,
    Panel,
    SelectInput,
    SliderInput
} from '@playcanvas/pcui/react';

/**
 * @import { Observer } from '@playcanvas/observer'
 * @import { ReactElement } from 'react'
 */

// in the order of the presets in the example
const PRESET_NAMES = [
    'None',
    'Neon Cyan',
    'Ghost Room',
    'Snowfall',
    'Deep Sea',
    'Hologram',
    'Uplink'
];

/**
 * @param {{ observer: Observer }} props - The control panel props.
 * @returns {ReactElement} The control panel.
 */
export function Controls({ observer }) {
    /**
     * @param {string} text - The label.
     * @param {string} path - The observer path.
     * @param {number} min - The minimum value.
     * @param {number} max - The maximum value.
     * @param {number} precision - The number of decimals.
     * @returns {ReactElement} The labelled slider.
     */
    const slider = (text, path, min, max, precision) => (
        <LabelGroup text={text}>
            <SliderInput
                binding={new BindingTwoWay()}
                link={{ observer, path }}
                min={min}
                max={max}
                precision={precision}
            />
        </LabelGroup>
    );

    /**
     * @param {string} text - The label.
     * @param {string} path - The observer path.
     * @returns {ReactElement} The labelled toggle.
     */
    const toggle = (text, path) => (
        <LabelGroup text={text}>
            <BooleanInput
                type='toggle'
                binding={new BindingTwoWay()}
                link={{ observer, path }}
                value={observer.get(path)}
            />
        </LabelGroup>
    );

    /**
     * @param {string} text - The label.
     * @param {string} path - The observer path.
     * @returns {ReactElement} The labelled color picker.
     */
    const color = (text, path) => (
        <LabelGroup text={text}>
            <ColorPicker binding={new BindingTwoWay()} link={{ observer, path }} />
        </LabelGroup>
    );

    return (
        <>
            <Panel headerText='프리셋'>
                <LabelGroup text='프리셋'>
                    <SelectInput
                        type='number'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'preset' }}
                        value={observer.get('preset') ?? 0}
                        options={PRESET_NAMES.map((t, v) => ({ v, t }))}
                    />
                </LabelGroup>
                {slider('페이드(초)', 'fadeDuration', 0, 10, 1)}
                {toggle('자동 재생', 'autoPlay')}
                {slider('유지 시간(초)', 'holdDuration', 1, 30, 0)}
            </Panel>
            <Panel headerText='설정'>
                {toggle('애니메이션', 'animate')}
                <LabelGroup text='렌더러'>
                    <SelectInput
                        type='number'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'renderer' }}
                        value={observer.get('renderer') ?? 0}
                        options={[
                            { v: 0, t: '자동' },
                            { v: 1, t: '래스터 (CPU 정렬)' },
                            { v: 2, t: '래스터 (GPU 정렬)' }
                        ]}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='글리프'>
                {slider('글리프 비율(%)', 'glyph.percent', 0, 50, 1)}
                {slider('크기', 'glyph.size', 0.002, 0.1, 3)}
                {toggle('격자에 맞추기', 'glyph.snap')}
                {slider('초당 교체 횟수', 'glyph.swaps', 0, 10, 1)}
                {slider('밝기', 'glyph.brightness', 0, 5, 2)}
                {slider('정지 시 발광', 'glyph.glow', 0, 1, 2)}
                {slider('씬 음영', 'glyph.shading', 0, 1, 2)}
                {slider('불투명도', 'glyph.opacity', 0, 1, 2)}
                {color('색상', 'glyph.color')}
                {color('선두 색상', 'glyph.head')}
            </Panel>
            <Panel headerText='비'>
                {slider('속도(행/초)', 'rain.speed', 0, 60, 1)}
                {slider('꼬리 길이(행)', 'rain.trail', 1, 80, 0)}
                {slider('간격(행)', 'rain.spacing', 5, 300, 0)}
                {slider('선두 밝기', 'rain.head', 0, 1, 2)}
            </Panel>
            <Panel headerText='떨어지는 글리프'>
                {slider('거리', 'fall.distance', 0, 3, 2)}
                {slider('속도', 'fall.speed', -3, 3, 2)}
            </Panel>
            <Panel headerText='다른 스플랫'>
                {slider('밀도', 'others.density', 0, 1, 2)}
                {slider('최대 크기', 'others.maxSize', 0.001, 1, 3)}
                {slider('불투명도', 'others.opacity', 0, 1, 2)}
                {slider('밝기', 'others.brightness', 0, 2, 2)}
                {slider('색조', 'others.tint', 0, 1, 2)}
                {slider('비에 대한 반응', 'others.rain', 0, 2, 2)}
            </Panel>
            <Panel headerText='난류'>
                {slider('양', 'turb.amount', 0, 0.5, 3)}
                {slider('크기 배율', 'turb.scale', 0.05, 3, 2)}
                {slider('속도', 'turb.speed', 0, 3, 2)}
                {slider('공간 난류', 'turb.room', 0, 1, 2)}
            </Panel>
            <Panel headerText='후처리'>
                {slider('블룸', 'post.bloom', 0, 0.2, 3)}
                {slider('블룸 흐림', 'post.blurLevel', 1, 16, 0)}
            </Panel>
            <Panel headerText='통계'>
                <LabelGroup text='가우시안 스플랫 수'>
                    <Label
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.stats.gsplats' }}
                        value={observer.get('data.stats.gsplats')}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
