import { BindingTwoWay, BooleanInput, LabelGroup, Panel } from '@playcanvas/pcui/react';

/**
 * @import { Observer } from '@playcanvas/observer'
 * @import { ReactElement } from 'react'
 */

/**
 * @param {{ observer: Observer }} props - The control panel props.
 * @returns {ReactElement} The control panel.
 */
export function Controls({ observer }) {
    const toggle = (/** @type {string} */ path, /** @type {string} */ text) => (
        <LabelGroup text={text}>
            <BooleanInput
                type='toggle'
                binding={new BindingTwoWay()}
                link={{ observer, path: `settings.${path}` }}
                value={observer.get(`settings.${path}`)}
            />
        </LabelGroup>
    );

    return (
        <Panel headerText='설정'>
            {toggle('applyCulling', '컬링 적용')}
            {toggle('showFrustum', '절두체')}
            {toggle('showBounds', '경계')}
            {toggle('showVelocity', '속도')}
            {toggle('throughObserver', '관찰자 시점')}
        </Panel>
    );
}
