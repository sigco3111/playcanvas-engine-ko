import {
    BindingTwoWay,
    LabelGroup,
    Panel,
    SliderInput,
    SelectInput,
    ColorPicker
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
    const [type, setType] = useState('translate');
    const [proj, setProj] = useState(/** @type {number} */ (PROJECTION_PERSPECTIVE));

    // observe changes to the camera and gizmo type
    observer.on('*:set', (/** @type {string} */ path, /** @type {any} */ value) => {
        const [category, key] = path.split('.');
        switch (category) {
            case 'camera': {
                switch (key) {
                    case 'proj': {
                        setType(value);
                        break;
                    }
                }
                break;
            }
            case 'gizmo': {
                switch (key) {
                    case 'type': {
                        setType(value);
                        break;
                    }
                }
                break;
            }
        }
    });

    return (
        <>
            <Panel headerText='변환'>
                <LabelGroup text='유형'>
                    <SelectInput
                        options={[
                            { v: 'translate', t: '이동' },
                            { v: 'rotate', t: '회전' },
                            { v: 'scale', t: '배율' }
                        ]}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.type' }}
                        onSelect={setType}
                    />
                </LabelGroup>
                {(type === 'translate' || type === 'rotate') && (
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
                )}
                <LabelGroup text='크기'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gizmo.size' }}
                        min={0.1}
                        max={10.0}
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
            <Panel headerText='격자'>
                <LabelGroup text='X축 색상'>
                    <ColorPicker
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'grid.colorX' }}
                    />
                </LabelGroup>
                <LabelGroup text='Z축 색상'>
                    <ColorPicker
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'grid.colorZ' }}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='뷰 큐브'>
                <LabelGroup text='X축 색상'>
                    <ColorPicker
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'viewCube.colorX' }}
                    />
                </LabelGroup>
                <LabelGroup text='Y축 색상'>
                    <ColorPicker
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'viewCube.colorY' }}
                    />
                </LabelGroup>
                <LabelGroup text='Z축 색상'>
                    <ColorPicker
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'viewCube.colorZ' }}
                    />
                </LabelGroup>
                <LabelGroup text='반지름'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'viewCube.radius' }}
                        min={10}
                        max={50}
                    />
                </LabelGroup>
                <LabelGroup text='텍스트 크기'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'viewCube.textSize' }}
                        min={1}
                        max={50}
                    />
                </LabelGroup>
                <LabelGroup text='선 두께'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'viewCube.lineThickness' }}
                        min={1}
                        max={20}
                    />
                </LabelGroup>
                <LabelGroup text='선 길이'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'viewCube.lineLength' }}
                        min={10}
                        max={200}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
