import {
    BindingTwoWay,
    BooleanInput,
    LabelGroup,
    Panel,
    SliderInput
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
            <Panel headerText='광원'>
                <LabelGroup text='직사각형'>
                    <BooleanInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'script.rect.enabled' }}
                    />
                </LabelGroup>
                <LabelGroup text='직사각형 광원(lm)'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'script.rect.luminance' }}
                        min={0.0}
                        max={800000.0}
                    />
                </LabelGroup>
                <LabelGroup text='점'>
                    <BooleanInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'script.point.enabled' }}
                    />
                </LabelGroup>
                <LabelGroup text='점 광원(lm)'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'script.point.luminance' }}
                        min={0.0}
                        max={2000000.0}
                    />
                </LabelGroup>
                <LabelGroup text='스폿'>
                    <BooleanInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'script.spot.enabled' }}
                    />
                </LabelGroup>
                <LabelGroup text='스포트라이트(lm)'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'script.spot.luminance' }}
                        min={0.0}
                        max={1000000.0}
                    />
                </LabelGroup>
                <LabelGroup text='스포트라이트 각도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'script.spot.aperture' }}
                        min={1.0}
                        max={90.0}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='카메라'>
                <LabelGroup text='조리개(F/x)'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'script.camera.aperture' }}
                        min={1.0}
                        max={16.0}
                    />
                </LabelGroup>
                <LabelGroup text='셔터(1/x초)'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'script.camera.shutter' }}
                        min={1.0}
                        max={8000.0}
                    />
                </LabelGroup>
                <LabelGroup text='ISO'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'script.camera.sensitivity' }}
                        min={100.0}
                        max={1000.0}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='장면'>
                <LabelGroup text='애니메이션 재생'>
                    <BooleanInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'script.camera.animate' }}
                    />
                </LabelGroup>
                <LabelGroup text='물리 단위 사용'>
                    <BooleanInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'script.scene.physicalUnits' }}
                    />
                </LabelGroup>
                <LabelGroup text='하늘빛'>
                    <BooleanInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'script.scene.sky' }}
                    />
                </LabelGroup>
                <LabelGroup text='하늘(lm/m²)'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'script.sky.luminance' }}
                        min={0.0}
                        max={100000.0}
                    />
                </LabelGroup>
                <LabelGroup text='태양(lm/m²)'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'script.sun.luminance' }}
                        min={0.0}
                        max={100000.0}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
