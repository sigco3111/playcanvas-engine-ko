import {
    BindingTwoWay,
    BooleanInput,
    LabelGroup,
    Panel,
    SelectInput,
    SliderInput,
    Label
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
            <Panel headerText='장면 렌더링'>
                <LabelGroup text='디버그'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.scene.debug' }}
                        type='number'
                        options={[
                            { v: 0, t: '없음' },
                            { v: 1, t: '블룸' },
                            { v: 2, t: '비네트' },
                            { v: 3, t: 'DOF 착란원' },
                            { v: 4, t: 'DOF 흐림' },
                            { v: 5, t: '장면' }
                        ]}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='피사계 심도'>
                <LabelGroup text='활성화'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.dof.enabled' }}
                    />
                </LabelGroup>
                <LabelGroup text='가까운 곳 흐림'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.dof.nearBlur' }}
                    />
                </LabelGroup>
                <LabelGroup text='초점 거리'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.dof.focusDistance' }}
                        min={0}
                        max={800}
                        precision={0}
                    />
                </LabelGroup>
                <LabelGroup text='초점 범위'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.dof.focusRange' }}
                        min={0}
                        max={300}
                        precision={0}
                    />
                </LabelGroup>
                <LabelGroup text='고품질'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.dof.highQuality' }}
                    />
                </LabelGroup>
                <LabelGroup text='흐림 반지름'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.dof.blurRadius' }}
                        min={1}
                        max={20}
                        precision={1}
                    />
                </LabelGroup>
                <LabelGroup text='흐림 링 수'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.dof.blurRings' }}
                        min={2}
                        max={10}
                        precision={0}
                    />
                </LabelGroup>
                <LabelGroup text='흐림 링의 점 수'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.dof.blurRingPoints' }}
                        min={2}
                        max={10}
                        precision={0}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='피사계 심도 통계'>
                <LabelGroup text='흐림 샘플'>
                    <Label
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.stats.blurSamples' }}
                        value={observer.get('data.stats.blurSamples')}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='TAA (개발 중)'>
                <LabelGroup text='활성화'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.taa.enabled' }}
                    />
                </LabelGroup>
                <LabelGroup text='지터'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.taa.jitter' }}
                        min={0}
                        max={1}
                        precision={2}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
