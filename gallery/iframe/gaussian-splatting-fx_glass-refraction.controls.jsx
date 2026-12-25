import {
    BindingTwoWay,
    LabelGroup,
    Panel,
    SelectInput,
    SliderInput,
    VectorInput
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
            <Panel headerText='모양'>
                <LabelGroup text='모양'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'shape' }}
                        value={observer.get('shape') ?? 'cube'}
                        options={[
                            { v: 'cube', t: '정육면체' },
                            { v: 'gem', t: '보석' },
                            { v: 'prism', t: '육각기둥' },
                            { v: 'sphere', t: '구' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='크기'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'size' }}
                        min={0.6}
                        max={2.5}
                        precision={2}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='스플랫'>
                <LabelGroup text='오프셋'>
                    <VectorInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'splatOffset' }}
                        dimensions={3}
                    />
                </LabelGroup>
                <LabelGroup text='배율'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'splatScale' }}
                        min={0.01}
                        max={0.3}
                        precision={3}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='표현'>
                <LabelGroup text='노출'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'exposure' }}
                        min={0}
                        max={3}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='배경'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'background' }}
                        min={0}
                        max={3}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='굴절률'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'ior' }}
                        min={1.0}
                        max={2.4}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='분산'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'dispersion' }}
                        min={0}
                        max={10}
                        precision={1}
                    />
                </LabelGroup>
                <LabelGroup text='두께'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'thickness' }}
                        min={0}
                        max={1.5}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='반사'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'reflection' }}
                        min={0}
                        max={10}
                        precision={1}
                    />
                </LabelGroup>
                <LabelGroup text='서리'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'frost' }}
                        min={0}
                        max={1}
                        precision={2}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
