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

import {
    LIGHTSHAPE_DISK,
    LIGHTSHAPE_PUNCTUAL,
    LIGHTSHAPE_RECT,
    LIGHTSHAPE_SPHERE,
    PROJECTION_ORTHOGRAPHIC,
    PROJECTION_PERSPECTIVE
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
    const [type, setType] = useState('spot');
    const [shape, setShape] = useState(/** @type {number} */ (LIGHTSHAPE_PUNCTUAL));
    const [proj, setProj] = useState(/** @type {number} */ (PROJECTION_PERSPECTIVE));

    // the gizmo draws area shapes in place of punctual ones, and no handles for a directional
    const area = shape !== LIGHTSHAPE_PUNCTUAL;
    const directional = type === 'directional';
    const editable = !directional || area;
    const cone = type === 'spot' && !area;

    return (
        <>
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
                <LabelGroup text='배경'>
                    <ColorPicker
                        channels={4}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.theme.backdrop' }}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='레이어'>
                {editable && (
                    <>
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
                    </>
                )}
                <LabelGroup text='아이콘'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.icon' }}
                    />
                </LabelGroup>
                {!directional && (
                    <LabelGroup text='지면 선'>
                        <BooleanInput
                            type='toggle'
                            binding={new BindingTwoWay()}
                            link={{ observer, path: 'gizmo.groundLine' }}
                        />
                    </LabelGroup>
                )}
                <LabelGroup text='광원 색상 사용'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.useLightColor' }}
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
                {directional && !area && (
                    <LabelGroup text='화살표 크기'>
                        <SliderInput
                            binding={new BindingTwoWay()}
                            link={{ observer, path: 'gizmo.size' }}
                            min={0.2}
                            max={3}
                            precision={2}
                        />
                    </LabelGroup>
                )}
                {editable && (
                    <LabelGroup text='핸들 크기'>
                        <SliderInput
                            binding={new BindingTwoWay()}
                            link={{ observer, path: 'gizmo.handleSize' }}
                            min={2}
                            max={20}
                            precision={1}
                        />
                    </LabelGroup>
                )}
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
            {editable && (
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
                    {cone && (
                        <LabelGroup text='각도 증분'>
                            <SliderInput
                                binding={new BindingTwoWay()}
                                link={{ observer, path: 'gizmo.snapAngleIncrement' }}
                                min={1}
                                max={45}
                                precision={0}
                            />
                        </LabelGroup>
                    )}
                </Panel>
            )}
            <Panel headerText='광원'>
                <LabelGroup text='유형'>
                    <SelectInput
                        options={[
                            { v: 'directional', t: '방향성' },
                            { v: 'omni', t: '전방향' },
                            { v: 'spot', t: '스폿' }
                        ]}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'light.type' }}
                        onSelect={setType}
                    />
                </LabelGroup>
                <LabelGroup text='모양'>
                    <SelectInput
                        type='number'
                        options={[
                            { v: LIGHTSHAPE_PUNCTUAL, t: '크기 없는 광원' },
                            { v: LIGHTSHAPE_RECT, t: '직사각형' },
                            { v: LIGHTSHAPE_DISK, t: '원판' },
                            { v: LIGHTSHAPE_SPHERE, t: '구' }
                        ]}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'light.shape' }}
                        onSelect={(value) => setShape(Number(value) || LIGHTSHAPE_PUNCTUAL)}
                    />
                </LabelGroup>
                <LabelGroup text='색상'>
                    <ColorPicker
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'light.color' }}
                    />
                </LabelGroup>
                {type !== 'directional' && (
                    <LabelGroup text='범위'>
                        <SliderInput
                            binding={new BindingTwoWay()}
                            link={{ observer, path: 'light.range' }}
                            min={0.5}
                            max={15}
                            precision={1}
                        />
                    </LabelGroup>
                )}
                {type === 'spot' && (
                    <>
                        <LabelGroup text='내부 각도'>
                            <SliderInput
                                binding={new BindingTwoWay()}
                                link={{ observer, path: 'light.innerConeAngle' }}
                                min={0}
                                max={90}
                            />
                        </LabelGroup>
                        <LabelGroup text='외부 각도'>
                            <SliderInput
                                binding={new BindingTwoWay()}
                                link={{ observer, path: 'light.outerConeAngle' }}
                                min={0}
                                max={90}
                            />
                        </LabelGroup>
                    </>
                )}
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
