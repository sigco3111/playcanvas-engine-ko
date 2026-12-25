import {
    BindingTwoWay,
    Container,
    Button,
    LabelGroup,
    Panel,
    SliderInput,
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
    return (
        <>
            <Panel headerText='모래 시뮬레이션'>
                <LabelGroup text='브러시'>
                    <SelectInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'options.brush' }}
                        type='number'
                        value={1}
                        options={[
                            { v: 1, t: '모래' },
                            { v: 2, t: '주황 모래' },
                            { v: 3, t: '회색 모래' },
                            { v: 4, t: '돌' }
                        ]}
                    />
                </LabelGroup>
                <LabelGroup text='브러시 크기'>
                    <SliderInput
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'options.brushSize' }}
                        value={8}
                        min={1}
                        max={16}
                        precision={0}
                    />
                </LabelGroup>
                <Container flex flexGrow={1}>
                    <Button text='초기화' onClick={() => observer.emit('reset')} />
                </Container>
            </Panel>
        </>
    );
}
