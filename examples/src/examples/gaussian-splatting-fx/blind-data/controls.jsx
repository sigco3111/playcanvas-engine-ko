import {
    BindingTwoWay,
    BooleanInput,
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
        <Panel headerText='설정'>
            <LabelGroup text='보기'>
                <SelectInput
                    type='number'
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'view' }}
                    value={observer.get('view') ?? 0}
                    options={[
                        { v: 0, t: '효과' },
                        { v: 1, t: '로고 필드' },
                        { v: 2, t: '가장자리 필드' }
                    ]}
                />
            </LabelGroup>
            <LabelGroup text='애니메이션 재생'>
                <BooleanInput
                    type='toggle'
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'animate' }}
                />
            </LabelGroup>
            <LabelGroup text='광택'>
                <SliderInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'shine' }}
                    min={0}
                    max={2}
                    precision={2}
                />
            </LabelGroup>
            <LabelGroup text='색조'>
                <SliderInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'hue' }}
                    min={-180}
                    max={180}
                    precision={0}
                />
            </LabelGroup>
            <LabelGroup text='파도'>
                <SliderInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'waves' }}
                    min={0}
                    max={2}
                    precision={2}
                />
            </LabelGroup>
        </Panel>
    );
}
