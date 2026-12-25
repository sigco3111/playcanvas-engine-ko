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
    const lutOptions = observer.get('lutSelectOptions') ?? [];
    return (
        <>
            <Panel headerText='색상 LUT'>
                <LabelGroup text='LUT 1'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'lut' }}
                        type='string'
                        options={lutOptions}
                    />
                </LabelGroup>
                <LabelGroup text='강도 1'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'lutIntensity' }}
                        min={0}
                        max={1}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='LUT 2'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'lut2' }}
                        type='string'
                        options={lutOptions}
                    />
                </LabelGroup>
                <LabelGroup text='강도 2'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'lutIntensity2' }}
                        min={0}
                        max={1}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='혼합'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'lutBlend' }}
                        min={0}
                        max={1}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='애니메이션 재생'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'lutAnimate' }}
                    />
                </LabelGroup>
            </Panel>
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
