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
    return (
        <>
            <Panel headerText='실시간 광원'>
                <LabelGroup text='🔵 동적만'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.dynamicOnly' }}
                        value={observer.get('data.dynamicOnly')}
                    />
                </LabelGroup>
                <LabelGroup text='🔴 베이크됨만'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.lightmappedOnly' }}
                        value={observer.get('data.lightmappedOnly')}
                    />
                </LabelGroup>
                <LabelGroup text='⚪ 모두에 적용'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.affectAll' }}
                        value={observer.get('data.affectAll')}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='베이크된 광원'>
                <LabelGroup text='🟢 베이크만'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.bakeOnly' }}
                        value={observer.get('data.bakeOnly')}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
