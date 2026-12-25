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
    return (
        <Panel headerText='드론 카메라'>
            <LabelGroup text='투영'>
                <SelectInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'settings.projection' }}
                    type='string'
                    options={[
                        { v: 'alternate', t: '교대로 전환' },
                        { v: 'perspective', t: '원근 투영' },
                        { v: 'orthographic', t: '직교 투영' }
                    ]}
                />
            </LabelGroup>
            <LabelGroup text='속도'>
                <SliderInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'settings.speed' }}
                    min={0}
                    max={3}
                    precision={2}
                />
            </LabelGroup>
            <LabelGroup text='오버레이'>
                <BooleanInput
                    type='toggle'
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'settings.overlay' }}
                />
            </LabelGroup>
        </Panel>
    );
}
