import {
    BindingTwoWay,
    BooleanInput,
    Button,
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
        <>
            <Panel headerText='브러시'>
                <LabelGroup text='개수'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.count' }}
                        min={1}
                        max={8}
                        precision={0}
                    />
                </LabelGroup>
                <LabelGroup text='크기'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.size' }}
                        min={8}
                        max={64}
                        precision={0}
                    />
                </LabelGroup>
                <LabelGroup text='속도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.speed' }}
                        min={0.1}
                        max={4}
                        precision={1}
                    />
                </LabelGroup>
                <LabelGroup text='혼합'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.blend' }}
                        type='string'
                        options={[
                            { v: 'add', t: '가산' },
                            { v: 'normal', t: '일반' },
                            { v: 'lighten', t: '밝게' }
                        ]}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='캔버스'>
                <LabelGroup text='궤적 길이'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.trail' }}
                        min={0.1}
                        max={6}
                        precision={1}
                    />
                </LabelGroup>
                <LabelGroup text='테두리'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.border' }}
                    />
                </LabelGroup>
                <Button text='지우기' onClick={() => observer.emit('clear')} />
            </Panel>
        </>
    );
}
