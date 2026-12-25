import {
    BindingTwoWay,
    BooleanInput,
    LabelGroup,
    Panel,
    SelectInput,
    SliderInput
} from '@playcanvas/pcui/react';

import { PIXELFORMAT_RG11B10F, PIXELFORMAT_RGBA16F, PIXELFORMAT_RGBA32F } from 'playcanvas';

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
            <Panel headerText='스캐너'>
                <LabelGroup text='속도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.speed' }}
                        min={10}
                        max={150}
                        precision={0}
                    />
                </LabelGroup>
                <LabelGroup text='띠 너비'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.bandWidth' }}
                        min={0.5}
                        max={10}
                        precision={1}
                    />
                </LabelGroup>
                <LabelGroup text='격자 크기'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.gridSize' }}
                        min={1}
                        max={16}
                        precision={0}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='장면 맵'>
                <LabelGroup text='렌더러'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.renderer' }}
                        type='string'
                        options={[
                            { v: 'forward', t: '포워드' },
                            { v: 'cameraFrame', t: '카메라 프레임' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='깊이(프레임)'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.depthSource' }}
                        type='string'
                        options={[
                            { v: 'prepass', t: '프리패스' },
                            { v: 'scenePass', t: '장면 패스(TAA)' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='MSAA(프레임)'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.msaa' }}
                    />
                </LabelGroup>
                <LabelGroup text='형식(프레임)'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.renderFormat' }}
                        type='number'
                        options={[
                            { v: PIXELFORMAT_RG11B10F, t: 'RG11B10F' },
                            { v: PIXELFORMAT_RGBA16F, t: 'RGBA16F' },
                            { v: PIXELFORMAT_RGBA32F, t: 'RGBA32F' }
                        ]}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
