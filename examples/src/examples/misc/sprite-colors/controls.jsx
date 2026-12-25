import {
    BindingTwoWay,
    BooleanInput,
    Label,
    LabelGroup,
    Panel,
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
        <Panel headerText='색이 흐르는 바다'>
            <LabelGroup text='해파리'>
                <SliderInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'settings.count' }}
                    min={25}
                    max={250}
                    precision={0}
                />
            </LabelGroup>
            <LabelGroup text='속도'>
                <SliderInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'settings.speed' }}
                    min={0}
                    max={2}
                    precision={2}
                />
            </LabelGroup>
            {[['motion', '움직임'], ['colors', '색상'], ['opacity', '불투명도'], ['animation', '애니메이션']].map(([name, label]) => (
                <LabelGroup key={name} text={label}>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: `settings.${name}` }}
                    />
                </LabelGroup>
            ))}
            <Label text='아틀라스 하나로 스프라이트 색상을 따로 제어합니다.' />
        </Panel>
    );
}
