import {
    BindingTwoWay,
    Button,
    BooleanInput,
    ColorPicker,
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
            <Panel headerText='효과'>
                <LabelGroup text='방 전체'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'wholeRoom' }}
                    />
                </LabelGroup>
                <LabelGroup text='스타일'>
                    <SelectInput
                        options={[
                            { v: 'ember', t: '불씨' },
                            { v: 'plasma', t: '플라즈마' },
                            { v: 'mist', t: '옅은 안개' },
                            { v: 'smooth', t: '부드럽게' }
                        ]}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'style' }}
                    />
                </LabelGroup>
                <Button
                    text='재시작'
                    onClick={() => {
                        observer.emit('restart');
                    }}
                />
                <LabelGroup text='반복'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'loop' }}
                    />
                </LabelGroup>
                <LabelGroup text='활성화'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'enabled' }}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='매개변수'>
                <LabelGroup text='지속 시간'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'duration' }}
                        min={0.5}
                        max={6}
                        precision={1}
                    />
                </LabelGroup>
                <LabelGroup text='노이즈 주파수'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'noiseFrequency' }}
                        min={0.1}
                        max={10}
                        precision={1}
                    />
                </LabelGroup>
                <LabelGroup text='가장자리 너비'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'edgeWidth' }}
                        min={0.02}
                        max={0.5}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='가장자리 색상'>
                    <ColorPicker
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'edgeColor' }}
                    />
                </LabelGroup>
                <LabelGroup text='발광'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'glow' }}
                        min={1}
                        max={10}
                        precision={1}
                    />
                </LabelGroup>
                <LabelGroup text='들어 올리는 거리'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'liftDistance' }}
                        min={0}
                        max={2}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='파동의 양'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'waveAmplitude' }}
                        min={0}
                        max={0.3}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='파동 주파수'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'waveFrequency' }}
                        min={0}
                        max={15}
                        precision={1}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
