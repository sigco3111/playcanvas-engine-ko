import { BindingTwoWay, LabelGroup, Panel, SelectInput, SliderInput } from '@playcanvas/pcui/react';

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
        <Panel headerText='성능'>
            <LabelGroup text='조명'>
                <SelectInput
                    type='number'
                    options={[
                        { v: 0, t: '베이크됨' },
                        { v: 1, t: '조명 적용' },
                        { v: 2, t: '그림자' },
                        { v: 3, t: '모든 그림자' },
                        { v: 4, t: '부드러운 그림자' }
                    ]}
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'data.lighting' }}
                />
            </LabelGroup>
            <LabelGroup text='중심 시야 렌더링'>
                <SliderInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'data.foveation' }}
                    min={0}
                    max={1}
                    precision={2}
                    step={0.25}
                />
            </LabelGroup>
            <LabelGroup text='해상도'>
                <SliderInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'data.resolution' }}
                    min={0.5}
                    max={1.5}
                    precision={1}
                    step={0.1}
                />
            </LabelGroup>
            <LabelGroup text='주사율'>
                <SelectInput
                    type='number'
                    options={[
                        { v: 0, t: '헤드셋 기본값' },
                        { v: 72, t: '72 Hz' },
                        { v: 80, t: '80 Hz' },
                        { v: 90, t: '90 Hz' },
                        { v: 120, t: '120 Hz' }
                    ]}
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'data.refreshRate' }}
                />
            </LabelGroup>
        </Panel>
    );
}
