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

import { PROJECTION_ORTHOGRAPHIC, PROJECTION_PERSPECTIVE } from 'playcanvas';

/**
 * @import { Observer } from '@playcanvas/observer'
 * @import { ReactElement } from 'react'
 */

/**
 * @param {{ observer: Observer }} props - The control panel props.
 * @returns {ReactElement} The control panel.
 */
export function Controls({ observer }) {
    // size only when not infinite
    const [infinite, setInfinite] = useState(observer.get('grid.infinite') ?? true);
    useEffect(() => {
        const event = observer.on('grid.infinite:set', setInfinite);
        return () => event?.unbind();
    }, [observer]);

    // axis thickness only when axes show
    const [showAxes, setShowAxes] = useState(observer.get('grid.showAxes') ?? true);
    useEffect(() => {
        const event = observer.on('grid.showAxes:set', setShowAxes);
        return () => event?.unbind();
    }, [observer]);

    /**
     * @param {string} text - The label.
     * @param {string} path - The observer path.
     * @param {number} min - The minimum.
     * @param {number} max - The maximum.
     * @param {number} [precision] - The precision.
     * @returns {ReactElement} The slider.
     */
    const slider = (text, path, min, max, precision = 2) => (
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
     * @returns {ReactElement} The toggle.
     */
    const toggle = (text, path) => (
        <LabelGroup text={text}>
            <BooleanInput type='toggle' binding={new BindingTwoWay()} link={{ observer, path }} />
        </LabelGroup>
    );

    /**
     * @param {string} text - The label.
     * @param {string} path - The observer path.
     * @returns {ReactElement} The color picker.
     */
    const color = (text, path) => (
        <LabelGroup text={text}>
            <ColorPicker channels={4} binding={new BindingTwoWay()} link={{ observer, path }} />
        </LabelGroup>
    );

    return (
        <>
            <LabelGroup text='프리셋'>
                <SelectInput
                    options={[
                        { v: 'default', t: '기본' },
                        { v: 'editor', t: '에디터' },
                        { v: 'supersplat', t: 'SuperSplat' }
                    ]}
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'preset' }}
                />
            </LabelGroup>
            <Panel headerText='격자'>
                {toggle('활성화', 'grid.enabled')}
                <LabelGroup text='평면'>
                    <SelectInput
                        options={[
                            { v: 'xz', t: 'XZ' },
                            { v: 'xy', t: 'XY' },
                            { v: 'yz', t: 'YZ' }
                        ]}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'grid.plane' }}
                    />
                </LabelGroup>
                {slider('간격', 'grid.spacing', 0.1, 50, 1)}
                {slider('세분할 수', 'grid.subdivisions', 1, 10, 0)}
            </Panel>
            <Panel headerText='범위'>
                {toggle('무한', 'grid.infinite')}
                {!infinite && (
                    <LabelGroup text='크기'>
                        <VectorInput
                            binding={new BindingTwoWay()}
                            link={{ observer, path: 'grid.size' }}
                            dimensions={2}
                            min={0}
                        />
                    </LabelGroup>
                )}
                {slider('페이드 시작', 'grid.fadeStart', 0, 1000, 0)}
                {slider('페이드 끝', 'grid.fadeEnd', 0, 1000, 0)}
            </Panel>
            <Panel headerText='테마'>
                {color('X축 색상', 'grid.colorX')}
                {color('Y축 색상', 'grid.colorY')}
                {color('Z축 색상', 'grid.colorZ')}
                {color('주 눈금선 색상', 'grid.majorLineColor')}
                {color('보조 눈금선 색상', 'grid.minorLineColor')}
            </Panel>
            <Panel headerText='축'>
                {toggle('축 표시', 'grid.showAxes')}
                {showAxes && slider('축 선 두께', 'grid.axisLineThickness', 0.5, 5, 1)}
            </Panel>
            <Panel headerText='선'>
                {slider('주 눈금선 두께', 'grid.majorLineThickness', 0.5, 5, 1)}
                {slider('보조 눈금선 두께', 'grid.minorLineThickness', 0.5, 5, 1)}
                {toggle('대비', 'grid.contrast')}
            </Panel>
            <Panel headerText='깊이'>
                {slider('깊이 오프셋', 'grid.depthOffset', 0, 0.01, 4)}
                {toggle('깊이 테스트', 'grid.depthTest')}
                {toggle('깊이 쓰기', 'grid.depthWrite')}
                {toggle('깊이 디더링', 'grid.depthDither')}
            </Panel>
            <Panel headerText='카메라'>
                <LabelGroup text='투영'>
                    <SelectInput
                        type='number'
                        options={[
                            { v: PROJECTION_PERSPECTIVE + 1, t: '원근 투영' },
                            { v: PROJECTION_ORTHOGRAPHIC + 1, t: '직교 투영' }
                        ]}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'camera.proj' }}
                    />
                </LabelGroup>
                {slider('원거리 클리핑', 'camera.farClip', 10, 2000, 0)}
            </Panel>
        </>
    );
}
