import {
    BindingTwoWay,
    BooleanInput,
    Button,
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
 * The controls of one light type: its settings, which apply to every light of the type, and the
 * buttons adding and removing lights of it.
 *
 * @param {object} props - The props.
 * @param {Observer} props.observer - The observer.
 * @param {string} props.type - The light type: 'omni', 'spot' or 'directional'.
 * @param {boolean} [props.cookie] - Whether the type has a cookie intensity setting.
 * @returns {ReactElement} The controls.
 */
function LightControls({ observer, type, cookie = false }) {
    return (
        <>
            <LabelGroup text='활성화'>
                <BooleanInput
                    type='toggle'
                    binding={new BindingTwoWay()}
                    link={{ observer, path: `lights.${type}.enabled` }}
                />
            </LabelGroup>
            <LabelGroup text='강도'>
                <SliderInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: `lights.${type}.intensity` }}
                />
            </LabelGroup>
            <LabelGroup text='그림자 강도'>
                <SliderInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: `lights.${type}.shadowIntensity` }}
                />
            </LabelGroup>
            {cookie && (
                <LabelGroup text='쿠키'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: `lights.${type}.cookieIntensity` }}
                    />
                </LabelGroup>
            )}
            <Button text='광원 추가' onClick={() => observer.emit('add', type)} />
            <Button text='광원 제거' onClick={() => observer.emit('remove', type)} />
            <LabelGroup text='광원 수'>
                <Label
                    binding={new BindingTwoWay()}
                    link={{ observer, path: `lights.${type}.count` }}
                    value={observer.get(`lights.${type}.count`)}
                />
            </LabelGroup>
        </>
    );
}

/**
 * @param {{ observer: Observer }} props - The control panel props.
 * @returns {ReactElement} The control panel.
 */
export function Controls({ observer }) {
    return (
        <>
            <Panel headerText='전방향 광원 [KEY_1]'>
                <LightControls observer={observer} type='omni' cookie />
            </Panel>
            <Panel headerText='스포트라이트 [KEY_2]'>
                <LightControls observer={observer} type='spot' cookie />
            </Panel>
            <Panel headerText='방향성 광원 [KEY_3]'>
                <LightControls observer={observer} type='directional' />
            </Panel>
            <Panel headerText='머티리얼'>
                <LabelGroup text='평면 셰이딩'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'material.flatShading' }}
                    />
                </LabelGroup>
            </Panel>
            <Panel headerText='디버그'>
                <LabelGroup text='광원 모양'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'debug.lightShapes' }}
                    />
                </LabelGroup>
            </Panel>
        </>
    );
}
