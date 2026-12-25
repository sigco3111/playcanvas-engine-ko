# 플레이캔버스 엔진 한국어판

PlayCanvas 엔진의 **비공식 한국어 포크**입니다. 웹 브라우저에서 2D·3D 게임, 앱, 시각화를 만들 수 있는 JavaScript 엔진입니다. API 이름, 예제 경로, 원작자 표기를 유지합니다.

[영어 원문](README.en.md) · [원작의 한국어 리드미](README-kr.md) · [일본어](README-ja.md) · [중국어](README-zh.md) · [원작 저장소](https://github.com/playcanvas/engine)

> 한국어화를 마쳤습니다. 예제 브라우저의 메뉴·분류·제목과, 빌드에 포함된 예제 275개 가운데 설명이 있는 166개의 설명, 엔진 API 레퍼런스 본문, 재사용 스크립트 API 레퍼런스를 한국어로 옮겼습니다. API 이름과 코드 예제의 실행 코드, 원작자 표기는 원문 그대로 둡니다. 콘솔 경고·오류 같은 개발자 진단 문구와 테스트 화면 문구도 원문 그대로입니다.
>
> 공개 빌드에는 예제 275개가 들어갑니다. 재배포 조건을 확인 중인 에셋을 쓰는 예제 47개는 빌드에서 빼고, 갤러리의 해당 경로에는 한국어 안내 페이지만 표시합니다. 이 제외는 GitHub Pages용 빌드에 적용되며, 포크에 이미 포함된 원작의 소스와 이력을 바꾸지는 않습니다. 공식 사용자 매뉴얼과 공식 PlayCanvas 에디터는 별도 프로젝트입니다.

## 실행 화면

아래는 PC에서 빌드한 한국어판을 로컬에서 실행한 화면입니다. GitHub Pages 배포 화면이 아닙니다.

| 예제 브라우저: 회전하는 큐브(WebGL 2) | API 레퍼런스: `Vec3` |
| --- | --- |
| ![회전하는 큐브와 한국어 예제 목록](ko/screenshots/hello-world-pc.png) | ![클래스 식별자를 보존한 Vec3 한국어 API 화면](ko/screenshots/vec3-docs-pc.png) |

| 재사용 스크립트 API | 버튼 예제의 한글 캔버스 UI |
| --- | --- |
| ![한국어 스크립트 API 레퍼런스 화면](ko/screenshots/scripts-docs-pc.png) | ![한글 버튼 메뉴와 이어하기 상태 표시](ko/screenshots/buttons-pc.png) |

## 구현된 시스템 상세

- **앱 수명 주기:** `createGraphicsDevice`로 캔버스의 그래픽 장치를 만든 다음 `AppOptions`로 사용할 컴포넌트 시스템과 리소스 핸들러를 정합니다. `AppBase.init`에 설정을 전달하고 `start`로 업데이트·렌더링 루프를 시작합니다. 엔진의 그래픽 장치는 선호 장치를 먼저 확인하고 `WebGL2`를 대체 후보로 추가합니다.
- **장면 그래프:** `Entity`가 위치·회전·크기를 가진 노드이고, `RenderComponent`, `LightComponent`, `CameraComponent` 같은 컴포넌트가 렌더링 기능을 더합니다. `AppBase.root` 아래의 자식은 부모의 변환을 이어받습니다.
- **에셋:** `AssetRegistry`는 리소스를 등록하고 필요할 때 불러옵니다. 에셋의 타입에 맞는 핸들러가 로딩을 맡습니다. 가우시안 스플래팅 예제에는 단일 스플랫, SH(구면 조화 함수), LOD 스트리밍, 주석, 셰이더 효과가 포함되어 있습니다.
- **렌더링:** WebGL2와 WebGPU 백엔드를 제공하며, WebGPU 전용 컴퓨트 예제는 기기의 지원 여부를 확인해야 합니다. `CameraFrame` 계열 예제에서 안티앨리어싱, 피사계 심도, 블룸, 안개 등을 따로 조절할 수 있습니다.
- **런타임 입력과 UI:** 마우스, 키보드, 터치, 게임패드 입력과 화면·월드 공간 UI를 지원합니다. PlayCanvas 앱을 쓰는 예제와, 예제 위에 조작 패널을 만드는 PCUI 컴포넌트는 별개입니다.

## 기술 상세 및 로컬 실행

| 경로 | 역할 |
| --- | --- |
| `src/` | 엔진 소스. `core`, `platform`, `scene`, `framework`, `extras` 등으로 나뉩니다. |
| `scripts/esm/` | 엔진 본체와 별도로 가져오는 [재사용 스크립트](scripts/esm/README.md). |
| `examples/src/app/` | React, PCUI, Monaco로 만든 예제 브라우저. 검색에는 원래 예제 ID와 한국어 표시 제목을 모두 쓸 수 있습니다. |
| `examples/src/examples/` | 예제별 ES 모듈, 선택적 JSX 조작 패널과 미리보기 이미지. |
| `examples/iframe/` | 독립 iframe에서 예제를 불러오고 다시 실행하는 코드. |
| `typedoc.ko.config.mjs` | 영어 원본 소스에서 한국어 API 레퍼런스 페이지를 생성하는 설정. 한국어 번역을 반영합니다. |
| `test/` | Mocha, Chai, jsdom 기반 [단위 테스트](test/README.md). |

아래 명령은 이 포크의 소스를 복제한 뒤 로컬에서 실행합니다. 별도 한국어 npm 패키지를 배포하지 않습니다.

```sh
npm ci
npm --prefix examples ci
npm --prefix examples run dev
```

터미널에 표시된 주소를 엽니다. 환경에 따라 Vite가 요구하는 Node.js 버전이 엔진 패키지의 최소 버전보다 높습니다. 이 포크의 예제 빌드는 Node.js 22에서 확인했습니다. 자세한 내용은 [예제 개발 및 빌드 안내](examples/README.md)를 참고하세요.

**예제 정적 빌드**는 `npm --prefix examples run build`로 실행합니다. 결과는 `examples/dist/`에 들어갑니다. 하위 경로에 배포하는 경우 `EXAMPLES_PUBLIC_URL`에 실제 배포 기본 주소를 넣으면 공유 미리보기에도 그 주소가 사용됩니다.

**API 문서 빌드**는 아래와 같습니다. 설명은 한국어 번역으로 생성됩니다. 엔진 문서는 `docs-ko/`, 재사용 스크립트 문서는 `docs-scripts-ko/`에 생성됩니다. 클래스명과 함수명, 코드 예제의 실행 코드는 바꾸지 않습니다.

```sh
npx typedoc --options typedoc.ko.config.mjs
npm run build:types
npx typedoc --options typedoc.scripts.ko.config.mjs
```

검증: 이 작업본에서 예제 브라우저 정적 빌드와 앱 타입 검사, PC Chromium의 WebGL 2 큐브·한국어 검색, API 레퍼런스의 `Vec3` 문서 표시를 확인했습니다. 배포 후보의 공유 주소는 저장소 하위 경로를 재현한 로컬 환경에서 확인했습니다. GitHub Pages 실서버에서는 배포 후 확인합니다. 엔진 단위 테스트는 5,596건 통과, 78건 보류였습니다. 전체 데모의 동작, 실제 모바일·XR 기기와 GPU별 WebGPU 테스트를 확인했다는 뜻은 아닙니다.

## 원작 PlayCanvas 소개


[![NPM Version](https://img.shields.io/npm/v/playcanvas)](https://www.npmjs.com/package/playcanvas)
[![NPM Downloads](https://img.shields.io/npm/dw/playcanvas)](https://npmtrends.com/playcanvas)
[![License](https://img.shields.io/npm/l/playcanvas)](https://github.com/playcanvas/engine/blob/main/LICENSE)
[![Discord](https://img.shields.io/badge/Discord-5865F2?style=flat&logo=discord&logoColor=white&color=black)](https://discord.gg/RSaMRzg)
[![Reddit](https://img.shields.io/badge/Reddit-FF4500?style=flat&logo=reddit&logoColor=white&color=black)](https://www.reddit.com/r/PlayCanvas)
[![X](https://img.shields.io/badge/X-000000?style=flat&logo=x&logoColor=white&color=black)](https://x.com/intent/follow?screen_name=playcanvas)

[사용자 매뉴얼](https://developer.playcanvas.com/user-manual/engine/) · [API 레퍼런스](https://api.playcanvas.com/engine/) · [예제](https://playcanvas.com/examples/) · [블로그](https://blog.playcanvas.com) · [포럼](https://forum.playcanvas.com)

PlayCanvas는 WebGPU와 WebGL2 기반의 오픈소스 웹 그래픽 엔진입니다. 지원 브라우저와 기기에서 실행되는 인터랙티브 2D·3D 앱, 게임 및 시각화를 만들 수 있습니다.

## 설치

```sh
npm install playcanvas
```

또는 [`create-playcanvas`](https://github.com/playcanvas/create-playcanvas)로 몇 초 만에 프로젝트를 생성할 수 있습니다:

```sh
npm create playcanvas@latest
```

모든 버전의 릴리스 노트는 [Releases](https://github.com/playcanvas/engine/releases) 페이지에서 확인할 수 있습니다.

## 사용방법

여기에 아주 간단한 Hello World의 예가 있습니다 - 회전하는 큐브!

```js
import * as pc from 'playcanvas';

const canvas = document.createElement('canvas');
document.body.appendChild(canvas);

// create a graphics device, preferring WebGPU and falling back to WebGL2
const device = await pc.createGraphicsDevice(canvas, {
  deviceTypes: [pc.DEVICETYPE_WEBGPU]
});

// create an app with only the component systems it uses
const options = new pc.AppOptions();
options.graphicsDevice = device;
options.componentSystems = [
  pc.RenderComponentSystem,
  pc.CameraComponentSystem,
  pc.LightComponentSystem
];
const app = new pc.AppBase(canvas);
app.init(options);

// fill the window and keep the canvas sized to it
app.setCanvasFillMode(pc.FILLMODE_FILL_WINDOW);
app.setCanvasResolution(pc.RESOLUTION_AUTO);
window.addEventListener('resize', () => app.resizeCanvas());

// create a box, a camera and a light
const box = new pc.Entity('cube');
box.addComponent('render', { type: 'box' });
app.root.addChild(box);

const camera = new pc.Entity('camera');
camera.addComponent('camera', { clearColor: new pc.Color(0.1, 0.2, 0.3) });
camera.setPosition(0, 0, 3);
app.root.addChild(camera);

const light = new pc.Entity('light');
light.addComponent('light');
light.setEulerAngles(45, 0, 0);
app.root.addChild(light);

// spin the box and start the app
app.on('update', dt => box.rotate(10 * dt, 20 * dt, 30 * dt));
app.start();
```

이 코드를 직접 시도하려면 [CodePen](https://codepen.io/playcanvas/pen/NPbxMj)를 클릭하세요.

패키지에는 TypeScript 타입 선언이 포함되어 있으며, 임포트 맵과 CDN 빌드를 사용하면 빌드 단계 없이도 실행할 수 있습니다. 두 가지 설정 방법은 [엔진 단독으로 사용하기](https://developer.playcanvas.com/user-manual/engine/standalone/)에서 설명하며, 앱이 등록할 수 있는 컴포넌트 시스템과 리소스 핸들러는 [번들 크기와 트리 셰이킹](https://developer.playcanvas.com/user-manual/engine/bundle-size/)에 정리되어 있습니다.

## 특징

* 🧊 **그래픽** - WebGL2와 WebGPU로 구축된 고도의 2D+3D 그래픽 엔진. 물리 기반 머티리얼, 클러스터드 라이팅, 소프트 섀도, WebGPU 컴퓨트 셰이더 지원
* 💠 **가우시안 스플래팅** - [3D 가우시안 스플랫](https://developer.playcanvas.com/user-manual/gaussian-splatting/) 로딩, 스트리밍 및 렌더링 기본 지원
* 🎨 **포스트 프로세싱** - 블룸, SSAO, TAA, 피사계 심도, 컬러 그레이딩을 갖춘 HDR 이펙트 파이프라인
* ✨ **파티클** - GPU 가속 파티클 시스템
* 🔘 **사용자 인터페이스** - 2D 및 3D UI를 위한 텍스트, 이미지, 버튼, 레이아웃, 스크롤 뷰
* 🥽 **XR** - [WebXR](https://developer.playcanvas.com/user-manual/xr/)을 통한 몰입형 AR 및 VR 경험 기본 지원
* ⚛️ **물리** - 3D 리지드 바디 물리 엔진 [ammo.js](https://github.com/kripken/ammo.js)
* 🏃 **애니메이션** - 캐릭터나 장면에 대한 강력한 스테이트 기반 애니메이션
* 🎮 **입력** - 마우스, 키보드, 터치, 게임패드 API
* 🔊 **사운드** - Web Audio API를 이용한 3D 위치정보 사운드
* 📦 **에셋** - [glTF 2.0](https://www.khronos.org/gltf/), [Draco](https://google.github.io/draco/), [Meshopt](https://meshoptimizer.org/), [Basis](https://github.com/BinomialLLC/basis_universal) 압축 기술을 이용한 비동기형 스트리밍 시스템
* 📜 **스크립트** - TypeScript와 JavaScript 지원

## AI를 활용한 개발

코딩 에이전트는 [엔진 가이드 인덱스](https://developer.playcanvas.com/user-manual/engine/llms.txt)와 [엔진 API 인덱스](https://api.playcanvas.com/engine/llms.txt)에서 시작하세요. 두 인덱스 모두 각 페이지의 Markdown 버전으로 연결됩니다. 프로젝트에서 에이전트를 설정하는 방법은 [Developing with AI](https://developer.playcanvas.com/user-manual/engine/developing-with-ai/)에서 설명합니다. 또한 [PlayCanvas Skills](https://github.com/playcanvas/skills)는 호환되는 에이전트에 작업별 워크플로를 추가합니다.

## 에코시스템

원하는 방식으로 PlayCanvas를 사용하여 개발하세요:

| 패키지 | 설명 |
| ------ | ---- |
| [`playcanvas`](https://www.npmjs.com/package/playcanvas) | 코어 엔진 (현재 페이지) |
| [`@playcanvas/react`](https://www.npmjs.com/package/@playcanvas/react) | PlayCanvas용 React 렌더러 |
| [`@playcanvas/web-components`](https://www.npmjs.com/package/@playcanvas/web-components) | 커스텀 엘리먼트를 통한 선언적 3D |
| [`create-playcanvas`](https://www.npmjs.com/package/create-playcanvas) | 프로젝트 스캐폴딩 CLI |
| [PlayCanvas 에디터](https://github.com/playcanvas/editor) | 브라우저 기반 비주얼 에디터 |

## 프로젝트 쇼케이스

PlayCanvas 엔진을 사용하여 [많은 게임과 앱](https://github.com/playcanvas/awesome-playcanvas)이 공개되어 있습니다. 다음은 그 일부를 소개하겠습니다.

[![Seemore](https://s3-eu-west-1.amazonaws.com/images.playcanvas.com/projects/14705/319531/O4J4VU-image-25.jpg)](https://playcanv.as/p/MflWvdTW/) [![After The Flood](https://s3-eu-west-1.amazonaws.com/images.playcanvas.com/projects/14928/440410/98554E-image-25.jpg)](https://playcanv.as/p/44MRmJRU/) [![Casino](https://s3-eu-west-1.amazonaws.com/images.playcanvas.com/projects/14928/349824/U88HJQ-image-25.jpg)](https://playcanv.as/p/LpmXGUe6/)
[![Swooop](https://s3-eu-west-1.amazonaws.com/images.playcanvas.com/projects/12/4763/TKYXB8-image-25.jpg)](https://playcanv.as/p/JtL2iqIH/) [![Master Archer](https://s3-eu-west-1.amazonaws.com/images.playcanvas.com/projects/12/415995/10A5A9-image-25.jpg)](https://playcanv.as/p/JERg21J8/) [![Gaussian Splat Statues](https://s3-eu-west-1.amazonaws.com/images.playcanvas.com/projects/12/1224723/266D9C-image-25.jpg)](https://playcanv.as/p/cLkf99ZV/)
[![BMW i8](https://s3-eu-west-1.amazonaws.com/images.playcanvas.com/projects/12/347824/7ULQ3Y-image-25.jpg)](https://playcanv.as/p/RqJJ9oU9/) [![Star-Lord](https://s3-eu-west-1.amazonaws.com/images.playcanvas.com/projects/12/333626/BGQN9H-image-25.jpg)](https://playcanv.as/p/SA7hVBLt/) [![Interior Visualization](https://s3-eu-west-1.amazonaws.com/images.playcanvas.com/projects/4373/625081/6AB32D-image-25.jpg)](https://playcanv.as/p/ZV4PW6wr/)

다른 게임은 [PlayCanvas 웹사이트](https://playcanvas.com/explore)에서 볼 수 있습니다.

## 이용 실적

PlayCanvas는 비디오 게임, 광고, 시각화 분야에서 대기업에 채용되고 있습니다.
**Animech, Arm, BMW, Disney, Facebook, Famobi, Funday Factory, IGT, King, Miniclip, Leapfrog, Mojiworks, Mozilla, Nickelodeon, Nordeus, NOWWA, PikPok, PlaySide Studios, Polaris, Product Madness, Samsung, Snap, Spry Fox, Zeptolab, Zynga**

## 기여하기

오타 수정부터 새로운 기능 추가까지, 모든 기여를 환영합니다. 변경 사항을 설정하고 테스트하고 제출하는 방법은 [한국어 기여 안내](.github/CONTRIBUTING.md)에 설명되어 있습니다. 규모가 큰 변경은 먼저 이슈를 열어 접근 방식을 논의해 주세요.

## 빌드 순서

[Node.js 18+](https://nodejs.org)가 설치되어 있는지 확인합니다. 그 다음 필요한 Node.js 종속성을 모두 설치합니다.

```sh
npm install
```

이제 다양한 빌드 옵션을 실행할 수 있습니다.

| 명령어 | 설명 | 출력 위치 |
| ----- | ---- | ------- |
| `npm run build` | 모든 엔진 빌드 대상과 타입 선언을 빌드합니다 | `build` |
| `npm run docs` | 엔진 [API 참조 문서](https://api.playcanvas.com/engine/)를 빌드합니다 | `docs` |

단위 테스트는 `npm test`, 린터는 `npm run lint`로 실행합니다. 예제 브라우저를 로컬에서 실행하려면 [한국어 예제 안내](examples/README.md)를 참조하세요.

## 라이선스

PlayCanvas 엔진은 [MIT](https://github.com/playcanvas/engine/blob/main/LICENSE) 라이선스로 배포됩니다.

원작의 `LICENSE`, 저작권 고지, 예제별 `@credit`과 에셋별 별도 고지를 유지합니다. 엔진 코드의 MIT 라이선스가 모든 데모 에셋에 적용되는 것은 아닙니다. 원본 파일에 CC BY, CC BY-NC, 비상업 사용 조건 등 별도의 고지가 있는 경우 해당 조건을 확인하세요. 예제 브라우저에 포함한 글꼴은 Noto Sans KR이며 [SIL Open Font License](examples/src/static/fonts/NotoSansKR-OFL.txt)를 따릅니다.
