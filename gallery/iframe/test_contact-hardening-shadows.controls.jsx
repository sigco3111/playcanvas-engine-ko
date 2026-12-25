import {
    BindingTwoWay,
    LabelGroup,
    Panel,
    SliderInput,
    SelectInput,
    BooleanInput
} from '@playcanvas/pcui/react';

import { SHADOW_PCF5_32F, SHADOW_PCSS_32F } from 'playcanvas';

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
            <Panel headerText='면광원'>
                <LabelGroup text='활성화'>
                    <BooleanInput
                        id='area-light'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'script.area.enabled' }}
                    />
                </LabelGroup>
                <LabelGroup text='강도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'script.area.intensity' }}
                        min={0.0}
                        max={32.0}
                    />
                </LabelGroup>
                <LabelGroup text='부드러움'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'script.area.size' }}
                        min={0.01}
                        max={32.0}
                    />
                </LabelGroup>
                <LabelGroup text='그림자'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'script.area.shadowType' }}
                        options={[
                            { v: SHADOW_PCSS_32F, t: 'PCSS_32F' },
                            { v: SHADOW_PCF5_32F, t: 'PCF_32F' }
                        ]}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='점 광원'>
                <LabelGroup text='활성화'>
                    <BooleanInput
                        id='point-light'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'script.point.enabled' }}
                    />
                </LabelGroup>
                <LabelGroup text='강도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'script.point.intensity' }}
                        min={0.0}
                        max={32.0}
                    />
                </LabelGroup>
                <LabelGroup text='부드러움'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'script.point.size' }}
                        min={0.01}
                        max={32.0}
                    />
                </LabelGroup>
                <LabelGroup text='그림자'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'script.point.shadowType' }}
                        options={[
                            { v: SHADOW_PCSS_32F, t: 'PCSS_32F' },
                            { v: SHADOW_PCF5_32F, t: 'PCF_32F' }
                        ]}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='방향성 광원'>
                <LabelGroup text='활성화'>
                    <BooleanInput
                        id='directional-light'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'script.directional.enabled' }}
                    />
                </LabelGroup>
                <LabelGroup text='강도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'script.directional.intensity' }}
                        min={0.0}
                        max={32.0}
                    />
                </LabelGroup>
                <LabelGroup text='부드러움'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'script.directional.size' }}
                        min={0.01}
                        max={32.0}
                    />
                </LabelGroup>
                <LabelGroup text='그림자'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'script.directional.shadowType' }}
                        options={[
                            { v: SHADOW_PCSS_32F, t: 'PCSS_32F' },
                            { v: SHADOW_PCF5_32F, t: 'PCF_32F' }
                        ]}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='애니메이션 재생'>
                <LabelGroup text='활성 광원 전환'>
                    <BooleanInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'script.cycle' }}
                    />
                </LabelGroup>
                <LabelGroup text='광원 애니메이션'>
                    <BooleanInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'script.animate' }}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
