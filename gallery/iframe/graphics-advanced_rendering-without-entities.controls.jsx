import {
    BindingTwoWay,
    BooleanInput,
    LabelGroup,
    Panel,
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
        <Panel headerText='숲'>
            <LabelGroup text='나무 표시'>
                <BooleanInput
                    type='toggle'
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'settings.showTrees' }}
                />
            </LabelGroup>
            <LabelGroup text='나무 개수'>
                <SliderInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'settings.treeCount' }}
                    min={0}
                    max={192}
                    precision={0}
                    step={1}
                />
            </LabelGroup>
            <LabelGroup text='오빗 카메라'>
                <BooleanInput
                    type='toggle'
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'settings.orbit' }}
                />
            </LabelGroup>
        </Panel>
    );
}
