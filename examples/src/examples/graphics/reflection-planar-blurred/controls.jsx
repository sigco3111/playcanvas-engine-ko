import { BindingTwoWay, LabelGroup, Panel, SliderInput } from '@playcanvas/pcui/react';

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
            <Panel headerText='흐린 평면 반사'>
                <LabelGroup text='해상도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.resolution' }}
                        min={0.1}
                        max={1.0}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='흐림 강도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.blurAmount' }}
                        min={0}
                        max={1.0}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='강도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.intensity' }}
                        min={0}
                        max={1.0}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='페이드 강도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.fadeStrength' }}
                        min={0.1}
                        max={5.0}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='각도에 따른 페이드'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.angleFade' }}
                        min={0.1}
                        max={1.0}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='높이 범위'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.heightRange' }}
                        min={0.001}
                        max={1.0}
                        precision={3}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
