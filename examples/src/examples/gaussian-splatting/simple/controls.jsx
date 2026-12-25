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
        <>
            <Panel headerText='장면'>
                <LabelGroup text='그림자 잘라내기'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'alphaClip' }}
                        min={0}
                        max={1}
                        precision={3}
                    />
                </LabelGroup>
                <LabelGroup text='알파 자르기'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'alphaClipForward' }}
                        min={0}
                        max={1}
                        precision={4}
                    />
                </LabelGroup>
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
        </>
    );
}
