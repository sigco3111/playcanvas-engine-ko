import {
    BindingTwoWay,
    BooleanInput,
    LabelGroup,
    Panel,
    SelectInput,
    SliderInput
} from '@playcanvas/pcui/react';

/**
 * @import { Observer } from '@playcanvas/observer'
 * @import { ReactElement } from 'react'
 */

/**
 * @param {{ observer: Observer }} props - The control panel props.
 * @returns {ReactElement} The control panel.
 */
export function Controls({ observer }) {
    /**
     * @param {string} path - The observer path suffix.
     * @param {number} min - Slider minimum.
     * @param {number} max - Slider maximum.
     * @param {number} precision - Slider precision.
     * @returns {ReactElement} The slider.
     */
    const slider = (path, min, max, precision) => (
        <SliderInput
            binding={new BindingTwoWay()}
            link={{ observer, path: `data.${path}` }}
            min={min}
            max={max}
            precision={precision}
        />
    );

    /**
     * @param {string} path - The observer path suffix.
     * @returns {ReactElement} The toggle.
     */
    const toggle = (path) => (
        <BooleanInput
            type='toggle'
            binding={new BindingTwoWay()}
            link={{ observer, path: `data.${path}` }}
        />
    );

    return (
        <>
            <Panel headerText='시각'>
                <LabelGroup text='시간'>{slider('time.hour', 0, 24, 2)}</LabelGroup>
                <LabelGroup text='애니메이션 재생'>{toggle('time.animate')}</LabelGroup>
                <LabelGroup text='속도'>{slider('time.speed', 0, 2, 2)}</LabelGroup>
            </Panel>
            <Panel headerText='하늘'>
                <LabelGroup text='태양광 강도'>{slider('sky.sunIntensity', 0, 6, 2)}</LabelGroup>
                <LabelGroup text='밝기'>{slider('sky.luminance', 0, 3, 2)}</LabelGroup>
                <LabelGroup text='탁도'>{slider('sky.turbidity', 1, 20, 1)}</LabelGroup>
                <LabelGroup text='레일리 산란'>{slider('sky.rayleigh', 0, 4, 2)}</LabelGroup>
                <LabelGroup text='회전'>{slider('sky.rotation', 0, 360, 0)}</LabelGroup>
            </Panel>
            <Panel headerText='구름'>
                <LabelGroup text='유형'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.clouds.type' }}
                        type='string'
                        options={[
                            { v: 'none', t: '없음' },
                            { v: 'flat', t: '평면' },
                            { v: 'volumetric', t: '볼류메트릭' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='덮인 비율'>{slider('clouds.coverage', 0, 1, 2)}</LabelGroup>
                <LabelGroup text='부드러움'>{slider('clouds.softness', 0.05, 1, 2)}</LabelGroup>
                <LabelGroup text='밝기'>{slider('clouds.brightness', 0, 2, 2)}</LabelGroup>
                <LabelGroup text='품질'>{slider('clouds.quality', 0, 1, 2)}</LabelGroup>
                <LabelGroup text='해상도'>{slider('clouds.resolution', 0.25, 1, 2)}</LabelGroup>
                <LabelGroup text='풍속'>{slider('clouds.windSpeed', 0, 100, 0)}</LabelGroup>
                <LabelGroup text='풍향'>{slider('clouds.windDirection', 0, 360, 0)}</LabelGroup>
                <LabelGroup text='조명 다시 적용'>{slider('clouds.relight', 0, 0.1, 3)}</LabelGroup>
            </Panel>
            <Panel headerText='자동 노출'>
                <LabelGroup text='활성화'>{toggle('autoExposure.enabled')}</LabelGroup>
                <LabelGroup text='보정'>
                    {slider('autoExposure.compensation', -3, 3, 1)}
                </LabelGroup>
            </Panel>
            <Panel headerText='효과'>
                <LabelGroup text='블룸'>{toggle('effects.bloom')}</LabelGroup>
                <LabelGroup text='TAA'>{toggle('effects.taa')}</LabelGroup>
            </Panel>
        </>
    );
}
