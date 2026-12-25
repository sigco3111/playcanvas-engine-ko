import {
    BindingTwoWay,
    LabelGroup,
    Panel,
    SliderInput,
    BooleanInput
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
                <LabelGroup text='수명'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.lifetime' }}
                        min={0}
                        max={5}
                        precision={1}
                    />
                </LabelGroup>
                <LabelGroup text='파티클 수'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.numParticles' }}
                        min={1}
                        max={1000}
                        precision={0}
                    />
                </LabelGroup>
                <LabelGroup text='활성화'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.enabled' }}
                    />
                </LabelGroup>
                <LabelGroup text='조명'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.lighting' }}
                    />
                </LabelGroup>
                <LabelGroup text='이동 방향에 맞추기'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.alignToMotion' }}
                    />
                </LabelGroup>
                <LabelGroup text='텍스처 사용'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.textured' }}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
