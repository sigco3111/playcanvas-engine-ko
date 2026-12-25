import {
    BindingTwoWay,
    BooleanInput,
    LabelGroup,
    Panel,
    SelectInput,
    SliderInput
} from '@playcanvas/pcui/react';

import { DEPTHRESOLVE_MAX, DEPTHRESOLVE_MIN, DEPTHRESOLVE_SAMPLE0 } from 'playcanvas';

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
            <Panel headerText='깊이 안개'>
                <LabelGroup text='분할'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.split' }}
                        min={0}
                        max={1}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='리졸브 모드'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.mode' }}
                        type='string'
                        options={[
                            { v: DEPTHRESOLVE_MIN, t: '최솟값' },
                            { v: DEPTHRESOLVE_MAX, t: '최댓값' },
                            { v: DEPTHRESOLVE_SAMPLE0, t: '샘플 0' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='안개 밀도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.density' }}
                        min={0.01}
                        max={0.4}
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
