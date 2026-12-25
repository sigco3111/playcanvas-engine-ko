import {
    BindingTwoWay,
    LabelGroup,
    ColorPicker,
    SelectInput,
    SliderInput,
    Panel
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
            <Panel headerText='페인팅 설정'>
                <LabelGroup text='칠할 색상'>
                    <ColorPicker
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'paintColor' }}
                    />
                </LabelGroup>
                <LabelGroup text='강도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'paintIntensity' }}
                        min={0.1}
                        max={1.0}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='브러시 크기'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'brushSize' }}
                        min={0.05}
                        max={0.5}
                        precision={2}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
