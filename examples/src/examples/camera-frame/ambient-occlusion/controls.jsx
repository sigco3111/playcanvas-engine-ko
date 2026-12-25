import {
    BindingTwoWay,
    BooleanInput,
    LabelGroup,
    Panel,
    SelectInput,
    SliderInput
} from '@playcanvas/pcui/react';

import { SSAOTYPE_COMBINE, SSAOTYPE_LIGHTING, SSAOTYPE_NONE } from 'playcanvas';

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
            <LabelGroup text='활성화'>
                <BooleanInput
                    type='toggle'
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'data.enabled' }}
                />
            </LabelGroup>
            <Panel headerText='환경광 차폐'>
                <LabelGroup text='유형'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.ssao.type' }}
                        type='string'
                        options={[
                            { v: SSAOTYPE_NONE, t: '없음' },
                            { v: SSAOTYPE_LIGHTING, t: '조명' },
                            { v: SSAOTYPE_COMBINE, t: '합성' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='흐림 사용'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.ssao.blurEnabled' }}
                    />
                </LabelGroup>
                <LabelGroup text='무작위 적용'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.ssao.randomize' }}
                    />
                </LabelGroup>
                <LabelGroup text='반지름'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.ssao.radius' }}
                        max={50}
                    />
                </LabelGroup>
                <LabelGroup text='샘플'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.ssao.samples' }}
                        min={1}
                        max={64}
                        precision={0}
                    />
                </LabelGroup>
                <LabelGroup text='강도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.ssao.intensity' }}
                    />
                </LabelGroup>
                <LabelGroup text='강도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.ssao.power' }}
                        min={0.1}
                        max={10}
                    />
                </LabelGroup>
                <LabelGroup text='최소 각도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.ssao.minAngle' }}
                        max={90}
                    />
                </LabelGroup>
                <LabelGroup text='배율'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.ssao.scale' }}
                        options={[
                            { v: 1.0, t: '100%' },
                            { v: 0.75, t: '75%' },
                            { v: 0.5, t: '50%' },
                            { v: 0.25, t: '25%' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='TAA'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.ssao.taa' }}
                    />
                </LabelGroup>
                <LabelGroup text='디버그'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.ssao.debug' }}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
