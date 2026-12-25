import {
    BindingTwoWay,
    BooleanInput,
    LabelGroup,
    Panel,
    SelectInput,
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
            <Panel headerText='장면'>
                <LabelGroup text='렌더러'>
                    <SelectInput
                        type='number'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'renderer' }}
                        value={observer.get('renderer') ?? 0}
                        options={[
                            { v: 0, t: '자동' },
                            { v: 1, t: '래스터 (CPU 정렬)' },
                            { v: 2, t: '래스터 (GPU 정렬)' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='편집 모드'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'edit' }}
                    />
                </LabelGroup>
                <LabelGroup text='스플랫 한도(백만 개)'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'splatBudget' }}
                        min={1}
                        max={8}
                        precision={1}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='바람'>
                <LabelGroup text='세기'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'strength' }}
                        min={0}
                        max={1}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='속도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'speed' }}
                        min={0}
                        max={3}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='방향'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'direction' }}
                        min={0}
                        max={360}
                        precision={0}
                    />
                </LabelGroup>
                <LabelGroup text='돌풍 강도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'gustiness' }}
                        min={0}
                        max={1}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='너울거림'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'flutter' }}
                        min={0}
                        max={1}
                        precision={2}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
