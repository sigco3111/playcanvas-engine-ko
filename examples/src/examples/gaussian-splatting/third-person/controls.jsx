import {
    BindingTwoWay,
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
            <Panel headerText='설정'>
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
                <LabelGroup text='스플랫 한도(백만 개)'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'splatBudget' }}
                        min={0}
                        max={10}
                        precision={2}
                        step={0.05}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='카메라'>
                <LabelGroup text='거리'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'cameraDistance' }}
                        min={1}
                        max={15}
                        precision={2}
                        step={0.1}
                    />
                </LabelGroup>
                <LabelGroup text='높이'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'cameraHeight' }}
                        min={0}
                        max={4}
                        precision={2}
                        step={0.05}
                    />
                </LabelGroup>
                <LabelGroup text='부드럽게'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'cameraSmoothing' }}
                        min={0}
                        max={0.01}
                        precision={5}
                        step={0.0001}
                    />
                </LabelGroup>
                <LabelGroup text='시점 감도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'lookSens' }}
                        min={0.01}
                        max={0.5}
                        precision={3}
                        step={0.005}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='통계'>
                <LabelGroup text='해상도'>
                    <Label
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.stats.resolution' }}
                        value={observer.get('data.stats.resolution')}
                    />
                </LabelGroup>
                <LabelGroup text='가우시안 스플랫 수'>
                    <Label
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.stats.gsplats' }}
                        value={observer.get('data.stats.gsplats')}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
