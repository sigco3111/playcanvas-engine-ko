import { BindingTwoWay, Button, LabelGroup, SelectInput } from '@playcanvas/pcui/react';

/**
 * @import { Observer } from '@playcanvas/observer'
 * @import { ReactElement } from 'react'
 */

/**
 * @param {{ observer: Observer }} props - The control panel props.
 * @returns {ReactElement} The control panel.
 */
export function Controls({ observer }) {
    if (observer.get('shader') === undefined) {
        observer.set('shader', false);
    }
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
            <Button
                text='사용자 정의 셰이더'
                onClick={() => {
                    observer.set('shader', !observer.get('shader'));
                }}
            />
        </>
    );
}
