import { BindingTwoWay, LabelGroup, Panel, SliderInput, SelectInput } from '@playcanvas/pcui/react';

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
            <Panel headerText='간접 기수 정렬 테스트'>
                <LabelGroup text='요소 수(천 단위)'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'options.elementsK' }}
                        min={1}
                        max={10000}
                        precision={0}
                    />
                </LabelGroup>
                <LabelGroup text='비트'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'options.bits' }}
                        options={[
                            { v: 4, t: '4비트(1패스)' },
                            { v: 8, t: '8비트(2패스)' },
                            { v: 12, t: '12비트(3패스)' },
                            { v: 16, t: '16비트(4패스)' },
                            { v: 20, t: '20비트(5패스)' },
                            { v: 24, t: '24비트(6패스)' },
                            { v: 28, t: '28비트(7패스)' },
                            { v: 32, t: '32비트(8패스)' }
                        ]}
                    />
                </LabelGroup>
                {/* Visible count auto-oscillates (10%-90%) to simulate camera rotation */}
            </Panel>
        </>
    );
}
