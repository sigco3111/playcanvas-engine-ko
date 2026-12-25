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
        <>
            <Panel headerText='디버그'>
                <LabelGroup text='보기'>
                    <SelectInput
                        type='string'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.debug' }}
                        value={observer.get('settings.debug') || 'none'}
                        options={[
                            { v: 'none', t: '합성 프레임' },
                            { v: 'depth', t: '장면 깊이' },
                            { v: 'scene', t: '장면 색상' },
                            { v: 'dofcoc', t: '피사계 심도 착란원' },
                            { v: 'dofblur', t: '피사계 심도 흐림' }
                        ]}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='안개'>
                <LabelGroup text='활성화'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.fog.enabled' }}
                    />
                </LabelGroup>
                <LabelGroup text='밀도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.fog.density' }}
                        min={0}
                        max={0.1}
                        precision={3}
                    />
                </LabelGroup>
                <LabelGroup text='이방성'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.fog.anisotropy' }}
                        min={0}
                        max={0.95}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='강도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.fog.intensity' }}
                        min={0}
                        max={5}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='최대 거리'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.fog.maxDistance' }}
                        min={10}
                        max={100}
                        precision={0}
                    />
                </LabelGroup>
                <LabelGroup text='단계 수'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.fog.steps' }}
                        min={8}
                        max={64}
                        precision={0}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='피사계 심도'>
                <LabelGroup text='활성화'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.dof.enabled' }}
                    />
                </LabelGroup>
                <LabelGroup text='초점 크기'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.dof.focusSize' }}
                        min={0.5}
                        max={10}
                        precision={1}
                    />
                </LabelGroup>
                <LabelGroup text='초점 범위'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.dof.focusRange' }}
                        min={0.5}
                        max={5}
                        precision={1}
                    />
                </LabelGroup>
                <LabelGroup text='흐림 반지름'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.dof.blurRadius' }}
                        min={1}
                        max={10}
                        precision={1}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='하늘'>
                <LabelGroup text='시간'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.sky.time' }}
                        min={0}
                        max={24}
                        precision={1}
                    />
                </LabelGroup>
                <LabelGroup text='회전'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.sky.rotation' }}
                        min={0}
                        max={360}
                        precision={0}
                    />
                </LabelGroup>
                <LabelGroup text='노출'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.sky.exposure' }}
                        min={0}
                        max={2}
                        precision={2}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
