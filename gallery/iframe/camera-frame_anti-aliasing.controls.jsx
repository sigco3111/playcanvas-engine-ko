import {
    BindingTwoWay,
    BooleanInput,
    LabelGroup,
    Panel,
    SelectInput,
    SliderInput
} from '@playcanvas/pcui/react';
import { useEffect, useState } from 'react';

/**
 * @import { Observer } from '@playcanvas/observer'
 * @import { ReactElement } from 'react'
 */

/**
 * @param {{ observer: Observer }} props - The control panel props.
 * @returns {ReactElement} The control panel.
 */
export function Controls({ observer }) {
    // the SMAA debug views are offered only while a method using SMAA is selected
    const [method, setMethod] = useState(observer.get('data.aa.method'));
    useEffect(() => {
        // observer.on returns an EventHandle to unbind with - the observer has no 'off' method
        const event = observer.on('data.aa.method:set', setMethod);
        return () => event?.unbind();
    }, [observer]);
    const smaa = method?.startsWith('smaa') || method === 'msaaSmaa';

    return (
        <>
            <Panel headerText='안티앨리어싱'>
                <LabelGroup text='방식'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.aa.method' }}
                        type='string'
                        options={[
                            { v: 'none', t: '없음' },
                            { v: 'smaaLow', t: 'SMAA (낮음)' },
                            { v: 'smaaMedium', t: 'SMAA (중간)' },
                            { v: 'smaaHigh', t: 'SMAA (높음)' },
                            { v: 'smaaUltra', t: 'SMAA (최고)' },
                            { v: 'taa', t: 'TAA' },
                            { v: 'taaUpscale', t: 'TAA (업스케일)' },
                            { v: 'msaa', t: 'MSAA 4배' },
                            { v: 'msaaSmaa', t: 'MSAA 4배 + SMAA (높음)' }
                        ]}
                    />
                </LabelGroup>
                {smaa && (
                    <LabelGroup text='SMAA 디버그'>
                        <SelectInput
                            binding={new BindingTwoWay()}
                            link={{ observer, path: 'data.aa.debug' }}
                            type='string'
                            options={[
                                { v: 'none', t: '없음' },
                                { v: 'edges', t: '윤곽' },
                                { v: 'weights', t: '가중치' }
                            ]}
                        />
                    </LabelGroup>
                )}
            </Panel>
            <Panel headerText='장면 렌더링'>
                <LabelGroup text='해상도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.scene.scale' }}
                        min={0.25}
                        max={1}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='선명도'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.scene.sharpness' }}
                        min={0}
                        max={1}
                        precision={2}
                    />
                </LabelGroup>
                <LabelGroup text='블룸'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.scene.bloom' }}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
