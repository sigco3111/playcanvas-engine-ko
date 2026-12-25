import {
    BindingTwoWay,
    LabelGroup,
    Label,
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
            <Panel headerText='설정'>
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
            </Panel>
            <Panel headerText='LOD'>
                <LabelGroup text='LOD 프리셋'>
                    <SelectInput
                        type='string'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'lodPreset' }}
                        value={observer.get('lodPreset') || 'desktop-max'}
                        options={[
                            { v: 'desktop-max', t: '데스크톱 최고(0~20)' },
                            { v: 'desktop', t: '데스크톱(1~20)' },
                            { v: 'mobile-max', t: '모바일 최고(2~20)' },
                            { v: 'mobile', t: '모바일(3~20)' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='스플랫 한도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'splatBudget' }}
                        min={0}
                        max={40}
                        precision={1}
                        step={0.1}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='디버그'>
                <LabelGroup text='디버그 렌더링'>
                    <SelectInput
                        type='number'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'debug' }}
                        value={observer.get('debug') ?? 0}
                        options={[
                            { v: 0, t: '없음' },
                            { v: 1, t: 'LOD' },
                            { v: 2, t: '구면 조화 함수 갱신' },
                            { v: 4, t: '축 정렬 경계 상자' },
                            { v: 5, t: '노드 경계 상자' }
                        ]}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='통계'>
                <LabelGroup text='해상도'>
                    <Label
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.stats.resolution' }}
                        value={observer.get('data.stats.resolution')}
                    />
                </LabelGroup>
                <LabelGroup text='가우시안 스플랫 수'>
                    <Label
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.stats.gsplats' }}
                        value={observer.get('data.stats.gsplats')}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
