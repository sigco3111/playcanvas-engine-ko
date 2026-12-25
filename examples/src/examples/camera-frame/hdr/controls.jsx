import {
    BindingTwoWay,
    BooleanInput,
    SelectInput,
    LabelGroup,
    Panel,
    SliderInput
} from '@playcanvas/pcui/react';

import {
    TONEMAP_ACES,
    TONEMAP_ACES2,
    TONEMAP_AGX,
    TONEMAP_AGX_PUNCHY,
    TONEMAP_FILMIC,
    TONEMAP_HEJL,
    TONEMAP_LINEAR,
    TONEMAP_NEUTRAL
} from 'playcanvas';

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
            <Panel headerText='렌더링'>
                <LabelGroup text='HDR'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.hdr' }}
                    />
                </LabelGroup>
            </Panel>
            <LabelGroup text='장면 톤 매핑'>
                <SelectInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'data.sceneTonemapping' }}
                    type='number'
                    options={[
                        { v: TONEMAP_LINEAR, t: '선형' },
                        { v: TONEMAP_FILMIC, t: 'FILMIC' },
                        { v: TONEMAP_HEJL, t: 'HEJL' },
                        { v: TONEMAP_ACES, t: 'ACES' },
                        { v: TONEMAP_ACES2, t: 'ACES2' },
                        { v: TONEMAP_NEUTRAL, t: '중립' },
                        { v: TONEMAP_AGX, t: 'AGX' },
                        { v: TONEMAP_AGX_PUNCHY, t: 'AgX 고대비' }
                    ]}
                />
            </LabelGroup>
            <LabelGroup text='LUT 강도'>
                <SliderInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'data.colorLutIntensity' }}
                    min={0}
                    max={1}
                    precision={2}
                />
            </LabelGroup>
            <LabelGroup text='수직 보정'>
                <SliderInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'data.verticalCorrection' }}
                    min={0}
                    max={1}
                    precision={2}
                />
            </LabelGroup>
            <Panel headerText='블룸'>
                <LabelGroup text='활성화'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.bloom.enabled' }}
                    />
                </LabelGroup>
                <LabelGroup text='고품질'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.bloom.highQuality' }}
                    />
                </LabelGroup>
                <LabelGroup text='강도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.bloom.intensity' }}
                        min={0}
                        max={0.1}
                        precision={3}
                        step={0.001}
                    />
                </LabelGroup>
                <LabelGroup text='흐림 수준'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.bloom.blurLevel' }}
                        min={1}
                        max={16}
                        precision={0}
                    />
                </LabelGroup>
                <LabelGroup text='임계값'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.bloom.threshold' }}
                        min={0}
                        max={100}
                        precision={2}
                        step={0.01}
                    />
                </LabelGroup>
                <LabelGroup text='블룸만 표시'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.bloom.debug' }}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
