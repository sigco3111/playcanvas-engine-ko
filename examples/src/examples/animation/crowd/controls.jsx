import {
    BindingTwoWay,
    BooleanInput,
    Label,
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
            <Panel headerText='군중'>
                <LabelGroup text='개수'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.count' }}
                        min={1}
                        max={500}
                        precision={0}
                        step={1}
                    />
                </LabelGroup>
                <LabelGroup text='사용자 정의 경계 상자'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.customAabb' }}
                    />
                </LabelGroup>
                <LabelGroup text='그림자'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.shadows' }}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='최적화'>
                <LabelGroup text='화면 밖'>
                    <SelectInput
                        options={[
                            { v: 'full', t: '전체' },
                            { v: 'state', t: '상태' },
                            { v: 'none', t: '없음' }
                        ]}
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.offscreenUpdate' }}
                    />
                </LabelGroup>
                <LabelGroup text='예측'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.prediction' }}
                    />
                </LabelGroup>
                <LabelGroup text='거리 기반 LOD'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.lod' }}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='통계'>
                <LabelGroup text='애니메이션 갱신'>
                    <Label
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.stats.animTime' }}
                    />
                </LabelGroup>
                <LabelGroup text='평가됨'>
                    <Label
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.stats.evaluated' }}
                    />
                </LabelGroup>
                <LabelGroup text='화면 밖'>
                    <Label
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.stats.offscreen' }}
                    />
                </LabelGroup>
                <LabelGroup text='LOD로 건너뜀'>
                    <Label
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.stats.skipped' }}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
