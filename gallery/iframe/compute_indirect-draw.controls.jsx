import { BindingTwoWay, LabelGroup, Panel, SliderInput } from '@playcanvas/pcui/react';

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
        <Panel headerText='꽃'>
            <LabelGroup text='속도'>
                <SliderInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'settings.speed' }}
                    min={0}
                    max={3}
                    precision={2}
                />
            </LabelGroup>
            <LabelGroup text='최대 인스턴스 수'>
                <SliderInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'settings.instances' }}
                    min={0}
                    max={2000}
                    precision={0}
                />
            </LabelGroup>
        </Panel>
    );
}
