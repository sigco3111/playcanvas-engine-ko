import {
    BindingTwoWay,
    LabelGroup,
    SelectInput,
    BooleanInput,
    Button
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
            <LabelGroup text='자동 순환'>
                <BooleanInput
                    type='toggle'
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'autoCycle' }}
                />
            </LabelGroup>
            <LabelGroup text='효과'>
                <SelectInput
                    options={[
                        { v: 'hide', t: '동상 숨기기' },
                        { v: 'reveal', t: '동상 드러내기' },
                        { v: 'tint', t: '동상 색조 적용' },
                        { v: 'untint', t: '동상 색조 해제' },
                        { v: 'roomHide', t: '방 숨기기' },
                        { v: 'roomReveal', t: '방 드러내기' },
                        { v: 'roomTint', t: '방 색조 적용' },
                        { v: 'roomUntint', t: '방 색조 해제' }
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
            <LabelGroup text='활성화'>
                <BooleanInput
                    type='toggle'
                    binding={new BindingTwoWay()}
                    link={{ observer, path: 'enabled' }}
                />
            </LabelGroup>
        </>
    );
}
