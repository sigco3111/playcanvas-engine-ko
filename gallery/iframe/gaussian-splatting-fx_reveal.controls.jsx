import { BindingTwoWay, LabelGroup, SelectInput, Button } from '@playcanvas/pcui/react';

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
            <LabelGroup text='효과'>
                <SelectInput
                    options={[
                        { v: 'radial', t: '방사형' },
                        { v: 'rain', t: '비' },
                        { v: 'grid', t: '격자 분출' }
                    ]}
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'effect' }}
                />
            </LabelGroup>
            <Button
                text='재시작'
                onClick={() => {
                    observer.emit('restart');
                }}
            />
            <Button
                text='이전'
                onClick={() => {
                    observer.emit('prev');
                }}
            />
            <Button
                text='다음'
                onClick={() => {
                    observer.emit('next');
                }}
            />
        </>
    );
}
