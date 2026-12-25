import { readFileSync } from 'node:fs';

const upstream = JSON.parse(readFileSync(new URL('./typedoc.json', import.meta.url), 'utf8'));
// A preview must not name the upstream English site as its canonical URL.
delete upstream.hostedBaseUrl;

export default {
    ...upstream,
    "lang": "ko",
    "name": "PlayCanvas 엔진 API 레퍼런스",
    "navigationLinks": {
        "공식 개발자 사이트": "https://developer.playcanvas.com/",
        "공식 블로그": "https://blog.playcanvas.com/",
        "커뮤니티 포럼": "https://forum.playcanvas.com/",
        "원작 GitHub": "https://github.com/playcanvas/engine"
    },
    "sidebarLinks": {},
    "out": "docs-ko",
    "customCss": "utils/typedoc/ko.css",
    "searchGroupBoosts": {"클래스": 2},
    "plugin": [
        "./utils/typedoc/typedoc-plugin.mjs",
        "typedoc-plugin-mdn-links",
        "typedoc-plugin-missing-exports",
        "./utils/typedoc/ko-plugin.mjs"
    ]
};
