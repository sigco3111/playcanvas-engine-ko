import {
    BindingTwoWay,
    LabelGroup,
    BooleanInput,
    Button,
    Panel,
    SelectInput,
    SliderInput,
    Label,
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
            <Panel headerText='장면'>
                <LabelGroup text='URL'>
                    <TextInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'url' }}
                        value={observer.get('url') || ''}
                        placeholder='스플랫 URL 입력…'
                    />
                </LabelGroup>
                <LabelGroup text='방향'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'orientation' }}
                        type='number'
                        options={[
                            { v: 0, t: '0°' },
                            { v: 90, t: '90°' },
                            { v: 180, t: '180°' },
                            { v: 270, t: '270°' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='환경'>
                    <SelectInput
                        type='string'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'environment' }}
                        value={observer.get('environment') || 'none'}
                        options={[
                            { v: 'none', t: '없음' },
                            { v: 'rosendal', t: '로센달 일몰' },
                            { v: 'industrial-sunset', t: '산업 단지 일몰' },
                            { v: 'partly-cloudy', t: '구름 조금' },
                            { v: 'moonlit', t: '달빛 하늘' },
                            { v: 'sunflowers', t: '해바라기' },
                            { v: 'table-mountain', t: '테이블산' },
                            { v: 'cloud-layers', t: '구름 레이어' },
                            { v: 'night', t: '밤하늘' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='안개 밀도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'fogDensity' }}
                        min={0}
                        max={0.5}
                        precision={3}
                        step={0.001}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='카메라'>
                <LabelGroup text='카메라 프레임'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'cameraFrame' }}
                        value={observer.get('cameraFrame') || false}
                    />
                </LabelGroup>
                <LabelGroup text='시야각'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'cameraFov' }}
                        min={10}
                        max={360}
                        precision={0}
                    />
                </LabelGroup>
                <LabelGroup text='어안'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'fisheye' }}
                        min={0}
                        max={1}
                        precision={4}
                        step={0.0001}
                    />
                </LabelGroup>
                <LabelGroup text='수직 보정'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'verticalCorrection' }}
                        min={0}
                        max={1}
                        precision={2}
                        step={0.01}
                    />
                </LabelGroup>
                <LabelGroup text='높은 해상도'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'highRes' }}
                        value={observer.get('highRes') || false}
                    />
                </LabelGroup>
                <LabelGroup text='톤 매핑'>
                    <SelectInput
                        type='number'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'toneMapping' }}
                        value={observer.get('toneMapping') ?? 0}
                        options={[
                            { v: 0, t: '선형' },
                            { v: 1, t: 'Filmic' },
                            { v: 2, t: 'Hejl' },
                            { v: 3, t: 'ACES' },
                            { v: 4, t: 'ACES2' },
                            { v: 5, t: '중립' },
                            { v: 6, t: '없음' },
                            { v: 7, t: 'AgX' },
                            { v: 8, t: 'AgX 고대비' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='노출'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'exposure' }}
                        min={0}
                        max={5}
                        precision={2}
                        step={0.05}
                    />
                </LabelGroup>
            </Panel>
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
                <LabelGroup text='최소 픽셀 크기'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'minPixelSize' }}
                        min={0}
                        max={5}
                        precision={1}
                    />
                </LabelGroup>
                <LabelGroup text='최소 기여도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'minContribution' }}
                        min={0}
                        max={10}
                        precision={1}
                    />
                </LabelGroup>
                <LabelGroup text='알파 자르기'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'alphaClipForward' }}
                        min={0}
                        max={1}
                        precision={3}
                    />
                </LabelGroup>
                <LabelGroup text='방사형'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'radialSorting' }}
                        value={observer.get('radialSorting') ?? true}
                    />
                </LabelGroup>
                <LabelGroup text='확률적'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'stochastic' }}
                        value={observer.get('stochastic') || false}
                    />
                </LabelGroup>
                <LabelGroup text='디더링'>
                    <SelectInput
                        type='string'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'dither' }}
                        value={observer.get('dither') || 'bluenoise'}
                        options={[
                            { v: 'bluenoise', t: '블루 노이즈' },
                            { v: 'bayer2', t: 'Bayer 2' },
                            { v: 'bayer4', t: 'Bayer 4' },
                            { v: 'bayer8', t: 'Bayer 8' },
                            { v: 'bayer16', t: 'Bayer 16' },
                            { v: 'ignnoise', t: '그라데이션 노이즈' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='간단히'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'compact' }}
                        value={observer.get('compact') || false}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='LOD'>
                <LabelGroup text='LOD 프리셋'>
                    <SelectInput
                        type='string'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'lodPreset' }}
                        value={observer.get('lodPreset') || 'desktop'}
                        options={[
                            { v: 'desktop-max', t: '데스크톱 최고(0~20)' },
                            { v: 'desktop', t: '데스크톱(1~20)' },
                            { v: 'mobile-max', t: '모바일 최고(2~20)' },
                            { v: 'mobile', t: '모바일(3~20)' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='한도 모드'>
                    <SelectInput
                        type='string'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'splatBudgetMode' }}
                        value={observer.get('splatBudgetMode') || 'target'}
                        options={[
                            { v: 'target', t: '목표' },
                            { v: 'limit', t: '한도' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='LOD 기준 거리'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'lodBaseDistance' }}
                        min={0.1}
                        max={100}
                        precision={1}
                        step={0.1}
                    />
                </LabelGroup>
                <LabelGroup text='LOD 배율'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'lodMultiplier' }}
                        min={1.2}
                        max={10}
                        precision={2}
                        step={0.01}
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
                <Button
                    text='텍스처 기록'
                    onClick={() => {
                        observer.emit('logTextures');
                    }}
                />
                <Button
                    text='버퍼 기록'
                    onClick={() => {
                        observer.emit('logBuffers');
                    }}
                />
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
