import {
    BindingTwoWay,
    LabelGroup,
    Panel,
    ColorPicker,
    SliderInput,
    SelectInput,
    BooleanInput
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
            <Panel headerText='변환'>
                <LabelGroup text='좌표 공간'>
                    <SelectInput
                        options={[
                            { v: 'world', t: '월드' },
                            { v: 'local', t: '로컬' }
                        ]}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.coordSpace' }}
                    />
                </LabelGroup>
                <LabelGroup text='크기'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.size' }}
                        min={0.1}
                        max={2.0}
                    />
                </LabelGroup>
                <LabelGroup text='스냅'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.snap' }}
                    />
                </LabelGroup>
                <LabelGroup text='스냅 간격'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.snapAngleIncrement' }}
                        min={1}
                        max={10}
                        precision={0}
                    />
                </LabelGroup>
                <LabelGroup text='드래그 모드'>
                    <SelectInput
                        options={[
                            { v: 'show', t: '표시' },
                            { v: 'hide', t: '숨기기' },
                            { v: 'selected', t: '선택 항목' }
                        ]}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.dragMode' }}
                    />
                </LabelGroup>
                <LabelGroup text='회전 모드'>
                    <SelectInput
                        options={[
                            { v: 'absolute', t: '절대' },
                            { v: 'orbit', t: '오빗' }
                        ]}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.rotationMode' }}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='테마'>
                <LabelGroup text='모양 기본 X'>
                    <ColorPicker
                        channels={4}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.theme.shapeBase.x' }}
                    />
                </LabelGroup>
                <LabelGroup text='모양 기본 Y'>
                    <ColorPicker
                        channels={4}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.theme.shapeBase.y' }}
                    />
                </LabelGroup>
                <LabelGroup text='모양 기본 Z'>
                    <ColorPicker
                        channels={4}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.theme.shapeBase.z' }}
                    />
                </LabelGroup>
                <LabelGroup text='모양 기본 XYZ'>
                    <ColorPicker
                        channels={4}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.theme.shapeBase.xyz' }}
                    />
                </LabelGroup>
                <LabelGroup text='모양 기본 면'>
                    <ColorPicker
                        channels={4}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.theme.shapeBase.f' }}
                    />
                </LabelGroup>
                <LabelGroup text='모양 호버 X'>
                    <ColorPicker
                        channels={4}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.theme.shapeHover.x' }}
                    />
                </LabelGroup>
                <LabelGroup text='모양 호버 Y'>
                    <ColorPicker
                        channels={4}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.theme.shapeHover.y' }}
                    />
                </LabelGroup>
                <LabelGroup text='모양 호버 Z'>
                    <ColorPicker
                        channels={4}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.theme.shapeHover.z' }}
                    />
                </LabelGroup>
                <LabelGroup text='모양 호버 XYZ'>
                    <ColorPicker
                        channels={4}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.theme.shapeHover.xyz' }}
                    />
                </LabelGroup>
                <LabelGroup text='모양 호버 면'>
                    <ColorPicker
                        channels={4}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.theme.shapeHover.f' }}
                    />
                </LabelGroup>
                <LabelGroup text='가이드 기본 X'>
                    <ColorPicker
                        channels={4}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.theme.guideBase.x' }}
                    />
                </LabelGroup>
                <LabelGroup text='가이드 기본 Y'>
                    <ColorPicker
                        channels={4}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.theme.guideBase.y' }}
                    />
                </LabelGroup>
                <LabelGroup text='가이드 기본 Z'>
                    <ColorPicker
                        channels={4}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.theme.guideBase.z' }}
                    />
                </LabelGroup>
                <LabelGroup text='가이드 가림'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.theme.guideOcclusion' }}
                        min={0}
                        max={1}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='비활성화'>
                    <ColorPicker
                        channels={4}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.theme.disabled' }}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='교차'>
                <LabelGroup text='고리 허용 범위'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.ringTolerance' }}
                        min={0}
                        max={0.5}
                        precision={2}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='렌더링'>
                <LabelGroup text='가이드 두께'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.guideThickness' }}
                        min={0.5}
                        max={8}
                        precision={1}
                    />
                </LabelGroup>
                <LabelGroup text='XYZ 튜브 반지름'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.xyzTubeRadius' }}
                    />
                </LabelGroup>
                <LabelGroup text='XYZ 고리 반지름'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.xyzRingRadius' }}
                    />
                </LabelGroup>
                <LabelGroup text='면 튜브 반지름'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.faceTubeRadius' }}
                    />
                </LabelGroup>
                <LabelGroup text='면 고리 반지름'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.faceRingRadius' }}
                        max={2}
                    />
                </LabelGroup>
                <LabelGroup text='중앙 반지름'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.centerRadius' }}
                    />
                </LabelGroup>
                <LabelGroup text='각도 가이드 두께'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.angleGuideThickness' }}
                        min={0.001}
                        max={0.1}
                        step={0.01}
                        precision={3}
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
