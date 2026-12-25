import {
    BindingTwoWay,
    BooleanInput,
    LabelGroup,
    Panel,
    SelectInput
} from '@playcanvas/pcui/react';

import {
    FOG_EXP,
    FOG_EXP2,
    FOG_LINEAR,
    FOG_NONE,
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
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.fog' }}
                        type='string'
                        options={[
                            { v: FOG_NONE, t: '없음' },
                            { v: FOG_LINEAR, t: '선형' },
                            { v: FOG_EXP, t: 'EXP' },
                            { v: FOG_EXP2, t: 'EXP2' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='감마'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.gamma' }}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='파티클'>
                <LabelGroup text='안개'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.particleFog' }}
                    />
                </LabelGroup>
                <LabelGroup text='톤 매핑'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.particleTonemap' }}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
