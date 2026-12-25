import {
    BindingTwoWay,
    BooleanInput,
    Label,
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

    return (
        <>
            <Panel headerText='프리셋'>
                <LabelGroup text='프리셋'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.preset' }}
                        type='string'
                        options={[
                            { v: 'windswept', t: '바람에 흩날림' },
                            { v: 'sandstorm', t: '모래 폭풍' },
                            { v: 'dissolve', t: '디졸브' },
                            { v: 'burning', t: '불타기' },
                            { v: 'debris', t: '파편(브러시)' },
                            { v: 'sand', t: '모래(브러시)' },
                            { v: 'shatter', t: '부서지기(클릭)' },
                            { v: 'bouncy', t: '튀기(브러시)' },
                            { v: 'zeroGravity', t: '무중력(브러시)' },
                            { v: 'sparks', t: '불꽃(브러시)' },
                            { v: 'embers', t: '불씨(브러시)' },
                            { v: 'lava', t: '용암(브러시)' }
                        ]}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='브러시' collapsible collapsed>
                <LabelGroup text='모드'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.mode' }}
                        type='string'
                        options={[
                            { v: 'stream', t: '연속(누르기)' },
                            { v: 'burst', t: '한꺼번에 방출(클릭)' },
                            { v: 'wander', t: '배회(자동)' },
                            { v: 'screen', t: '전체 화면(자동)' }
                        ]}
                    />
                </LabelGroup>
                {slider('초당 방출(천 개)', 'data.rate', 10, 2000, 0)}
                {slider('한 번에 방출(천 개)', 'data.burst', 10, 500, 0)}
                {slider('크기(px)', 'data.brush', 4, 300, 0)}
                {slider('속도', 'data.speed', 0, 15, 1)}
                {slider('퍼짐', 'data.spread', 0, 4, 2)}
                {slider('파티클 크기', 'data.size', 0.3, 4, 2)}
                {slider('수명(초)', 'data.life', 0.5, 30, 1)}
            </Panel>
            <Panel headerText='물리' collapsible collapsed>
                {slider('중력', 'data.gravity', -5, 20, 1)}
                {slider('반발력', 'data.bounce', 0, 1, 2)}
                {slider('마찰', 'data.friction', 0, 1, 2)}
                {slider('항력', 'data.drag', 0, 3, 2)}
                {slider('바람', 'data.wind', 0, 12, 1)}
                {slider('난류', 'data.turbulence', 0, 10, 1)}
                {slider('중력 우물', 'data.well', 0, 100, 0)}
                <LabelGroup text='카메라 충돌'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'data.collide' }}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='외관' collapsible collapsed>
                {slider('발광 효과', 'data.glow', 0, 3, 2)}
                {slider('불꽃 색상', 'data.fire', 0, 1, 2)}
                {slider('온도', 'data.temperature', 0, 1, 2)}
                {slider('냉각', 'data.cooling', 0, 3, 2)}
                {slider('움직임 잔상', 'data.streak', 0, 0.05, 3)}
                {slider('블룸', 'data.bloom', 0, 0.2, 3)}
            </Panel>
            <Panel headerText='통계' collapsible collapsed>
                <LabelGroup text='파티클'>
                    <Label
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'stats.particles' }}
                        value={observer.get('stats.particles')}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
