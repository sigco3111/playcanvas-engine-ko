import {
    BindingTwoWay,
    ColorPicker,
    LabelGroup,
    BooleanInput,
    Panel,
    SelectInput,
    SliderInput,
    Label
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
            <Panel headerText='전역'>
                <LabelGroup text='혼합'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'blend' }}
                        min={0}
                        max={1}
                        precision={2}
                        step={0.01}
                    />
                </LabelGroup>
                <LabelGroup text='노출'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'exposure' }}
                        min={0}
                        max={3}
                        precision={2}
                        step={0.05}
                    />
                </LabelGroup>
                <LabelGroup text='밝기'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'brightness' }}
                        min={0}
                        max={5}
                        precision={2}
                        step={0.05}
                    />
                </LabelGroup>
                <LabelGroup text='텍스처 배율'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'textureScale' }}
                        min={0.25}
                        max={1}
                        precision={2}
                        step={0.05}
                    />
                </LabelGroup>
                <LabelGroup text='디버그'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'debugRt' }}
                        value={observer.get('debugRt') ?? true}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='환경'>
                <LabelGroup text='노출'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'skyExposure' }}
                        min={0}
                        max={5}
                        precision={2}
                        step={0.05}
                    />
                </LabelGroup>
                <LabelGroup text='회전'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'envRotation' }}
                        min={0}
                        max={360}
                        precision={0}
                        step={1}
                    />
                </LabelGroup>
                <LabelGroup text='하늘 돔'>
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
            </Panel>
            <Panel headerText='방향성 광원'>
                <LabelGroup text='강도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'lightIntensity' }}
                        min={0}
                        max={15}
                        precision={2}
                        step={0.05}
                    />
                </LabelGroup>
                <LabelGroup text='색상'>
                    <ColorPicker
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'lightColor' }}
                    />
                </LabelGroup>
                <LabelGroup text='그림자'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'shadows' }}
                        value={observer.get('shadows') ?? true}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='전방향 광원'>
                <LabelGroup text='강도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'omniIntensity' }}
                        min={0}
                        max={5}
                        precision={2}
                        step={0.05}
                    />
                </LabelGroup>
                <LabelGroup text='반지름'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'omniRadius' }}
                        min={0.1}
                        max={20}
                        precision={1}
                        step={0.1}
                    />
                </LabelGroup>
                <LabelGroup text='색상'>
                    <ColorPicker
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'omniColor' }}
                    />
                </LabelGroup>
                <LabelGroup text='그림자'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'omniShadows' }}
                        value={observer.get('omniShadows') || false}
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
