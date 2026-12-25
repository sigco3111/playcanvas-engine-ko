import upstream from './typedoc.scripts.config.mjs';

const options = { ...upstream };
delete options.hostedBaseUrl;

export default {
    ...options,
    lang: 'ko',
    name: 'PlayCanvas 스크립트 API 레퍼런스',
    out: 'docs-scripts-ko',
    sidebarLinks: {},
    navigationLinks: {
        '공식 개발자 사이트': 'https://developer.playcanvas.com/',
        '공식 블로그': 'https://blog.playcanvas.com/',
        '커뮤니티 포럼': 'https://forum.playcanvas.com/',
        '원작 GitHub': 'https://github.com/playcanvas/engine'
    },
    searchGroupBoosts: { '클래스': 2 },
    customCss: 'utils/typedoc/ko.css',
    plugin: [...options.plugin, './utils/typedoc/ko-plugin.mjs']
};
