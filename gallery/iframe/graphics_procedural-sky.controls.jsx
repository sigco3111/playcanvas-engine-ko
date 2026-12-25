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
            <Panel headerText='시각'>
                <LabelGroup text='시간'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.time.hour' }}
                        min={0}
                        max={24}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='애니메이션 재생'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.time.animate' }}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='하늘'>
                <LabelGroup text='회전'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.sky.rotation' }}
                        min={0}
                        max={360}
                        precision={0}
                    />
                </LabelGroup>
                <LabelGroup text='탁도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.sky.turbidity' }}
                        min={1}
                        max={20}
                        precision={1}
                    />
                </LabelGroup>
                <LabelGroup text='레일리 산란'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.sky.rayleigh' }}
                        min={0}
                        max={4}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='노출'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.sky.exposure' }}
                        min={0}
                        max={4}
                        precision={2}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='연무'>
                <LabelGroup text='활성화'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.haze.enabled' }}
                    />
                </LabelGroup>
                <LabelGroup text='밀도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.haze.density' }}
                        min={0}
                        max={1}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='높이'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.haze.height' }}
                        min={20}
                        max={200}
                        precision={0}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='효과'>
                <LabelGroup text='SSAO'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.effects.ssao' }}
                    />
                </LabelGroup>
                <LabelGroup text='블룸'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.effects.bloom' }}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='달(밤의 주 광원)'>
                <LabelGroup text='강도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.moon.intensity' }}
                        min={0}
                        max={5}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='색상'>
                    <ColorPicker
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.moon.color' }}
                    />
                </LabelGroup>
                <LabelGroup text='방향'>
                    <VectorInput
                        dimensions={3}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.moon.direction' }}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='밤하늘'>
                <LabelGroup text='색상'>
                    <ColorPicker
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.night.color' }}
                    />
                </LabelGroup>
                <LabelGroup text='밝기'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.night.brightness' }}
                        min={0}
                        max={0.3}
                        precision={3}
                    />
                </LabelGroup>
                <LabelGroup text='별 밝기'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.night.starBrightness' }}
                        min={0}
                        max={10}
                        precision={1}
                    />
                </LabelGroup>
                <LabelGroup text='별 밀도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.night.density' }}
                        min={0}
                        max={1}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='별 크기'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.night.starSize' }}
                        min={0}
                        max={2}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='박명의 빛'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.night.twilight' }}
                        min={0}
                        max={5}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='달 크기'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.night.moonSize' }}
                        min={0}
                        max={10}
                        precision={1}
                    />
                </LabelGroup>
                <LabelGroup text='달의 발광'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.night.moonGlow' }}
                        min={0}
                        max={40}
                        precision={1}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
