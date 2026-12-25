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

const fittings = [
    { v: 'none', t: '없음' },
    { v: 'stretch', t: '늘리기' },
    { v: 'shrink', t: '줄이기' },
    { v: 'both', t: '둘 다' }
];

/**
 * @param {{ observer: Observer }} props - Control panel properties.
 * @returns {ReactElement} The controls.
 */
export function Controls({ observer }) {
    /**
     * @param {string} name - The setting.
     * @param {string} title - The label.
     * @returns {ReactElement} A toggle.
     */
    const toggle = (name, title) => (
        <LabelGroup text={title}>
            <BooleanInput
                type='toggle'
                binding={new BindingTwoWay()}
                link={{ observer, path: `settings.${name}` }}
            />
        </LabelGroup>
    );

    /**
     * @param {string} name - The setting.
     * @param {string} title - The label.
     * @param {{ v: string, t: string }[]} options - The choices.
     * @returns {ReactElement} A select input.
     */
    const select = (name, title, options) => (
        <LabelGroup text={title}>
            <SelectInput
                binding={new BindingTwoWay()}
                link={{ observer, path: `settings.${name}` }}
                options={options}
            />
        </LabelGroup>
    );

    return (
        <>
            <Panel headerText='요소 상태'>{toggle('animate', '애니메이션')}</Panel>
            <Panel headerText='01 / 스프라이트'>
                {select('sprite', '렌더링 모드', [
                    { v: 'simple', t: '기본' },
                    { v: 'sliced', t: '슬라이스' },
                    { v: 'tiled', t: '타일' }
                ])}
            </Panel>
            <Panel headerText='02 / 스크롤 뷰'>
                {select('scrollMode', '스크롤 모드', [
                    { v: 'clamp', t: '범위 제한' },
                    { v: 'bounce', t: '튕기기' },
                    { v: 'infinite', t: '무한' }
                ])}
                {select('scrollbars', '스크롤바', [
                    { v: 'always', t: '항상' },
                    { v: 'required', t: '필요할 때' }
                ])}
                {select('content', '콘텐츠', [
                    { v: 'large', t: '뷰보다 크게' },
                    { v: 'narrow', t: '뷰보다 좁게' },
                    { v: 'small', t: '뷰보다 작게' }
                ])}
            </Panel>
            <Panel headerText='03 / 레이아웃 그룹'>
                {select('widthFitting', '너비 맞춤', fittings)}
                {select('heightFitting', '높이 맞춤', fittings)}
                {toggle('wrap', '줄바꿈')}
            </Panel>
            <Panel headerText='05 / 마스크'>{toggle('masks', '마스크')}</Panel>
        </>
    );
}
