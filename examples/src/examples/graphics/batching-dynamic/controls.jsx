import {
    BindingTwoWay,
    BooleanInput,
    Label,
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
        <Panel headerText='조형물'>
            <LabelGroup text='배치 처리'>
                <BooleanInput
                    type='toggle'
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'settings.batching' }}
                />
            </LabelGroup>
            <LabelGroup text='드로우 콜'>
                <Label binding={new BindingTwoWay()} link={{ observer, path: 'stats.drawCalls' }} />
            </LabelGroup>
            <LabelGroup text='패턴'>
                <SelectInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'settings.pattern' }}
                    type='string'
                    options={[
                        { v: 'cycle', t: '순환' },
                        { v: 'wave', t: '파동' },
                        { v: 'ripple', t: '잔물결' },
                        { v: 'spiral', t: '나선' },
                        { v: 'saddle', t: '안장형' },
                        { v: 'dome', t: '돔' }
                    ]}
                />
            </LabelGroup>
            <LabelGroup text='모양'>
                <SelectInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'settings.shape' }}
                    type='string'
                    options={[
                        { v: 'sphere', t: '구' },
                        { v: 'box', t: '상자' },
                        { v: 'cone', t: '원뿔' },
                        { v: 'capsule', t: '캡슐' },
                        { v: 'cylinder', t: '원기둥' },
                        { v: 'mixed', t: '혼합' }
                    ]}
                />
            </LabelGroup>
            <LabelGroup text='속도'>
                <SliderInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'settings.speed' }}
                    min={0}
                    max={3}
                    precision={2}
                />
            </LabelGroup>
        </Panel>
    );
}
