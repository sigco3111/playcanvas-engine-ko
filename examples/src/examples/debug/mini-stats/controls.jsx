import { BindingTwoWay, BooleanInput, LabelGroup, Panel } from '@playcanvas/pcui/react';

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
            <Panel headerText='설정'>
                {[
                    ['enabled', 'MiniStats 켜기'],
                    ['resourcesEnabled', '리소스 표시']
                ].map(([property, label]) => (
                    <LabelGroup key={property} text={label}>
                        <BooleanInput
                            type='toggle'
                            binding={new BindingTwoWay()}
                            link={{ observer, path: `settings.${property}` }}
                            value={observer.get(`settings.${property}`)}
                        />
                    </LabelGroup>
                ))}
            </Panel>
            <Panel headerText='접힌 섹션'>
                {[
                    ['engineCollapsed', '엔진'],
                    ['userCollapsed', '사용자'],
                    ['cpuCollapsed', 'CPU'],
                    ['gpuCollapsed', 'GPU'],
                    ['vramCollapsed', 'VRAM'],
                    ['resourcesCollapsed', '리소스']
                ].map(([property, label]) => (
                    <LabelGroup key={property} text={label}>
                        <BooleanInput
                            type='toggle'
                            binding={new BindingTwoWay()}
                            link={{ observer, path: `settings.${property}` }}
                            value={observer.get(`settings.${property}`)}
                        />
                    </LabelGroup>
                ))}
            </Panel>
        </>
    );
}
