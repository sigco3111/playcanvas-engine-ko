import {
    BindingTwoWay,
    BooleanInput,
    Button,
    LabelGroup,
    Panel,
    SelectInput,
    SliderInput
} from '@playcanvas/pcui/react';

/**
 * @import { Observer } from '@playcanvas/observer'
 * @import { ReactElement } from 'react'
 */

// Short option texts: the select is narrow. The overlay explains what each choice feeds.
// Scene atlas and cubemap combine (atlas = rough reflections + ambient, cubemap = mirror term).
const sceneEnvOptions = [
    { v: 'none', t: '없음' },
    { v: 'atlas', t: '아틀라스' },
    { v: 'cubemap', t: '큐브맵' },
    { v: 'atlas+cubemap', t: '아틀라스+큐브맵' }
];

// A material environment texture replaces the scene environment for every role, priority
// atlas+cubemap > atlas > cubemap > sphere map. 'none' uses the scene environment when useSkybox
// is set.
const materialEnvOptions = [
    { v: 'none', t: '없음' },
    { v: 'atlas', t: '아틀라스' },
    { v: 'atlas+cubemap', t: '아틀라스+큐브맵' },
    { v: 'cubemap', t: '큐브맵' },
    { v: 'spheremap', t: '스피어 맵' }
];

/**
 * @param {{ observer: Observer }} props - The control panel props.
 * @returns {ReactElement} The control panel.
 */
export function Controls({ observer }) {
    const toggle = (path) => (
        <BooleanInput type='toggle' binding={new BindingTwoWay()} link={{ observer, path }} />
    );
    const slider = (path, min, max, precision) => (
        <SliderInput
            binding={new BindingTwoWay()}
            link={{ observer, path }}
            min={min}
            max={max}
            precision={precision}
        />
    );
    const select = (path, options) => (
        <SelectInput options={options} binding={new BindingTwoWay()} link={{ observer, path }} />
    );
    return (
        <>
            <Panel headerText='장면 환경(넓은 거리)'>
                <LabelGroup text='환경'>
                    {select('data.scene.env', sceneEnvOptions)}
                </LabelGroup>
                <LabelGroup text='스카이박스 밉(배경만)'>
                    {slider('data.scene.mip', 0, 6, 0)}
                </LabelGroup>
                <LabelGroup text='스카이박스 강도(장면 환경만)'>
                    {slider('data.scene.intensity', 0, 3, 2)}
                </LabelGroup>
                <LabelGroup text='스카이박스 회전(장면 환경만)'>
                    {slider('data.scene.rotation', 0, 360, 0)}
                </LabelGroup>
                <LabelGroup text='환경광(상수)'>
                    {slider('data.scene.ambient', 0, 1, 2)}
                </LabelGroup>
            </Panel>
            <Panel headerText='테스트 머티리얼 환경(빈 방)'>
                <LabelGroup text='환경'>
                    {select('data.material.env', materialEnvOptions)}
                </LabelGroup>
                <LabelGroup text='장면 환경 사용(useSkybox)'>
                    {toggle('data.material.useSkybox')}
                </LabelGroup>
                <LabelGroup text='환경광 구면 조화 함수(아틀라스 대체)'>
                    {toggle('data.material.ambientSH')}
                </LabelGroup>
                <LabelGroup text='상자 투영(모든 샘플링)'>
                    {toggle('data.material.boxProjection')}
                </LabelGroup>
                <LabelGroup text='굴절(반사 재사용)'>
                    {toggle('data.material.refraction')}
                </LabelGroup>
                <LabelGroup text='거칠기'>
                    {slider('data.material.roughness', 0, 1, 2)}
                </LabelGroup>
                <LabelGroup text='금속성(1이면 환경광 숨김)'>
                    {slider('data.material.metalness', 0, 1, 2)}
                </LabelGroup>
            </Panel>
            <Panel headerText='진단'>
                <LabelGroup text='인접 프로브(초록색)'>
                    {toggle('data.probe.enabled')}
                </LabelGroup>
                <LabelGroup text='셰이더 할당 추적'>{toggle('data.traceShaderAlloc')}</LabelGroup>
                <Button text='테스트 셰이더 다시 빌드' onClick={() => observer.emit('rebuild')} />
            </Panel>
        </>
    );
}
