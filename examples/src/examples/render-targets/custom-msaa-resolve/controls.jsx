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
            <Panel headerText='MSAA 리졸브'>
                <LabelGroup text='분할'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.split' }}
                        min={0}
                        max={1}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='픽셀 배율'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.pixelScale' }}
                        min={1}
                        max={8}
                        precision={0}
                        step={1}
                    />
                </LabelGroup>
                <LabelGroup text='애니메이션 재생'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.animate' }}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
