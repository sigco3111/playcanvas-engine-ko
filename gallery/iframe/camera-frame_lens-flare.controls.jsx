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
            <Panel headerText='렌즈 플레어'>
                <LabelGroup text='강도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.flare.intensity' }}
                        min={0}
                        max={3}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='배율'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.flare.scale' }}
                        min={0.25}
                        max={1}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='가림 반지름'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.flare.occlusionRadius' }}
                        min={0}
                        max={0.1}
                        precision={3}
                    />
                </LabelGroup>
                <LabelGroup text='가림 페이드'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.flare.occlusionFade' }}
                        min={0}
                        max={1}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='가장자리 페이드'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.flare.edgeFade' }}
                        min={0}
                        max={0.6}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='화면 밖 허용'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.flare.allowOffScreen' }}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='광원'>
                <LabelGroup text='태양'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.lights.sun' }}
                    />
                </LabelGroup>
                <LabelGroup text='램프'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.lights.lamps' }}
                    />
                </LabelGroup>
                <LabelGroup text='스포트라이트'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.lights.spots' }}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='디버그'>
                <LabelGroup text='보기'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.scene.debug' }}
                        type='string'
                        options={[
                            { v: 'none', t: '없음' },
                            { v: 'lensflare', t: '렌즈 플레어' },
                            { v: 'bloom', t: '블룸' },
                            { v: 'scene', t: '장면' }
                        ]}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
