import {
    BindingTwoWay,
    LabelGroup,
    Panel,
    BooleanInput,
    SliderInput,
    VectorInput,
    TextInput
} from '@playcanvas/pcui/react';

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
            <Panel headerText='속성'>
                <LabelGroup text='오빗 사용'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'attr.enableOrbit' }}
                    />
                </LabelGroup>
                <LabelGroup text='비행 사용'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'attr.enableFly' }}
                    />
                </LabelGroup>
                <LabelGroup text='평행 이동 사용'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'attr.enablePan' }}
                    />
                </LabelGroup>
                <LabelGroup text='회전 속도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'attr.rotateSpeed' }}
                        min={0.1}
                        max={1}
                        step={0.01}
                    />
                </LabelGroup>
                <LabelGroup text='회전 조이스틱 감도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'attr.rotateJoystickSens' }}
                        min={0}
                        max={10}
                        step={0.01}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='이동 속도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'attr.moveSpeed' }}
                        min={1}
                        max={100}
                    />
                </LabelGroup>
                <LabelGroup text='빠른 이동 속도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'attr.moveFastSpeed' }}
                        min={1}
                        max={100}
                    />
                </LabelGroup>
                <LabelGroup text='느린 이동 속도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'attr.moveSlowSpeed' }}
                        min={1}
                        max={100}
                    />
                </LabelGroup>
                <LabelGroup text='줌 속도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'attr.zoomSpeed' }}
                        min={0}
                        max={10}
                        step={0.001}
                        precision={3}
                    />
                </LabelGroup>
                <LabelGroup text='핀치 줌 감도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'attr.zoomPinchSens' }}
                        min={0}
                        max={10}
                        step={0.01}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='초점 감쇠'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'attr.focusDamping' }}
                        min={0}
                        max={0.999}
                        step={0.001}
                        precision={3}
                    />
                </LabelGroup>
                <LabelGroup text='회전 감쇠'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'attr.rotateDamping' }}
                        min={0}
                        max={0.999}
                        step={0.001}
                        precision={3}
                    />
                </LabelGroup>
                <LabelGroup text='이동 감쇠'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'attr.moveDamping' }}
                        min={0}
                        max={0.999}
                        step={0.001}
                        precision={3}
                    />
                </LabelGroup>
                <LabelGroup text='줌 감쇠'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'attr.zoomDamping' }}
                        min={0}
                        max={0.999}
                        step={0.001}
                        precision={3}
                    />
                </LabelGroup>
                <LabelGroup text='피치 범위'>
                    <VectorInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'attr.pitchRange' }}
                        dimensions={2}
                    />
                </LabelGroup>
                <LabelGroup text='요 범위'>
                    <VectorInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'attr.yawRange' }}
                        dimensions={2}
                    />
                </LabelGroup>
                <LabelGroup text='줌 범위'>
                    <VectorInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'attr.zoomRange' }}
                        dimensions={2}
                    />
                </LabelGroup>
                <LabelGroup text='최소 줌 배율'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'attr.zoomScaleMin' }}
                        min={0}
                        max={1}
                        step={0.001}
                        precision={3}
                    />
                </LabelGroup>
                <LabelGroup text='게임패드 데드존'>
                    <VectorInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'attr.gamepadDeadZone' }}
                        dimensions={2}
                    />
                </LabelGroup>
                <LabelGroup text='모바일 입력 배치'>
                    <TextInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'attr.mobileInputLayout' }}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
