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
     * @param {string} path - The path of the setting.
     * @returns {ReactElement} The slider.
     */
    const slider = (path) => (
        <SliderInput
            binding={new BindingTwoWay()}
            link={{ observer, path: `settings.${path}` }}
            min={0}
            max={1}
            precision={2}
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

    return (
        <>
            <Panel headerText='반사'>
                <LabelGroup text='활성화'>{toggle('reflections.enabled')}</LabelGroup>
                <LabelGroup text='갱신'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.reflections.updateFrequency' }}
                        type='number'
                        options={[
                            { v: 0, t: '한 번' },
                            { v: 1, t: '매 프레임' },
                            { v: 10, t: '10프레임마다' },
                            { v: 30, t: '30프레임마다' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='상자 투영'>{toggle('reflections.boxProjection')}</LabelGroup>
                <LabelGroup text='반사율'>{slider('reflections.reflectivity')}</LabelGroup>
                <LabelGroup text='큐브맵 표시'>{toggle('reflections.showCubemap')}</LabelGroup>
            </Panel>
            <Panel headerText='머티리얼'>
                <LabelGroup text='바닥 거칠기'>{slider('material.floorRoughness')}</LabelGroup>
                <LabelGroup text='바닥 금속성'>{slider('material.floorMetalness')}</LabelGroup>
                <LabelGroup text='구 거칠기'>
                    {slider('material.sphereRoughness')}
                </LabelGroup>
                <LabelGroup text='구 금속성'>
                    {slider('material.sphereMetalness')}
                </LabelGroup>
                <LabelGroup text='구 요철 강도'>
                    {slider('material.sphereBumpiness')}
                </LabelGroup>
            </Panel>
            <Panel headerText='장면'>
                <LabelGroup text='애니메이션 재생'>{toggle('scene.animate')}</LabelGroup>
            </Panel>
        </>
    );
}
