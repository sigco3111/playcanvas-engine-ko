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
    const [type, setType] = useState('capsule');

    return (
        <>
            <Panel headerText='모양'>
                <LabelGroup text='유형'>
                    <SelectInput
                        options={[
                            { v: 'box', t: '상자' },
                            { v: 'sphere', t: '구' },
                            { v: 'capsule', t: '캡슐' },
                            { v: 'cylinder', t: '원기둥' },
                            { v: 'cone', t: '원뿔' }
                        ]}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'shape.type' }}
                        onSelect={setType}
                    />
                </LabelGroup>
            </Panel>
            {type === 'box' && (
                <Panel headerText='상자'>
                    <LabelGroup text='면 핸들'>
                        <BooleanInput
                            type='toggle'
                            binding={new BindingTwoWay()}
                            link={{ observer, path: 'box.faceHandles' }}
                        />
                    </LabelGroup>
                    <LabelGroup text='모서리 핸들'>
                        <BooleanInput
                            type='toggle'
                            binding={new BindingTwoWay()}
                            link={{ observer, path: 'box.cornerHandles' }}
                        />
                    </LabelGroup>
                    <LabelGroup text='중앙 기준'>
                        <BooleanInput
                            type='toggle'
                            binding={new BindingTwoWay()}
                            link={{ observer, path: 'box.centered' }}
                        />
                    </LabelGroup>
                    <LabelGroup text='모서리 균등 조정'>
                        <BooleanInput
                            type='toggle'
                            binding={new BindingTwoWay()}
                            link={{ observer, path: 'box.uniform' }}
                        />
                    </LabelGroup>
                </Panel>
            )}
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
                <LabelGroup text='채우기'>
                    <ColorPicker
                        channels={4}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.theme.fill' }}
                    />
                </LabelGroup>
                <LabelGroup text='첫 번째'>
                    <ColorPicker
                        channels={4}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.theme.primary' }}
                    />
                </LabelGroup>
                <LabelGroup text='두 번째'>
                    <ColorPicker
                        channels={4}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.theme.secondary' }}
                    />
                </LabelGroup>
                <LabelGroup text='세 번째'>
                    <ColorPicker
                        channels={4}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.theme.tertiary' }}
                    />
                </LabelGroup>
                <LabelGroup text='모서리'>
                    <ColorPicker
                        channels={4}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.theme.corner' }}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='레이어'>
                <LabelGroup text='핸들'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.handles' }}
                    />
                </LabelGroup>
                <LabelGroup text='수치 표시'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.readout' }}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='렌더링'>
                <LabelGroup text='선 두께'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.lineThickness' }}
                        min={1}
                        max={10}
                        precision={1}
                    />
                </LabelGroup>
                <LabelGroup text='핸들 크기'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.handleSize' }}
                        min={2}
                        max={20}
                        precision={1}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='스냅'>
                <LabelGroup text='스냅'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.snap' }}
                    />
                </LabelGroup>
                <LabelGroup text='증분'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.snapIncrement' }}
                        min={0.05}
                        max={2}
                        precision={2}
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
