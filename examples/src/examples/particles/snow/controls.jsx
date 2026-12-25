import { BindingTwoWay, LabelGroup, Panel, BooleanInput } from '@playcanvas/pcui/react';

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
            <Panel headerText='옵션'>
                <LabelGroup text='부드럽게'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.soft' }}
                        value={observer.get('data.soft')}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
