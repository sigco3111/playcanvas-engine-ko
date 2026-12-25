import { BindingTwoWay, BooleanInput, Button, LabelGroup, Panel } from '@playcanvas/pcui/react';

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
        <Panel headerText='에셋'>
            <Button text='이전' onClick={() => observer.emit('previous')} />
            <Button text='다음' onClick={() => observer.emit('next')} />
            <LabelGroup text='평면 셰이딩'>
                <BooleanInput
                    type='toggle'
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'flatShading' }}
                />
            </LabelGroup>
        </Panel>
    );
}
