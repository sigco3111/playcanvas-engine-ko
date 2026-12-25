import {
    BindingTwoWay,
    BooleanInput,
    VectorInput,
    LabelGroup,
    Panel,
    SliderInput,
    SelectInput
} from '@playcanvas/pcui/react';

import { SKYTYPE_BOX, SKYTYPE_DOME, SKYTYPE_INFINITE } from 'playcanvas';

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
            <Panel headerText='하늘'>
                <LabelGroup text='프리셋'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.skybox.preset' }}
                        type='string'
                        options={[
                            { v: 'Street Dome', t: '거리 돔' },
                            { v: 'Street Infinite', t: '거리(무한)' },
                            { v: 'Room', t: '방' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='유형'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.skybox.type' }}
                        type='string'
                        options={[
                            { v: SKYTYPE_INFINITE, t: '무한' },
                            { v: SKYTYPE_BOX, t: '상자' },
                            { v: SKYTYPE_DOME, t: '돔' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='노출'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.skybox.exposure' }}
                        min={0}
                        max={3}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='회전'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.skybox.rotation' }}
                        min={0}
                        max={360}
                        precision={0}
                    />
                </LabelGroup>
                <LabelGroup text='배율'>
                    <VectorInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.skybox.scale' }}
                        value={[1, 1, 1]}
                        precision={1}
                    />
                </LabelGroup>
                <LabelGroup text='위치'>
                    <VectorInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.skybox.position' }}
                        value={[0, 0, 0]}
                        precision={1}
                    />
                </LabelGroup>
                <LabelGroup text='삼각대 Y'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.skybox.tripodY' }}
                        min={0}
                        max={1}
                        precision={2}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='색상 보정'>
                <LabelGroup text='활성화'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.colorEnhance.enabled' }}
                    />
                </LabelGroup>
                <LabelGroup text='어두운 영역'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.colorEnhance.shadows' }}
                        min={-3}
                        max={3}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='밝은 영역'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.colorEnhance.highlights' }}
                        min={-3}
                        max={3}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='중간 톤'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.colorEnhance.midtones' }}
                        min={-1}
                        max={1}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='생동감'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.colorEnhance.vibrance' }}
                        min={-1}
                        max={1}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='안개 제거'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.colorEnhance.dehaze' }}
                        min={-1}
                        max={1}
                        precision={2}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
