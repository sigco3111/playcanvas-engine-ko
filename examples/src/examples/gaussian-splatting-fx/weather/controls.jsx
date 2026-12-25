import {
    BindingTwoWay,
    BooleanInput,
    Label,
    LabelGroup,
    Panel,
    SliderInput,
    ColorPicker,
    SelectInput,
    VectorInput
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
            <Panel headerText='렌더러'>
                <LabelGroup text='렌더러'>
                    <SelectInput
                        type='number'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'renderer' }}
                        value={observer.get('renderer') ?? 0}
                        options={[
                            { v: 0, t: '자동' },
                            { v: 1, t: '래스터 (CPU 정렬)' },
                            { v: 2, t: '래스터 (GPU 정렬)' }
                        ]}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='프리셋'>
                <LabelGroup text='유형'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'preset' }}
                        type='string'
                        options={[
                            { v: 'none', t: '없음' },
                            { v: 'snow', t: '눈' },
                            { v: 'rain', t: '비' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='안개 밀도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'fogDensity' }}
                        min={0}
                        max={0.5}
                        precision={3}
                        step={0.001}
                    />
                </LabelGroup>
                <LabelGroup text='노출'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'exposure' }}
                        min={0}
                        max={5}
                        precision={2}
                        step={0.05}
                    />
                </LabelGroup>
                <LabelGroup text='스플랫 안개'>
                    <BooleanInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'useFog' }}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='애니메이션'>
                <LabelGroup text='속도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'speed' }}
                        min={0}
                        max={40}
                        precision={2}
                        step={0.1}
                    />
                </LabelGroup>
                <LabelGroup text='흩날림'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'drift' }}
                        min={0}
                        max={1}
                        precision={2}
                        step={0.01}
                    />
                </LabelGroup>
                <LabelGroup text='각도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'angle' }}
                        min={0}
                        max={360}
                        precision={0}
                        step={1}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='파티클 속성'>
                <LabelGroup text='색상'>
                    <ColorPicker binding={new BindingTwoWay()} link={{ observer, path: 'color' }} />
                </LabelGroup>
                <LabelGroup text='불투명도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'opacity' }}
                        min={0}
                        max={1}
                        precision={2}
                        step={0.05}
                    />
                </LabelGroup>
                <LabelGroup text='최소 크기'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'particleMinSize' }}
                        min={0}
                        max={1}
                        precision={2}
                        step={0.01}
                    />
                </LabelGroup>
                <LabelGroup text='최대 크기'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'particleMaxSize' }}
                        min={0}
                        max={1}
                        precision={2}
                        step={0.01}
                    />
                </LabelGroup>
                <LabelGroup text='길이 늘리기'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'elongate' }}
                        min={1}
                        max={20}
                        precision={1}
                        step={0.5}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='격자(다시 생성)'>
                <LabelGroup text='범위'>
                    <VectorInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'extents' }}
                        dimensions={3}
                    />
                </LabelGroup>
                <LabelGroup text='밀도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'density' }}
                        min={0.5}
                        max={4}
                        precision={1}
                        step={0.1}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='통계'>
                <LabelGroup text='파티클'>
                    <Label
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'particles' }}
                        value={observer.get('particles')}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
