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
                        link={{ observer, path: 'gizmo.snapIncrement' }}
                        min={1}
                        max={10}
                        precision={0}
                    />
                </LabelGroup>
                <LabelGroup text='평면 뒤집기'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.flipPlanes' }}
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
                <LabelGroup text='선 허용 범위'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.axisLineTolerance' }}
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
                <LabelGroup text='간격'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.axisGap' }}
                    />
                </LabelGroup>
                <LabelGroup text='선 두께'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.axisLineThickness' }}
                    />
                </LabelGroup>
                <LabelGroup text='선 길이'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.axisLineLength' }}
                    />
                </LabelGroup>
                <LabelGroup text='화살표 두께'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.axisArrowThickness' }}
                    />
                </LabelGroup>
                <LabelGroup text='화살표 길이'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.axisArrowLength' }}
                    />
                </LabelGroup>
                <LabelGroup text='평면 크기'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.axisPlaneSize' }}
                    />
                </LabelGroup>
                <LabelGroup text='평면 간격'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.axisPlaneGap' }}
                    />
                </LabelGroup>
                <LabelGroup text='평면 불투명도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.axisPlaneOpacity' }}
                        min={0}
                        max={1}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='평면 윤곽선'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.axisPlaneOutlineThickness' }}
                        min={0}
                        max={0.05}
                        precision={3}
                    />
                </LabelGroup>
                <LabelGroup text='페이드 각도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.axisFadeAngle' }}
                        min={0}
                        max={60}
                        precision={0}
                    />
                </LabelGroup>
                <LabelGroup text='중앙 크기'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.axisCenterSize' }}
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
