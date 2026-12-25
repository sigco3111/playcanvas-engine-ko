import { BindingTwoWay, LabelGroup, Panel, SelectInput } from '@playcanvas/pcui/react';

import {
    SHADERPASS_ALBEDO,
    SHADERPASS_AO,
    SHADERPASS_EMISSION,
    SHADERPASS_FORWARD,
    SHADERPASS_GLOSS,
    SHADERPASS_LIGHTING,
    SHADERPASS_METALNESS,
    SHADERPASS_OPACITY,
    SHADERPASS_SPECULARITY,
    SHADERPASS_UV0,
    SHADERPASS_WORLDNORMAL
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
            <Panel headerText='셰이더 렌더링 디버그'>
                <LabelGroup text='모드'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.shaderPassName' }}
                        type='string'
                        options={[
                            { v: SHADERPASS_FORWARD, t: '없음' },
                            { v: SHADERPASS_ALBEDO, t: '알베도' },
                            { v: SHADERPASS_OPACITY, t: '불투명도' },
                            { v: SHADERPASS_WORLDNORMAL, t: '월드 공간 법선' },
                            { v: SHADERPASS_SPECULARITY, t: '정반사' },
                            { v: SHADERPASS_GLOSS, t: '광택' },
                            { v: SHADERPASS_METALNESS, t: '금속성' },
                            { v: SHADERPASS_AO, t: 'AO' },
                            { v: SHADERPASS_EMISSION, t: '발광' },
                            { v: SHADERPASS_LIGHTING, t: '조명' },
                            { v: SHADERPASS_UV0, t: 'UV0' }
                        ]}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
