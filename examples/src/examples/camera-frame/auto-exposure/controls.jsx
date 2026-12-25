import {
    BindingTwoWay,
    BooleanInput,
    Label,
    LabelGroup,
    Panel,
    SelectInput,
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
                <LabelGroup text='톤 매핑'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.toneMapping' }}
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
            </Panel>
            <Panel headerText='자동 노출'>
                <LabelGroup text='활성화'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.enabled' }}
                    />
                </LabelGroup>
                <LabelGroup text='노출'>
                    <Label
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.readout' }}
                        value={observer.get('data.readout')}
                    />
                </LabelGroup>
                <LabelGroup text='보정'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.compensation' }}
                        min={-3}
                        max={3}
                        precision={1}
                    />
                </LabelGroup>
                <LabelGroup text='최소 EV'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.minEv' }}
                        min={-10}
                        max={0}
                        precision={1}
                    />
                </LabelGroup>
                <LabelGroup text='최대 EV'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.maxEv' }}
                        min={0}
                        max={10}
                        precision={1}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='적응'>
                <LabelGroup text='어두운 곳에서 밝은 곳으로'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.speedDarkToLight' }}
                        min={0.1}
                        max={10}
                        precision={1}
                    />
                </LabelGroup>
                <LabelGroup text='밝은 곳에서 어두운 곳으로'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.speedLightToDark' }}
                        min={0.1}
                        max={10}
                        precision={1}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='측광'>
                <LabelGroup text='하위 백분율'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.lowPercent' }}
                        min={0}
                        max={0.95}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='상위 백분율'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.highPercent' }}
                        min={0.05}
                        max={1}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='중앙 가중치'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.centerWeight' }}
                        min={0}
                        max={1}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='히스토그램'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.histogram' }}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
