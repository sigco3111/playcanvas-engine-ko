import { BindingTwoWay, SelectInput, LabelGroup, SliderInput } from '@playcanvas/pcui/react';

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
            <LabelGroup text='톤 매핑'>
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
            <LabelGroup text='픽셀 크기'>
                <SliderInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'data.pixelSize' }}
                    min={8}
                    max={20}
                    precision={0}
                />
            </LabelGroup>
            <LabelGroup text='강도'>
                <SliderInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'data.pixelationIntensity' }}
                    min={0}
                    max={1}
                    precision={2}
                />
            </LabelGroup>
        </>
    );
}
