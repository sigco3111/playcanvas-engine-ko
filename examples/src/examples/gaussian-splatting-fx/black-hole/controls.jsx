import {
    BindingTwoWay,
    BooleanInput,
    Button,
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
    /**
     * @param {string} text - The label.
     * @param {string} path - The path of the value in the data.
     * @param {number} min - The minimum.
     * @param {number} max - The maximum.
     * @param {number} precision - The number of decimals.
     * @returns {ReactElement} The slider.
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

    /**
     * @param {string} text - The label.
     * @param {string} path - The path of the value in the data.
     * @returns {ReactElement} The toggle.
     */
    const toggle = (text, path) => (
        <LabelGroup text={text}>
            <BooleanInput type='toggle' binding={new BindingTwoWay()} link={{ observer, path }} />
        </LabelGroup>
    );

    return (
        <>
            <Panel headerText='시뮬레이션'>
                {toggle('재생', 'data.play')}
                {slider('속도', 'data.speed', 0, 60, 1)}
                {slider('유입', 'data.inflow', 0.002, 0.1, 3)}
                {toggle('중력 렌즈 효과', 'data.lensing')}
                {slider('광자 고리', 'data.ring', 0, 3, 2)}
                {slider('도플러 효과', 'data.doppler', 0, 1, 2)}
            </Panel>
            <Panel headerText='보기'>
                <Button text='측면' onClick={() => observer.emit('view:side')} />
                <Button text='모서리 방향' onClick={() => observer.emit('view:edge')} />
                <Button text='위쪽' onClick={() => observer.emit('view:top')} />
            </Panel>
            <Panel headerText='외관' collapsible collapsed>
                {slider('온도(K)', 'data.temperature', 3000, 30000, 0)}
                {slider('밝기', 'data.brightness', 0.1, 5, 2)}
                {slider('원반 불투명도', 'data.diskOpacity', 0.05, 1, 2)}
                {slider('밝기 감쇠', 'data.falloff', 0, 4, 2)}
                {slider('배경', 'data.background', 0, 3, 2)}
                {slider('노출', 'data.exposure', 0.1, 5, 2)}
                {slider('블룸', 'data.bloom', 0, 0.2, 3)}
            </Panel>
        </>
    );
}
