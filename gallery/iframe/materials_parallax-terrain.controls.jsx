import {
    BindingTwoWay,
    BooleanInput,
    LabelGroup,
    Panel,
    SelectInput,
    SliderInput
} from '@playcanvas/pcui/react';

import {
    PARALLAX_OCCLUSION,
    PARALLAX_OFFSET,
    SHADOW_PCF1_32F,
    SHADOW_PCF3_32F,
    SHADOW_PCF5_32F,
    SHADOW_VSM_32F,
    SHADOW_PCSS_32F
} from 'playcanvas';

/**
 * @import { Observer } from '@playcanvas/observer'
 * @import { ReactElement } from 'react'
 */

/**
 * @param {{ observer: Observer }} props - The control panel props.
 * @returns {ReactElement} The control panel.
 */
export function Controls({ observer }) {
    return (
        <>
            <Panel headerText='시차'>
                <LabelGroup text='모드'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.mode' }}
                        type='string'
                        options={[
                            // 'none' is not an engine mode - the example unassigns the height map
                            { v: 'none', t: '없음' },
                            { v: PARALLAX_OFFSET, t: '오프셋' },
                            { v: PARALLAX_OCCLUSION, t: '차폐' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='샘플'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.samples' }}
                        min={1}
                        max={64}
                        precision={0}
                    />
                </LabelGroup>
                <LabelGroup text='자체 그림자'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.selfShadowSamples' }}
                        min={0}
                        max={32}
                        precision={0}
                    />
                </LabelGroup>
                <LabelGroup text='높이'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.height' }}
                        min={0.0}
                        max={2}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='기본'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.base' }}
                        min={0.0}
                        max={1}
                        precision={2}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='광원'>
                <LabelGroup text='회전'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.lightRotation' }}
                        min={0}
                        max={360}
                        precision={0}
                    />
                </LabelGroup>
                <LabelGroup text='애니메이션 재생'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.animate' }}
                    />
                </LabelGroup>
                <LabelGroup text='그림자 유형'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.shadowType' }}
                        type='number'
                        options={[
                            { v: SHADOW_PCF1_32F, t: 'PCF1_32F' },
                            { v: SHADOW_PCF3_32F, t: 'PCF3_32F' },
                            { v: SHADOW_PCF5_32F, t: 'PCF5_32F' },
                            { v: SHADOW_VSM_32F, t: 'VSM_32F' },
                            { v: SHADOW_PCSS_32F, t: 'PCSS_32F' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='캐스케이드 수'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.numCascades' }}
                        min={1}
                        max={4}
                        precision={0}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
