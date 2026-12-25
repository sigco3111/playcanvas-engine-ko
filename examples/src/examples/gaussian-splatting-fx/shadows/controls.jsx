import {
    BindingTwoWay,
    BooleanInput,
    LabelGroup,
    SelectInput,
    SliderInput
} from '@playcanvas/pcui/react';

import {
    SHADOW_PCF1_16F,
    SHADOW_PCF1_32F,
    SHADOW_PCF3_16F,
    SHADOW_PCF3_32F,
    SHADOW_PCF5_16F,
    SHADOW_PCF5_32F,
    SHADOW_PCSS_32F,
    SHADOW_VSM_16F,
    SHADOW_VSM_32F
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
            <LabelGroup text='그림자 유형'>
                <SelectInput
                    type='number'
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'shadowType' }}
                    options={[
                        { v: SHADOW_PCF1_32F, t: 'PCF1_32F' },
                        { v: SHADOW_PCF3_32F, t: 'PCF3_32F' },
                        { v: SHADOW_PCF5_32F, t: 'PCF5_32F' },
                        { v: SHADOW_PCF1_16F, t: 'PCF1_16F' },
                        { v: SHADOW_PCF3_16F, t: 'PCF3_16F' },
                        { v: SHADOW_PCF5_16F, t: 'PCF5_16F' },
                        { v: SHADOW_VSM_16F, t: 'VSM_16F' },
                        { v: SHADOW_VSM_32F, t: 'VSM_32F' },
                        { v: SHADOW_PCSS_32F, t: 'PCSS_32F' }
                    ]}
                />
            </LabelGroup>
            <LabelGroup text='그림자 잘라내기'>
                <SliderInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'alphaClip' }}
                    min={0}
                    max={1}
                    precision={2}
                />
            </LabelGroup>
            <LabelGroup text='광원'>
                <SliderInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'numLights' }}
                    min={0}
                    max={6}
                    step={1}
                    precision={0}
                />
            </LabelGroup>
            <LabelGroup text='애니메이션 재생'>
                <BooleanInput
                    type='toggle'
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'shader' }}
                />
            </LabelGroup>
        </>
    );
}
