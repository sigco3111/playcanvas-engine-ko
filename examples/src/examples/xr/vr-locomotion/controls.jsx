import {
    BindingTwoWay,
    BooleanInput,
    LabelGroup,
    Panel,
    SelectInput,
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
        <Panel headerText='이동'>
            <LabelGroup text='순간이동'>
                <BooleanInput
                    type='toggle'
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'data.teleport' }}
                />
            </LabelGroup>
            <LabelGroup text='이동 속도'>
                <SliderInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'data.speed' }}
                    min={0}
                    max={3}
                    precision={1}
                    step={0.5}
                />
            </LabelGroup>
            <LabelGroup text='돌기'>
                <SelectInput
                    options={[
                        { v: 'snap', t: '스냅' },
                        { v: 'smooth', t: '부드럽게' },
                        { v: 'none', t: '꺼짐' }
                    ]}
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'data.turn' }}
                />
            </LabelGroup>
            <LabelGroup text='지면 따라가기'>
                <BooleanInput
                    type='toggle'
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'data.followGround' }}
                />
            </LabelGroup>
            <LabelGroup text='높이 스냅'>
                <BooleanInput
                    type='toggle'
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'data.snapVertical' }}
                />
            </LabelGroup>
        </Panel>
    );
}
