import {
    BindingTwoWay,
    LabelGroup,
    Panel,
    SliderInput,
    BooleanInput,
    SelectInput
} from '@playcanvas/pcui/react';

import {
    DITHER_BAYER2,
    DITHER_BAYER4,
    DITHER_BAYER8,
    DITHER_BAYER16,
    DITHER_BLUENOISE,
    DITHER_IGNNOISE,
    DITHER_NONE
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
                <LabelGroup text='불투명도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.opacity' }}
                        min={0.0}
                        max={1}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='알파 디더링'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.alphaDither' }}
                        min={0.0}
                        max={1}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='표면 디더링'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.opacityDither' }}
                        type='string'
                        options={[
                            { v: DITHER_NONE, t: '없음' },
                            { v: DITHER_BAYER2, t: 'Bayer2' },
                            { v: DITHER_BAYER4, t: 'Bayer4' },
                            { v: DITHER_BAYER8, t: 'Bayer8' },
                            { v: DITHER_BAYER16, t: 'Bayer16' },
                            { v: DITHER_BLUENOISE, t: '블루 노이즈' },
                            { v: DITHER_IGNNOISE, t: 'IGN 노이즈' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='그림자 디더링'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.opacityShadowDither' }}
                        type='string'
                        options={[
                            { v: DITHER_NONE, t: '없음' },
                            { v: DITHER_BAYER2, t: 'Bayer2' },
                            { v: DITHER_BAYER4, t: 'Bayer4' },
                            { v: DITHER_BAYER8, t: 'Bayer8' },
                            { v: DITHER_BAYER16, t: 'Bayer16' },
                            { v: DITHER_BLUENOISE, t: '블루 노이즈' },
                            { v: DITHER_IGNNOISE, t: 'IGN 노이즈' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='TAA(개발 중)'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.taa' }}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
