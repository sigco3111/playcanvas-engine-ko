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
    /**
     * @param {string} text - The label.
     * @param {string} path - The observer path.
     * @returns {ReactElement} A toggle bound to the path.
     */
    const toggle = (text, path) => (
        <LabelGroup text={text}>
            <BooleanInput type='toggle' binding={new BindingTwoWay()} link={{ observer, path }} />
        </LabelGroup>
    );

    /**
     * @param {string} text - The label.
     * @param {string} path - The observer path.
     * @param {number} min - The minimum value.
     * @param {number} max - The maximum value.
     * @param {number} precision - The number of decimals.
     * @returns {ReactElement} A slider bound to the path.
     */
    const slider = (text, path, min, max, precision) => (
        <LabelGroup text={text}>
            <SliderInput
                binding={new BindingTwoWay()}
                link={{ observer, path }}
                min={min}
                max={max}
                precision={precision}
            />
        </LabelGroup>
    );

    return (
        <>
            <Panel headerText='절개'>
                {toggle('활성화', 'data.cut.enabled')}
                {slider('벌어진 각도', 'data.cut.opening', 0, 180, 0)}
                {slider('회전', 'data.cut.rotation', -180, 180, 0)}
                {slider('길이', 'data.cut.length', 0, 1, 2)}
                {toggle('단면 채우기', 'data.cut.caps')}
                {toggle('회전', 'data.spin')}
            </Panel>
            <Panel headerText='후처리 효과'>
                <LabelGroup text='안티앨리어싱'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.effects.aa' }}
                        type='string'
                        options={[
                            { v: 'msaa', t: 'MSAA' },
                            { v: 'smaa', t: 'SMAA' },
                            { v: 'taa', t: 'TAA' },
                            { v: 'none', t: '없음' }
                        ]}
                    />
                </LabelGroup>
                {toggle('블룸', 'data.effects.bloom')}
                {toggle('앰비언트 오클루전', 'data.effects.ssao')}
                {toggle('비네트', 'data.effects.vignette')}
            </Panel>
        </>
    );
}
