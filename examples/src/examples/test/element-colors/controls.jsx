import {
    BindingTwoWay,
    BooleanInput,
    LabelGroup,
    Panel,
    SliderInput
} from '@playcanvas/pcui/react';

/**
 * @import { Observer } from '@playcanvas/observer'
 * @import { ReactElement } from 'react'
 */

/**
 * @param {{ observer: Observer }} props - Control panel properties.
 * @returns {ReactElement} The controls.
 */
export function Controls({ observer }) {
    return (
        <Panel headerText='요소 색상'>
            {[
                ['animate', '애니메이션'],
                ['colors', '색상 순환'],
                ['opacity', '불투명도 진동'],
                ['world', '월드 공간'],
                ['masks', '마스크'],
                ['custom', '커스텀 머티리얼'],
                ['letterSpacing', '균일한 자간']
            ].map(([name, title]) => (
                <LabelGroup key={name} text={title}>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: `settings.${name}` }}
                    />
                </LabelGroup>
            ))}
            <LabelGroup text='색조 오프셋'>
                <SliderInput
                    min={0}
                    max={1}
                    precision={2}
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'settings.hue' }}
                />
            </LabelGroup>
            <LabelGroup text='불투명도'>
                <SliderInput
                    min={0}
                    max={1}
                    precision={2}
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'settings.alpha' }}
                />
            </LabelGroup>
        </Panel>
    );
}
