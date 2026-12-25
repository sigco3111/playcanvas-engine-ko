import {
    BindingTwoWay,
    BooleanInput,
    LabelGroup,
    Panel,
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
            <Panel headerText='안개'>
                <LabelGroup text='밀도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.density' }}
                        min={0}
                        max={0.2}
                        precision={3}
                    />
                </LabelGroup>
                <LabelGroup text='밝기'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.brightness' }}
                        min={0}
                        max={4}
                        precision={2}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='볼륨'>
                <LabelGroup text='동적'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.dynamic' }}
                    />
                </LabelGroup>
                <LabelGroup text='밉맵'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.mipmaps' }}
                    />
                </LabelGroup>
                <LabelGroup text='밉 레벨'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.mipLevel' }}
                        min={0}
                        max={7}
                        precision={0}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
