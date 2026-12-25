import {
    BindingTwoWay,
    ColorPicker,
    LabelGroup,
    Panel,
    SliderInput,
    BooleanInput,
    SelectInput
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
    /**
     * @param {string} path - The observer path suffix.
     * @param {number} min - Slider minimum.
     * @param {number} max - Slider maximum.
     * @param {number} precision - Slider precision.
     * @returns {ReactElement} The slider.
     */
    const slider = (path, min, max, precision) => (
        <SliderInput
            binding={new BindingTwoWay()}
            link={{ observer, path: `data.${path}` }}
            min={min}
            max={max}
            precision={precision}
        />
    );

    /**
     * @param {string} path - The observer path suffix.
     * @returns {ReactElement} The toggle.
     */
    const toggle = (path) => (
        <BooleanInput
            type='toggle'
            binding={new BindingTwoWay()}
            link={{ observer, path: `data.${path}` }}
        />
    );

    return (
        <>
            <Panel headerText='장면' collapsible>
                <LabelGroup text='시간'>{slider('timeOfDay', 0, 24, 2)}</LabelGroup>
                <LabelGroup text='정반사 지수'>{slider('specularPower', 8, 2048, 0)}</LabelGroup>
                <LabelGroup text='정반사 강도'>
                    {slider('specularIntensity', 0, 4, 2)}
                </LabelGroup>
                <LabelGroup text='디퓨즈'>{slider('diffuseIntensity', 0, 1, 2)}</LabelGroup>
            </Panel>
            <Panel headerText='반사' collapsible>
                <LabelGroup text='소스'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.reflectionSource' }}
                        type='string'
                        options={[
                            { v: 'planar', t: '평면' },
                            { v: 'sky', t: '하늘 돔' },
                            { v: 'none', t: '없음' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='세기'>{slider('reflectionStrength', 0, 2, 2)}</LabelGroup>
                <LabelGroup text='하늘 흐림'>{slider('skyBlur', 0, 4, 1)}</LabelGroup>
                <LabelGroup text='프레넬 지수'>{slider('fresnelPower', 0.5, 16, 1)}</LabelGroup>
            </Panel>
            <Panel headerText='굴절' collapsible>
                <LabelGroup text='활성화'>{toggle('refraction')}</LabelGroup>
                <LabelGroup text='왜곡'>{slider('distortion', 0, 0.2, 3)}</LabelGroup>
                <LabelGroup text='불투명도'>{slider('opacity', 0, 1, 2)}</LabelGroup>
            </Panel>
            <Panel headerText='렌더링' collapsible collapsed>
                <LabelGroup text='경사 클리핑'>{toggle('obliqueClipping')}</LabelGroup>
                <LabelGroup text='클리핑 바이어스'>{slider('clipBias', 0, 2, 2)}</LabelGroup>
                <LabelGroup text='텍스처 배율'>{slider('textureScale', 0.1, 1, 2)}</LabelGroup>
            </Panel>
            <Panel headerText='물' collapsible>
                <LabelGroup text='프리셋'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.preset' }}
                        type='string'
                        options={[
                            { v: 'tropical', t: '열대 바다' },
                            { v: 'ocean', t: '대양' },
                            { v: 'murky', t: '탁한 물' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='깊이 효과'>{toggle('depthEffects')}</LabelGroup>
                <LabelGroup text='물가의 부드러움'>{slider('shoreSoftness', 0.01, 3, 2)}</LabelGroup>
                <LabelGroup text='요철 강도'>{slider('bumpiness', 0, 2, 2)}</LabelGroup>
                <LabelGroup text='잔물결 타일링'>{slider('rippleTiling', 0.01, 0.5, 3)}</LabelGroup>
                <LabelGroup text='잔물결 속도'>{slider('rippleSpeed', 0, 0.3, 3)}</LabelGroup>
                <LabelGroup text='거품'>{toggle('foam')}</LabelGroup>
                <LabelGroup text='거품 깊이'>{slider('foamDepth', 0.01, 3, 2)}</LabelGroup>
            </Panel>
            <Panel headerText='수중' collapsible>
                <LabelGroup text='집광 무늬'>{toggle('caustics')}</LabelGroup>
                <LabelGroup text='강도'>{slider('causticsStrength', 0, 4, 2)}</LabelGroup>
                <LabelGroup text='UV 배율'>{slider('causticsTiling', 0.01, 0.5, 3)}</LabelGroup>
                <LabelGroup text='속도'>{slider('causticsSpeed', 0, 0.2, 3)}</LabelGroup>
                <LabelGroup text='깊이 페이드'>{slider('causticsDepth', 0.1, 10, 1)}</LabelGroup>
                <LabelGroup text='스넬의 창'>{slider('snellWindow', 0.05, 0.95, 2)}</LabelGroup>
                <LabelGroup text='안개 밀도'>{slider('fogDensity', 0, 0.2, 3)}</LabelGroup>
                <LabelGroup text='안개 밝기'>{slider('fogBrightness', 0, 1, 2)}</LabelGroup>
                <LabelGroup text='안개 색상'>
                    <ColorPicker
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.fogColor' }}
                        channels={3}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='파도' collapsible>
                <LabelGroup text='활성화'>{toggle('waves')}</LabelGroup>
                <LabelGroup text='가파름'>{slider('waveSteepness', 0, 1, 2)}</LabelGroup>
                <LabelGroup text='진폭'>{slider('waveAmplitude', 0, 1, 2)}</LabelGroup>
                <LabelGroup text='길이'>{slider('waveLength', 1, 40, 1)}</LabelGroup>
                <LabelGroup text='속도'>{slider('waveSpeed', 0, 4, 2)}</LabelGroup>
                <LabelGroup text='방향'>{slider('waveDirection', 0, 360, 0)}</LabelGroup>
                <LabelGroup text='너울 진폭'>{slider('swellAmplitude', 0, 2, 2)}</LabelGroup>
                <LabelGroup text='너울 파장'>{slider('swellLength', 1, 200, 1)}</LabelGroup>
                <LabelGroup text='너울 속도'>{slider('swellSpeed', 0, 4, 2)}</LabelGroup>
                <LabelGroup text='너울 방향'>
                    {slider('swellDirection', 0, 360, 0)}
                </LabelGroup>
                <LabelGroup text='필터링'>{slider('waveFiltering', 0, 4, 2)}</LabelGroup>
            </Panel>
        </>
    );
}
