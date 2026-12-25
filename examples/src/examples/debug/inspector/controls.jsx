import { BindingTwoWay, BooleanInput, Label, LabelGroup, Panel } from '@playcanvas/pcui/react';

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
        <Panel headerText='프로파일링'>
            <LabelGroup text='시작부터 프로파일링'>
                <BooleanInput
                    type='toggle'
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'settings.profileFromStart' }}
                    value={observer.get('settings.profileFromStart')}
                />
            </LabelGroup>
            <Label text='새로 고침 후 적용' />
        </Panel>
    );
}
