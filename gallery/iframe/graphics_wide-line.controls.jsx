import {
    BindingTwoWay,
    BooleanInput,
    ColorPicker,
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
    const link = (path) => ({ observer, path: `settings.${path}` });
    const binding = () => new BindingTwoWay();
    const slider = (path, min, max, precision = 1) => (
        <SliderInput
            binding={binding()}
            link={link(path)}
            min={min}
            max={max}
            precision={precision}
        />
    );
    const toggle = (path) => <BooleanInput type='toggle' binding={binding()} link={link(path)} />;

    return (
        <>
            <Panel headerText='지오메트리'>
                <LabelGroup text='점'>{slider('points', 8, 256, 0)}</LabelGroup>
                <LabelGroup text='진폭'>{slider('amplitude', 0, 5, 2)}</LabelGroup>
                <LabelGroup text='주파수'>{slider('frequency', 0.25, 4, 2)}</LabelGroup>
                <LabelGroup text='시작 너비'>{slider('startWidth', 0, 40, 1)}</LabelGroup>
                <LabelGroup text='끝 너비'>{slider('endWidth', 0, 40, 1)}</LabelGroup>
                <LabelGroup text='시작 색상'>
                    <ColorPicker binding={binding()} link={link('startColor')} channels={3} />
                </LabelGroup>
                <LabelGroup text='끝 색상'>
                    <ColorPicker binding={binding()} link={link('endColor')} channels={3} />
                </LabelGroup>
                <LabelGroup text='닫힌 선'>{toggle('closed')}</LabelGroup>
            </Panel>
            <Panel headerText='스타일'>
                <LabelGroup text='끝 모양'>
                    <SelectInput
                        binding={binding()}
                        link={link('cap')}
                        type='string'
                        options={[
                            { v: 'Butt', t: '평평함' },
                            { v: 'Square', t: '사각형' },
                            { v: 'Round', t: '둥글게' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='연결 모양'>
                    <SelectInput
                        binding={binding()}
                        link={link('join')}
                        type='string'
                        options={[
                            { v: 'Miter', t: '각지게' },
                            { v: 'Bevel', t: '모서리 깎기' },
                            { v: 'Round', t: '둥글게' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='점선의 선 길이'>{slider('dashLength', 0, 4, 2)}</LabelGroup>
                <LabelGroup text='점선 간격'>{slider('gapLength', 0, 4, 2)}</LabelGroup>
                <LabelGroup text='점선 오프셋'>{slider('dashOffset', -8, 8, 2)}</LabelGroup>
            </Panel>
        </>
    );
}
