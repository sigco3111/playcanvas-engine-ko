import {
    BindingTwoWay,
    LabelGroup,
    Panel,
    BooleanInput,
    SelectInput,
    SliderInput
} from '@playcanvas/pcui/react';

import { ANIM_LAYER_ADDITIVE, ANIM_LAYER_OVERWRITE } from 'playcanvas';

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
            <Panel headerText='전신 레이어'>
                <LabelGroup text='활성 상태'>
                    <SelectInput
                        options={['Idle', 'Walk'].map((_) => ({ v: _, t: _ }))}
                        binding={new BindingTwoWay()}
                        link={{
                            observer,
                            path: 'fullBodyLayer.state'
                        }}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='상체 레이어'>
                <LabelGroup text='활성 상태'>
                    <SelectInput
                        options={['Eager', 'Idle', 'Dance'].map((_) => ({ v: _, t: _ }))}
                        binding={new BindingTwoWay()}
                        link={{
                            observer,
                            path: 'upperBodyLayer.state'
                        }}
                    />
                </LabelGroup>
                <LabelGroup text='혼합 유형'>
                    <SelectInput
                        options={[
                            { v: ANIM_LAYER_OVERWRITE, t: '덮어쓰기' },
                            { v: ANIM_LAYER_ADDITIVE, t: '가산' }
                        ]}
                        value={ANIM_LAYER_ADDITIVE}
                        binding={new BindingTwoWay()}
                        link={{
                            observer,
                            path: 'upperBodyLayer.blendType'
                        }}
                    />
                </LabelGroup>
                <LabelGroup text='마스크 사용'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{
                            observer,
                            path: 'upperBodyLayer.useMask'
                        }}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='옵션'>
                <LabelGroup text='혼합'>
                    <SliderInput
                        min={0.01}
                        max={0.99}
                        binding={new BindingTwoWay()}
                        link={{
                            observer,
                            path: 'options.blend'
                        }}
                        value={0.5}
                    />
                </LabelGroup>
                <LabelGroup text='스켈레톤'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{
                            observer,
                            path: 'options.skeleton'
                        }}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
