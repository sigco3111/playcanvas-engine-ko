import {
    BindingTwoWay,
    BooleanInput,
    LabelGroup,
    Panel,
    SelectInput,
    SliderInput
} from '@playcanvas/pcui/react';

import { PARALLAX_OCCLUSION, PARALLAX_OFFSET } from 'playcanvas';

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
            <Panel headerText='설정'>
                <LabelGroup text='모드'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.mode' }}
                        type='string'
                        options={[
                            // 'none' is not an engine mode - the example unassigns the height map
                            { v: 'none', t: '없음' },
                            { v: PARALLAX_OFFSET, t: '오프셋' },
                            { v: PARALLAX_OCCLUSION, t: '차폐' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='샘플'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.samples' }}
                        min={1}
                        max={64}
                        precision={0}
                    />
                </LabelGroup>
                <LabelGroup text='높이'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.height' }}
                        min={0.0}
                        max={2}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='기본'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.base' }}
                        min={0.0}
                        max={1}
                        precision={2}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='조명'>
                <LabelGroup text='스폿'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.spot' }}
                        value={observer.get('data.spot')}
                    />
                </LabelGroup>
                <LabelGroup text='전방향'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.omni' }}
                        value={observer.get('data.omni')}
                    />
                </LabelGroup>
                <LabelGroup text='환경'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.env' }}
                        min={0.0}
                        max={1}
                        precision={2}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
