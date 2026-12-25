import {
    BindingTwoWay,
    LabelGroup,
    SelectInput,
    SliderInput,
    Button,
    Panel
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
            <Panel headerText='렌더러'>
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
            </Panel>
            <Panel headerText='에디터 설정'>
                <Button text='선택' onClick={() => observer.emit('select')} />
                <LabelGroup text='상자 크기'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'boxSize' }}
                        min={0.1}
                        max={5.0}
                        precision={2}
                    />
                </LabelGroup>
                <Button text='선택 항목 삭제' onClick={() => observer.emit('deleteSelected')} />
                <Button text='선택 항목 복제' onClick={() => observer.emit('cloneSelected')} />
            </Panel>
        </>
    );
}
