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
 * @param {{ observer: Observer }} props - The control panel props.
 * @returns {ReactElement} The control panel.
 */
export function Controls({ observer }) {
    const link = (path) => ({ observer, path: `data.${path}` });
    const binding = () => new BindingTwoWay();

    return (
        <Panel headerText='렌더링'>
            <LabelGroup text='새로 고침'>
                <SliderInput
                    binding={binding()}
                    link={link('reloadTime')}
                    min={0.1}
                    max={3}
                    precision={2}
                />
            </LabelGroup>
            <LabelGroup text='그림자'>
                <BooleanInput type='toggle' binding={binding()} link={link('shadows')} />
            </LabelGroup>
            <LabelGroup text='볼류메트릭 안개'>
                <BooleanInput type='toggle' binding={binding()} link={link('volumetricFog')} />
            </LabelGroup>
            <LabelGroup text='안개 샘플'>
                <SliderInput
                    binding={binding()}
                    link={link('fogSteps')}
                    min={4}
                    max={128}
                    precision={0}
                />
            </LabelGroup>
            <LabelGroup text='바위 광원'>
                <BooleanInput type='toggle' binding={binding()} link={link('boulderLights')} />
            </LabelGroup>
        </Panel>
    );
}
