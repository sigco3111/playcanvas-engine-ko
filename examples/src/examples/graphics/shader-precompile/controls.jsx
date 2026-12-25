import {
    BindingTwoWay,
    BooleanInput,
    Button,
    Label,
    LabelGroup,
    Panel
} from '@playcanvas/pcui/react';
import { useEffect, useState } from 'react';

/**
 * @import { Observer } from '@playcanvas/observer'
 * @import { ReactElement } from 'react'
 */

/**
 * @param {{ observer: Observer }} props - The control panel props.
 * @returns {ReactElement} The control panel.
 */
export function Controls({ observer }) {
    // shown once a setting which only applies to the loading on a reload changed
    const [reloadHint, setReloadHint] = useState(observer.get('reloadHint') ?? '');
    useEffect(() => {
        const event = observer.on('reloadHint:set', () =>
            setReloadHint(observer.get('reloadHint') ?? '')
        );
        return () => event?.unbind();
    }, [observer]);

    /**
     * @param {string} path - The observer path of the value.
     * @returns {ReactElement} A label showing the value.
     */
    const value = (path) => (
        <Label binding={new BindingTwoWay()} link={{ observer, path }} value={observer.get(path)} />
    );

    return (
        <>
            <Panel headerText='설정'>
                <LabelGroup text='사전 컴파일'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.precompile' }}
                    />
                </LabelGroup>
                <LabelGroup text='절두체 컬링'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.frustumCulling' }}
                    />
                </LabelGroup>
                <div
                    style={{
                        display: reloadHint ? 'block' : 'none',
                        color: '#f60',
                        padding: '2px 6px 6px'
                    }}
                >
                    {reloadHint}
                </div>
                <LabelGroup text='회전'>
                    <BooleanInput
                        type='toggle'
                        binding={new BindingTwoWay()}
                        link={{ observer, path: 'settings.rotate' }}
                    />
                </LabelGroup>
                <Button text='머티리얼 추가' onClick={() => observer.emit('add')} />
            </Panel>
            <Panel headerText='통계'>
                <LabelGroup text='셰이더'>{value('stats.shaders')}</LabelGroup>
                <LabelGroup text='파이프라인'>{value('stats.pipelines')}</LabelGroup>
                <LabelGroup text='사전 컴파일'>{value('stats.time')}</LabelGroup>
                <LabelGroup text='컴파일 중단 시간'>{value('stats.stalls')}</LabelGroup>
            </Panel>
        </>
    );
}
