import {
    BindingTwoWay,
    LabelGroup,
    BooleanInput,
    Panel,
    SliderInput,
    Label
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
        <>
            <Panel headerText='설정'>
                <LabelGroup text='스플랫 한도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'splatBudget' }}
                        min={0}
                        max={40}
                        precision={1}
                        step={0.1}
                    />
                </LabelGroup>
                <LabelGroup text='LOD별로 색칠'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'colorizeLods' }}
                        value={observer.get('colorizeLods') || false}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='통계'>
                <LabelGroup text='총 스플랫 수'>
                    <Label
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.stats.splatsTotal' }}
                        value={observer.get('data.stats.splatsTotal')}
                    />
                </LabelGroup>
                <LabelGroup text='활성 스플랫 수'>
                    <Label
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.stats.gsplats' }}
                        value={observer.get('data.stats.gsplats')}
                    />
                </LabelGroup>
                <LabelGroup text='해상도'>
                    <Label
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.stats.resolution' }}
                        value={observer.get('data.stats.resolution')}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
