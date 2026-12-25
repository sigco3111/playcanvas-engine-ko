import { BindingTwoWay, LabelGroup, Panel, SelectInput, SliderInput } from '@playcanvas/pcui/react';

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
        <Panel headerText='조명'>
            <LabelGroup text='시각'>
                <SelectInput
                    options={[
                        { v: 'day', t: '낮' },
                        { v: 'dusk', t: '해질녘' },
                        { v: 'night', t: '밤' }
                    ]}
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'data.lighting' }}
                />
            </LabelGroup>
            <LabelGroup text='밝기 %'>
                <SliderInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'data.brightness' }}
                    min={50}
                    max={150}
                    precision={0}
                    step={10}
                />
            </LabelGroup>
        </Panel>
    );
}
