import {
    BindingTwoWay,
    BooleanInput,
    Button,
    Label,
    LabelGroup,
    Panel,
    SelectInput,
    SliderInput
} from '@playcanvas/pcui/react';

import {
    SHADOW_PCF1_16F,
    SHADOW_PCF1_32F,
    SHADOW_PCF3_16F,
    SHADOW_PCF3_32F,
    SHADOW_PCF5_16F,
    SHADOW_PCF5_32F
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
            <Panel headerText='아틀라스'>
                <LabelGroup text='해상도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.shadowAtlasResolution' }}
                        min={256}
                        max={4096}
                        precision={0}
                    />
                </LabelGroup>
                <LabelGroup text='분할'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.atlasSplit' }}
                        type='number'
                        options={[
                            { v: 0, t: '자동' },
                            { v: 1, t: '그림자 7개' },
                            { v: 2, t: '그림자 12개' },
                            { v: 3, t: '그림자 16개' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='필터'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.shadowType' }}
                        type='number'
                        options={[
                            { v: SHADOW_PCF1_32F, t: 'PCF1_32F' },
                            { v: SHADOW_PCF3_32F, t: 'PCF3_32F' },
                            { v: SHADOW_PCF5_32F, t: 'PCF5_32F' },
                            { v: SHADOW_PCF1_16F, t: 'PCF1_16F' },
                            { v: SHADOW_PCF3_16F, t: 'PCF3_16F' },
                            { v: SHADOW_PCF5_16F, t: 'PCF5_16F' }
                        ]}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='광원'>
                <LabelGroup text='그림자 켜기'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.shadowsEnabled' }}
                        value={observer.get('settings.shadowsEnabled')}
                    />
                </LabelGroup>
                <LabelGroup text='쿠키 켜기'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.cookiesEnabled' }}
                        value={observer.get('settings.cookiesEnabled')}
                    />
                </LabelGroup>
                <LabelGroup text='정적'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.static' }}
                        value={observer.get('settings.static')}
                    />
                </LabelGroup>
                <LabelGroup text='그림자 강도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.shadowIntensity' }}
                        min={0}
                        max={1}
                        value={observer.get('settings.shadowIntensity')}
                    />
                </LabelGroup>
                <LabelGroup text='쿠키 강도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.cookieIntensity' }}
                        min={0}
                        max={1}
                        value={observer.get('settings.cookieIntensity')}
                    />
                </LabelGroup>
                <Button text='광원 추가' onClick={() => observer.emit('add')} />
                <Button text='광원 제거' onClick={() => observer.emit('remove')} />
                <LabelGroup text='광원 수'>
                    <Label
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.numLights' }}
                        value={observer.get('settings.numLights')}
                    />
                </LabelGroup>
                <LabelGroup text='16비트 인덱스'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.use16BitIndex' }}
                        value={observer.get('settings.use16BitIndex')}
                    />
                </LabelGroup>
                <LabelGroup text='최대 광원 수'>
                    <Label
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.maxLightsInfo' }}
                        value={observer.get('settings.maxLightsInfo')}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='디버그'>
                <LabelGroup text='셀'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.debug' }}
                        value={observer.get('settings.debug')}
                    />
                </LabelGroup>
                <LabelGroup text='아틀라스'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.debugAtlas' }}
                        value={observer.get('settings.debugAtlas')}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
