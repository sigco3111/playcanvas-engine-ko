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
        <>
            <Panel headerText='효과'>
                <LabelGroup text='효과'>
                    <SelectInput
                        options={[
                            { v: 'mixed', t: '혼합' },
                            { v: 'bullet', t: '탄환' },
                            { v: 'explosion', t: '폭발' },
                            { v: 'magic', t: '마법' }
                        ]}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.effect' }}
                    />
                </LabelGroup>
                <LabelGroup text='자동 발사'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.autoFire' }}
                    />
                </LabelGroup>
                <LabelGroup text='초당 발사 횟수'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.rate' }}
                        min={0.5}
                        max={30}
                        precision={1}
                    />
                </LabelGroup>
                <LabelGroup text='부드러운 파티클'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.softParticles' }}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='통계'>
                <LabelGroup text='재생 중'>
                    <Label
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'stats.active' }}
                        value='0'
                    />
                </LabelGroup>
                <LabelGroup text='인스턴스'>
                    <Label
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'stats.instances' }}
                        value='0'
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
