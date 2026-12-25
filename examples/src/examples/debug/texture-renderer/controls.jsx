import {
    BindingTwoWay,
    BooleanInput,
    LabelGroup,
    Panel,
    SelectInput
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
    const toggle = (/** @type {string} */ path, /** @type {string} */ text) => (
        <LabelGroup text={text}>
            <BooleanInput
                type='toggle'
                binding={new BindingTwoWay()}
                link={{ observer, path: `settings.${path}` }}
                value={observer.get(`settings.${path}`)}
            />
        </LabelGroup>
    );
    return (
        <Panel headerText='텍스처 미리보기'>
            {toggle('previews', '미리 보기 표시')}
            {toggle('animate', '씬 애니메이션')}
            {toggle('swap', '색상 텍스처 교체')}
            <LabelGroup text='채널'>
                <SelectInput
                    type='string'
                    options={[
                        { v: 'rgb', t: 'RGB(색상)' },
                        { v: 'rrr', t: '빨강' },
                        { v: 'ggg', t: '초록' },
                        { v: 'bbb', t: '파랑' },
                        { v: 'aaa', t: '알파' },
                        { v: 'bgr', t: 'BGR' },
                        { v: 'rga', t: '빨강 / 초록 / 알파' }
                    ]}
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'settings.channels' }}
                    value={observer.get('settings.channels')}
                />
            </LabelGroup>
        </Panel>
    );
}
