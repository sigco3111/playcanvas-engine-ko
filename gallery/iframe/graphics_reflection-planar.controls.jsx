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
        <Panel headerText='바닥 반사'>
            <LabelGroup text='반사'>
                <SelectInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'settings.reflection' }}
                    type='string'
                    options={[
                        { v: 'planar', t: '평면' },
                        { v: 'cubemap', t: '큐브맵' }
                    ]}
                />
            </LabelGroup>
            <LabelGroup text='해상도'>
                <SliderInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'settings.resolution' }}
                    min={0.1}
                    max={1}
                    precision={2}
                />
            </LabelGroup>
            <LabelGroup text='거칠기'>
                <SliderInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'settings.roughness' }}
                    min={0}
                    max={0.6}
                    precision={2}
                />
            </LabelGroup>
            <LabelGroup text='텍스처 표시'>
                <BooleanInput
                    type='toggle'
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'settings.showTexture' }}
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
