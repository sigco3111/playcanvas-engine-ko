import {
    BindingTwoWay,
    BooleanInput,
    LabelGroup,
    Panel,
    SelectInput,
    SliderInput
} from '@playcanvas/pcui/react';

import {
    TONEMAP_ACES,
    TONEMAP_ACES2,
    TONEMAP_AGX,
    TONEMAP_AGX_PUNCHY,
    TONEMAP_FILMIC,
    TONEMAP_HEJL,
    TONEMAP_LINEAR,
    TONEMAP_NEUTRAL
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
    return (
        <>
            <Panel headerText='렌더러'>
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
                <LabelGroup text='안티앨리어싱'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.antialias' }}
                        options={[
                            { v: 'auto', t: '자동(파일 설정)' },
                            { v: 'on', t: '켜짐' },
                            { v: 'off', t: '꺼짐' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='안티앨리어싱 필터 크기'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.antiAliasFilterSize' }}
                        min={0.05}
                        max={0.5}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='구면 조화 함수 갱신 각도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.colorUpdateAngle' }}
                        min={0}
                        max={30}
                        precision={1}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='장면'>
                <LabelGroup text='하늘 돔'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.skydome' }}
                    />
                </LabelGroup>
                <LabelGroup text='간단히'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.compact' }}
                    />
                </LabelGroup>
                <LabelGroup text='스플랫 한도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.splatBudget' }}
                        min={0}
                        max={40}
                        precision={1}
                        step={0.1}
                    />
                </LabelGroup>
                <LabelGroup text='방향'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.orientation' }}
                        type='number'
                        options={[
                            { v: 0, t: '0°' },
                            { v: 90, t: '90°' },
                            { v: 180, t: '180°' },
                            { v: 270, t: '270°' }
                        ]}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='톤과 색상'>
                <LabelGroup text='톤 매핑'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.tonemapping' }}
                        type='number'
                        options={[
                            { v: TONEMAP_LINEAR, t: '선형' },
                            { v: TONEMAP_FILMIC, t: 'FILMIC' },
                            { v: TONEMAP_HEJL, t: 'HEJL' },
                            { v: TONEMAP_ACES, t: 'ACES' },
                            { v: TONEMAP_ACES2, t: 'ACES2' },
                            { v: TONEMAP_NEUTRAL, t: '중립' },
                            { v: TONEMAP_AGX, t: 'AGX' },
                            { v: TONEMAP_AGX_PUNCHY, t: 'AgX 고대비' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='노출(EV)'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.grading.exposure' }}
                        min={-10}
                        max={10}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='대비'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.grading.contrast' }}
                        min={0.5}
                        max={1.5}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='블룸'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.bloom.enabled' }}
                    />
                </LabelGroup>
                <LabelGroup text='블룸 강도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.bloom.intensity' }}
                        min={0}
                        max={0.2}
                        precision={3}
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
