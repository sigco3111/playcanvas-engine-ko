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
            <Panel headerText='타일'>
                <LabelGroup text='목표 오차'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.tiles.errorTarget' }}
                        min={1}
                        max={32}
                        precision={0}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='조명'>
                <LabelGroup text='태양 고도각'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.sun.elevation' }}
                        min={5}
                        max={85}
                        precision={0}
                    />
                </LabelGroup>
                <LabelGroup text='태양 방위각'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.sun.azimuth' }}
                        min={0}
                        max={360}
                        precision={0}
                    />
                </LabelGroup>
                <LabelGroup text='연무'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.fog.density' }}
                        min={0}
                        max={0.02}
                        precision={4}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='탐사차'>
                <LabelGroup text='속도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.rover.speed' }}
                        min={0}
                        max={2}
                        precision={2}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
