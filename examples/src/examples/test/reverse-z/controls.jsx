import {
    BindingObserversToElement,
    BindingTwoWay,
    BooleanInput,
    Label,
    LabelGroup,
    Panel,
    SelectInput
} from '@playcanvas/pcui/react';

import { PIXELFORMAT_DEPTH, PIXELFORMAT_DEPTH16, PIXELFORMAT_DEPTHSTENCIL } from 'playcanvas';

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
        <Panel headerText='깊이'>
            <LabelGroup text='형식'>
                <SelectInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'data.depthFormat' }}
                    type='number'
                    options={[
                        { v: PIXELFORMAT_DEPTH, t: '32비트 부동소수점' },
                        { v: PIXELFORMAT_DEPTHSTENCIL, t: '24비트 + 스텐실' },
                        { v: PIXELFORMAT_DEPTH16, t: '16비트' }
                    ]}
                />
            </LabelGroup>
            <LabelGroup text='근거리 클리핑'>
                <SelectInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'data.nearClip' }}
                    options={[
                        { v: 0.01, t: '0.01' },
                        { v: 0.1, t: '0.1' },
                        { v: 1, t: '1' }
                    ]}
                />
            </LabelGroup>
            <LabelGroup text='애니메이션 재생'>
                <BooleanInput
                    type='toggle'
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'data.animate' }}
                />
            </LabelGroup>
            <LabelGroup text='렌더링'>
                {/* read-only readout, written by the example itself */}
                <Label
                    binding={new BindingObserversToElement()}
                    link={{ observer, path: 'data.status' }}
                />
            </LabelGroup>
        </Panel>
    );
}
