import {
    BindingTwoWay,
    LabelGroup,
    Panel,
    SliderInput,
    BooleanInput,
    SelectInput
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
            <Panel headerText='설정'>
                <LabelGroup text='색상'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.color' }}
                        min={0.0}
                        max={1}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='금속성'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.metalness' }}
                        min={0.0}
                        max={1}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='톤 매핑'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.tonemapping' }}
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
                <LabelGroup text='안개'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.fog' }}
                    />
                </LabelGroup>
                <LabelGroup text='툰 셰이딩'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.toon' }}
                    />
                </LabelGroup>
                <LabelGroup text='평면 셰이딩'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.flatShading' }}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
