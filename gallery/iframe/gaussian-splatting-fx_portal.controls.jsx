import { BindingTwoWay, LabelGroup, Panel, Label } from '@playcanvas/pcui/react';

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
            <Panel headerText='통계'>
                <LabelGroup text='현재 월드'>
                    <Label
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.stats.world' }}
                        value={observer.get('data.stats.world')}
                    />
                </LabelGroup>
                <LabelGroup text='가우시안 스플랫 수'>
                    <Label
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.stats.gsplats' }}
                        value={observer.get('data.stats.gsplats')}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
