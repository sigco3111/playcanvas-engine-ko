import {
    BindingTwoWay,
    BooleanInput,
    ColorPicker,
    LabelGroup,
    Panel,
    SliderInput,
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
            <Panel headerText='볼류메트릭 안개'>
                <LabelGroup text='활성화'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.fog.enabled' }}
                    />
                </LabelGroup>
                <LabelGroup text='색조'>
                    <ColorPicker
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.fog.tint' }}
                    />
                </LabelGroup>
                <LabelGroup text='밀도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.fog.density' }}
                        min={0}
                        max={0.02}
                        precision={4}
                    />
                </LabelGroup>
                <LabelGroup text='기준 높이'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.fog.heightBase' }}
                        min={-100}
                        max={200}
                        precision={0}
                    />
                </LabelGroup>
                <LabelGroup text='높이 감쇠'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.fog.heightFalloff' }}
                        min={0}
                        max={0.2}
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
                <LabelGroup text='환경광 색상'>
                    <ColorPicker
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.fog.ambientColor' }}
                    />
                </LabelGroup>
                <LabelGroup text='환경광'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.fog.ambientIntensity' }}
                        min={0}
                        max={0.1}
                        precision={3}
                    />
                </LabelGroup>
                <LabelGroup text='최대 거리'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.fog.maxDistance' }}
                        min={100}
                        max={1000}
                        precision={0}
                    />
                </LabelGroup>
                <LabelGroup text='단계 수'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.fog.steps' }}
                        min={4}
                        max={64}
                        precision={0}
                    />
                </LabelGroup>
                <LabelGroup text='해상도 배율'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.fog.scale' }}
                        min={0.25}
                        max={1}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='TAA'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.fog.taa' }}
                    />
                </LabelGroup>
                <LabelGroup text='부드러운 그림자'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.fog.softShadows' }}
                    />
                </LabelGroup>
                <LabelGroup text='광원 회전'>
                    <VectorInput
                        dimensions={2}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.light.rotation' }}
                        value={[78, 120]}
                        precision={0}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
