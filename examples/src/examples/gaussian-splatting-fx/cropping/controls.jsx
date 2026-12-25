import {
    BindingTwoWay,
    LabelGroup,
    BooleanInput,
    Button,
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
    return (
        <>
            <LabelGroup text='렌더러'>
                <SelectInput
                    type='number'
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'renderer' }}
                    value={observer.get('renderer') ?? 0}
                    options={[
                        { v: 0, t: '자동' },
                        { v: 1, t: '래스터 (CPU 정렬)' },
                        { v: 2, t: '래스터 (GPU 정렬)' }
                    ]}
                />
            </LabelGroup>
            <LabelGroup text='정밀'>
                <BooleanInput
                    type='toggle'
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'precise' }}
                />
            </LabelGroup>
            <LabelGroup text='가장자리 배율'>
                <SliderInput
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'edgeScale' }}
                    min={0.1}
                    max={1.0}
                    precision={2}
                />
            </LabelGroup>
            <Button
                text='일시 정지 / 재생'
                onClick={() => {
                    observer.emit('togglePause');
                }}
            />
        </>
    );
}
