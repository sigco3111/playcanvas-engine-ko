import {
    BindingTwoWay,
    BooleanInput,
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
        <Panel headerText='설정'>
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
            <LabelGroup text='그림자 해상도'>
                <SliderInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'settings.shadowAtlasResolution' }}
                    min={512}
                    max={4096}
                    precision={0}
                />
            </LabelGroup>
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
        </Panel>
    );
}
