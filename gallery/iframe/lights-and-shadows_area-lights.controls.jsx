import {
    BindingTwoWay,
    BooleanInput,
    ColorPicker,
    LabelGroup,
    Panel,
    SelectInput,
    SliderInput
} from '@playcanvas/pcui/react';

import {
    LIGHTSHAPE_DISK,
    LIGHTSHAPE_PUNCTUAL,
    LIGHTSHAPE_RECT,
    LIGHTSHAPE_SPHERE
} from 'playcanvas';

/**
 * @import { Observer } from '@playcanvas/observer'
 * @import { ReactElement } from 'react'
 */

const SHAPES = [
    { v: LIGHTSHAPE_RECT, t: '직사각형' },
    { v: LIGHTSHAPE_DISK, t: '원판' },
    { v: LIGHTSHAPE_SPHERE, t: '구' },
    { v: LIGHTSHAPE_PUNCTUAL, t: '크기 없는 광원' }
];

/**
 * @param {{ observer: Observer }} props - The control panel props.
 * @returns {ReactElement} The control panel.
 */
export function Controls({ observer }) {
    /**
     * @param {string} path - The path of the setting.
     * @param {number} min - The minimum value.
     * @param {number} max - The maximum value.
     * @param {number} [precision] - The number of decimals.
     * @returns {ReactElement} The slider.
     */
    const slider = (path, min, max, precision = 2) => (
        <SliderInput
            binding={new BindingTwoWay()}
            link={{ observer, path: `settings.${path}` }}
            min={min}
            max={max}
            precision={precision}
        />
    );

    /**
     * @param {string} path - The path of the setting.
     * @returns {ReactElement} The toggle.
     */
    const toggle = (path) => (
        <BooleanInput
            type='toggle'
            binding={new BindingTwoWay()}
            link={{ observer, path: `settings.${path}` }}
        />
    );

    /**
     * @param {string} path - The path of the setting.
     * @returns {ReactElement} The color picker.
     */
    const color = (path) => (
        <ColorPicker binding={new BindingTwoWay()} link={{ observer, path: `settings.${path}` }} />
    );

    /**
     * @param {string} light - The name of the light in the settings.
     * @returns {ReactElement} The light shape select.
     */
    const shape = (light) => (
        <LabelGroup text='모양'>
            <SelectInput
                binding={new BindingTwoWay()}
                link={{ observer, path: `settings.${light}.shape` }}
                type='number'
                options={SHAPES}
            />
        </LabelGroup>
    );

    /**
     * @param {string} light - The name of the light in the settings.
     * @param {boolean} [hasShape] - Whether the light shape can be selected.
     * @returns {ReactElement} The controls shared by all lights.
     */
    const lightControls = (light, hasShape = true) => (
        <>
            <LabelGroup text='활성화'>{toggle(`${light}.enabled`)}</LabelGroup>
            {hasShape && shape(light)}
            <LabelGroup text='강도'>{slider(`${light}.intensity`, 0, 10, 1)}</LabelGroup>
            <LabelGroup text='그림자'>{toggle(`${light}.shadows`)}</LabelGroup>
        </>
    );

    return (
        <>
            <Panel headerText='문(스포트라이트)'>
                {lightControls('doors')}
                <LabelGroup text='너비'>{slider('doors.width', 0.1, 1.8)}</LabelGroup>
                <LabelGroup text='높이'>{slider('doors.height', 0.1, 3.4)}</LabelGroup>
                <LabelGroup text='왼쪽 색상'>{color('doors.colorLeft')}</LabelGroup>
                <LabelGroup text='가운데 색상'>{color('doors.colorMiddle')}</LabelGroup>
                <LabelGroup text='오른쪽 색상'>{color('doors.colorRight')}</LabelGroup>
            </Panel>
            <Panel headerText='구체(전방향)'>
                {lightControls('orb')}
                <LabelGroup text='크기'>{slider('orb.size', 0.05, 1.5)}</LabelGroup>
                <LabelGroup text='색상'>{color('orb.color')}</LabelGroup>
            </Panel>
            <Panel headerText='태양(방향성)'>
                {/* the shape and size of the sun barely show, so they are not offered */}
                {lightControls('sun', false)}
                <LabelGroup text='고도각'>{slider('sun.elevation', 10, 90, 0)}</LabelGroup>
                <LabelGroup text='방위각'>{slider('sun.azimuth', 0, 360, 0)}</LabelGroup>
                <LabelGroup text='색상'>{color('sun.color')}</LabelGroup>
            </Panel>
            <Panel headerText='머티리얼'>
                <LabelGroup text='바닥 거칠기'>
                    {slider('material.floorRoughness', 0, 1)}
                </LabelGroup>
                <LabelGroup text='구 거칠기'>
                    {slider('material.sphereRoughness', 0, 1)}
                </LabelGroup>
                <LabelGroup text='구 금속성'>
                    {slider('material.sphereMetalness', 0, 1)}
                </LabelGroup>
            </Panel>
            <Panel headerText='장면'>
                <LabelGroup text='애니메이션 재생'>{toggle('scene.animate')}</LabelGroup>
                <LabelGroup text='블룸'>{toggle('scene.bloom')}</LabelGroup>
            </Panel>
        </>
    );
}
