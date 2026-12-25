import {
    BindingTwoWay,
    BooleanInput,
    ColorPicker,
    LabelGroup,
    Panel,
    SelectInput,
    SliderInput
} from '@playcanvas/pcui/react';
import { useState } from 'react';

import { PROJECTION_ORTHOGRAPHIC, PROJECTION_PERSPECTIVE } from 'playcanvas';

/**
 * @import { Observer } from '@playcanvas/observer'
 * @import { ReactElement } from 'react'
 */

/**
 * @param {{ observer: Observer }} props - The control panel props.
 * @returns {ReactElement} The control panel.
 */
export function Controls({ observer }) {
    const [proj, setProj] = useState(/** @type {number} */ (PROJECTION_PERSPECTIVE));

    return (
        <>
            <Panel headerText='아이콘'>
                <LabelGroup text='컴포넌트'>
                    <SelectInput
                        options={[
                            { v: 'camera', t: '카메라' },
                            { v: 'light', t: '광원' },
                            { v: 'audiolistener', t: '오디오 리스너' },
                            { v: 'sound', t: '소리' },
                            { v: 'particlesystem', t: '파티클 시스템' },
                            { v: 'anim', t: '애니메이션' },
                            { v: 'script', t: '스크립트' }
                        ]}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'icon' }}
                    />
                </LabelGroup>
                <LabelGroup text='광원 색상'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.useLightColor' }}
                    />
                </LabelGroup>
                <LabelGroup text='아이콘 크기'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.iconSize' }}
                        min={8}
                        max={64}
                        precision={0}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='테마'>
                <LabelGroup text='기본'>
                    <ColorPicker
                        channels={4}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.theme.base' }}
                    />
                </LabelGroup>
                <LabelGroup text='가려진 영역'>
                    <ColorPicker
                        channels={4}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.theme.occluded' }}
                    />
                </LabelGroup>
                <LabelGroup text='배경'>
                    <ColorPicker
                        channels={4}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.theme.backdrop' }}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='카메라'>
                <LabelGroup text='투영'>
                    <SelectInput
                        options={[
                            { v: PROJECTION_PERSPECTIVE + 1, t: '원근 투영' },
                            { v: PROJECTION_ORTHOGRAPHIC + 1, t: '직교 투영' }
                        ]}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'camera.proj' }}
                        onSelect={(value) => setProj((Number(value) || 1) - 1)}
                    />
                </LabelGroup>
                {proj === PROJECTION_PERSPECTIVE && (
                    <LabelGroup text='시야각'>
                        <SliderInput
                            binding={new BindingTwoWay()}
                            link={{ observer, path: 'camera.fov' }}
                            min={30}
                            max={100}
                        />
                    </LabelGroup>
                )}
            </Panel>
        </>
    );
}
