![PlayCanvas](https://static.playcanvas.com/images/logo/Playcanvas_LOGOSET_SMALL-06.png)

# PlayCanvas 엔진 예제

엔진을 처음 사용하는 분을 위한 실행 가능한 예제입니다. [원작 예제 사이트](https://playcanvas.github.io/)에도 같은 예제를 볼 수 있습니다. 이 문서는 폴더 구성과 개발 방법을 설명합니다.

## 로컬 예제 브라우저 개발

Node.js를 설치하고 저장소 루트에서 `npm ci`를 실행합니다. 그다음 `examples/`에서 아래 명령을 실행하고, 터미널에 표시된 URL을 브라우저에서 엽니다.

```sh
npm ci
npm run dev
```

브라우저와 예제를 자동으로 새로 고치지 않으려면 `npm run develop`을 실행합니다. 특정 ESM 엔진 파일을 사용하려면 `ENGINE_PATH`를 지정합니다.

```sh
ENGINE_PATH=../build/playcanvas.mjs npm run dev
```

소스 모듈을 직접 지정할 수도 있습니다.

```sh
ENGINE_PATH=../src/index.js npm run dev
```

기본 수신 주소와 포트는 `0.0.0.0:5555`입니다. `EXAMPLES_HOST`와 `EXAMPLES_PORT`로 바꿀 수 있습니다.

## 모바일 및 XR 기기에서 HTTPS 개발

PC에서 평소 작업할 때는 `npm run dev`가 제공하는 `localhost`의 HTTP 주소로 충분합니다. 브라우저는 `localhost`를 보안 컨텍스트로 취급하므로 사용 중인 브라우저와 장치가 지원하면 WebGPU 및 WebXR을 사용할 수 있습니다.

휴대전화, 태블릿, Quest, Apple Vision Pro 등으로 LAN을 통해 접속할 때는 `npm run dev:https`를 사용합니다. 이 기기에서 WebXR이나 WebGPU를 사용하려면 보안 컨텍스트가 필요합니다. 자동 새로 고침을 끄려면 `npm run develop:https`를 실행합니다. 개발용 인증서는 [mkcert](https://github.com/FiloSottile/mkcert)로 로컬에서 생성하며 저장소에 커밋하지 않습니다.

### 처음 한 번 설정

1. 운영체제에 맞게 mkcert를 설치합니다.
   - macOS: `brew install mkcert nss` (`nss`는 Firefox를 테스트할 때 필요합니다.)
   - Windows: `choco install mkcert` 또는 `scoop install mkcert`
   - Linux: [mkcert 설치 문서](https://github.com/FiloSottile/mkcert#installation)
2. 작업 컴퓨터의 신뢰 저장소에 로컬 루트 CA를 등록합니다. macOS는 키체인, Windows는 인증서 저장소, Linux는 NSS 등의 저장소에 등록됩니다. 그 CA로 만든 개발 인증서를 브라우저가 신뢰하게 됩니다.

   ```sh
   mkcert -install
   ```

3. 개발 인증서를 만듭니다. 컴퓨터의 `.local` 이름이 바뀌었거나 `.cert/`를 삭제했다면 다시 실행합니다.

   ```sh
   npm run cert
   ```

   `examples/.cert/cert.pem`과 `key.pem`을 생성하며, 접속할 LAN 주소가 출력됩니다. **개발 인증서와 개인 키를 커밋하거나 공유하지 마세요.**

### 평소 실행

```sh
npm run dev:https
```

- 현재 컴퓨터에서 `https://localhost:5555`로 엽니다.
- 같은 LAN의 다른 기기는 `https://<hostname>.local:5555`로 접속합니다. macOS는 `scutil --get LocalHostName`, Windows와 Linux는 `hostname`으로 호스트 이름을 확인할 수 있습니다.
- 인증서 파일이 없으면 개발 서버가 시작되지 않습니다. 이 경우 `npm run cert`를 먼저 실행합니다.

### 테스트 기기에서 인증서 신뢰 설정

`mkcert -install`을 실행한 개발 컴퓨터는 이미 해당 루트 CA를 신뢰합니다. 다른 테스트 기기에서는 `$(mkcert -CAROOT)/rootCA.pem`을 한 번 등록해야 합니다. 등록할 파일은 **공개 루트 인증서**인 `rootCA.pem`입니다. `rootCA-key.pem`은 복사하거나 공유하지 않습니다.

**iPhone / iPad / Apple Vision Pro (Safari):**

1. AirDrop으로 `rootCA.pem`을 보냅니다.
2. **설정 → 일반 → VPN 및 기기 관리**에서 프로필을 설치합니다.
3. **설정 → 일반 → 정보 → 인증서 신뢰 설정**에서 mkcert 루트 인증서에 대한 신뢰를 켭니다. 프로필 설치 후 이 단계를 건너뛰면 브라우저에 보안 연결 경고가 뜰 수 있습니다.
4. `https://<hostname>.local:5555`를 엽니다.

**Android (Chrome):**

1. USB, 이메일 또는 Drive로 `rootCA.pem`을 기기에 복사합니다.
2. **설정 → 보안 → 암호화 및 사용자 인증 정보 → 인증서 설치 → CA 인증서**에서 설치합니다. 메뉴 이름은 기종에 따라 다를 수 있습니다.
3. `https://<hostname>.local:5555`를 엽니다. `.local` 이름이 확인되지 않으면 개발 컴퓨터의 LAN IP로 접속하고 해당 IP가 포함되도록 인증서를 다시 만듭니다.

**Quest 3:** Quest Browser는 사용자가 설치한 CA를 일관되게 신뢰하지 않습니다. [원작의 Quest 로컬 개발 설정](https://github.com/playcanvas/engine/blob/main/examples/README.md#trusting-the-cert-on-devices)은 로컬 개발 주소에 한해 별도로 안내합니다. 그 설정을 공개 사이트나 평상시 탐색에 적용하지 마세요.

### 호스트 이름 또는 LAN IP 더 넣기

`.local` 주소가 확인되지 않으면 개발 컴퓨터의 LAN IP를 사용하고 인증서의 추가 SAN(주체 대체 이름)에 그 주소를 넣습니다. npm에 인수를 넘기려면 `--` 뒤에 붙입니다.

```sh
npm run cert -- 10.0.0.42 192.168.1.50
```

기본값인 `localhost`, `127.0.0.1`, `::1`, `<hostname>.local`에 위 두 주소가 추가됩니다. 루트 CA가 같으면 기기에 다시 등록할 필요가 없습니다.

### 루트 CA와 개발 인증서의 차이

- **루트 CA (`$(mkcert -CAROOT)`):** 재생성하면 모든 테스트 기기에서 다시 신뢰 설정을 해야 합니다. 필요하면 안전한 위치에 백업합니다.
- **개발 인증서 (`examples/.cert/`):** `npm run cert`로 다시 만들면 됩니다. 같은 루트 CA이면 기기의 신뢰 설정을 유지할 수 있습니다.

### 문제 해결

- **사이트에 연결할 수 없음:** 개발 컴퓨터의 방화벽에서 포트 5555로 들어오는 연결을 허용하는지 확인합니다. 기기가 호스트에 도달하는지 확인합니다. 회사 Wi-Fi에서 기기 간 접속을 막는 경우 테스트용 별도 네트워크를 사용합니다.
- **보안 연결 경고:** mkcert 프로필이 설치됐고 인증서 신뢰 설정도 켜졌는지 다시 확인합니다.
- **사용자 정의 호스트에서 Vite 403:** `vite.config.mjs`의 `allowedHosts`에 추가하거나 `<hostname>.local`을 사용합니다.
- **Android, Quest 또는 Windows에서 mDNS 주소가 확인되지 않음:** LAN IP를 직접 사용하고 `npm run cert -- <ip>`로 그 IP를 포함한 인증서를 만듭니다.

## 예제 만들기

각 예제는 `./src/examples/<category>/<exampleName>/`에 들어 있습니다. 같은 폴더에 소스와 미리보기를 둡니다.

```text
src/examples/gaussian-splatting/editor/
    example.mjs
    controls.jsx
    selector.mjs
    thumbnail-large.webp
    thumbnail-small.webp
```

기존 예제 폴더 하나를 복사해 시작할 수 있습니다. 동작은 보통 다음 두 모듈로 구성합니다.

### `example.mjs`

```js
import { Application } from 'playcanvas';

const canvas = /** @type {HTMLCanvasElement} */ (document.getElementById('application-canvas'));
window.focus();

const app = new Application(canvas, {});
```

실행에 필수인 파일은 `example.mjs`뿐입니다. 예제의 실행 버튼을 누를 때마다 코드가 실행됩니다. 일반적으로 DOM에서 예제의 캔버스를 가져와 PlayCanvas `Application` 또는 `AppBase`를 만듭니다.

예제 로더가 자신이 관리하는 캔버스에 등록된 앱을 찾아 제거하므로 `app`을 내보내지 않아도 됩니다. 타이머, DOM 오버레이, 애니메이션 프레임처럼 앱 외부에 정리할 리소스가 있으면 `destroy` 함수를 내보냅니다. 옵션을 바꾼 `MiniStats`를 예제에서 직접 만든다면 `miniStats`로 내보냅니다. 그래야 툴바 버튼이 보조 오버레이를 하나 더 만드는 대신 예제가 만든 인스턴스를 켜고 끕니다.

설명이나 기본 장치 등 설정값을 `@config` 주석에 적을 수 있습니다. 전체 설정 목록은 `utils/example-source.mjs`의 `ExampleConfig`에 있습니다.

```js
// @config
//
// @keybinds
// WASD: 이동
// Space: 점프
// Mouse: 시점 이동
//
// @credit
// title: Example Asset
// author: Artist Name
// source: https://example.com/asset
// license: CC BY 4.0
//
// @flag HIDDEN
// @flag ENGINE=debug
// @flag NO_DEVICE_SELECTOR
// @flag NO_MINISTATS
// @flag WEBGPU_DISABLED
// @flag WEBGL_DISABLED
// @flag PREFERRED_DEVICE=webgpu
import { Application } from 'playcanvas';
```

외부 ESM 패키지를 직접 가져올 수도 있습니다.

```js
import confetti from 'https://esm.sh/canvas-confetti@1.6.0';
```

외부 URL을 쓰면 오프라인에서 실행할 수 없습니다. 가능하면 예제 트리에 공유 파일을 넣어 직접 가져옵니다. 레거시 비모듈 스크립트에 로딩 함수가 필요하면 예제 안에 정의합니다.

### `controls.jsx`

PCUI를 쓰는 React 조작 패널입니다. 통계를 표시하거나 사용자가 예제를 조작할 수 있게 합니다. 일반 JSX 파일이므로 필요한 컴포넌트를 `@playcanvas/pcui/react`에서 가져옵니다. 컴포넌트 이름은 `Controls`여야 하고, 유일한 prop은 [PCUI의 `observer`](https://playcanvas.github.io/pcui/data-binding/using-observers/)입니다.

```jsx
import { Button } from '@playcanvas/pcui/react';

/**
 * @import { Observer } from '@playcanvas/observer'
 * @import { ReactElement } from 'react'
 */

/**
 * @param {{ observer: Observer }} props - 조작 패널의 속성.
 * @returns {ReactElement} 조작 패널.
 */
export function Controls({ observer }) {
    return (
        <Button
            text='깜박이기'
            onClick={() => observer.set('flash', !observer.get('flash'))}
        />
    );
}
```

PCUI 입력을 `binding={new BindingTwoWay()}`와 `link={{ observer, path: 'some.path' }}`로 연결합니다. [PCUI 예제](https://playcanvas.github.io/pcui/examples/todo/)도 참고할 수 있습니다. 로컬 상태가 필요하면 `react`에서 `useState`, `useEffect` 등의 React 훅을 가져옵니다.

예제 파일에서는 `examples/context`에서 같은 observer를 가져올 수 있습니다.

```js
import { data } from 'examples/context';

console.log(data.get('flash'));
```

### 파일 추가

`shader.vert`나 `shader.frag` 등의 추가 파일은 예제 폴더에 넣고 상대 경로로 가져옵니다.

```js
import { Asset } from 'playcanvas';
import { CameraControls } from 'playcanvas/scripts/esm/camera-controls.mjs';

import shaderVert from './shader.vert';
import shaderFrag from './shader.frag';
import data from './data.json';

const assets = {
    statue: new Asset('statue', 'container', { url: './assets/models/statue.glb' })
};
```

- `.frag`, `.vert`, `.wgsl`, `.glsl`, `.html`, `.css`, `.txt`는 문자열로 가져옵니다. JSON은 파싱된 값을 가져옵니다.
- 예제 공용 에셋의 실행 시 URL은 `./assets/...`로 시작합니다.
- 엔진의 공용 ES 모듈 스크립트는 `playcanvas/scripts/esm/...`에서 가져옵니다. 로컬 `.mjs`는 표준 JavaScript 모듈로 가져옵니다.
- 클래식 스크립트는 `./scripts/...`에서 스크립트 에셋으로 불러옵니다.
- 예제 브라우저 밖에서 이 모듈을 쓰려면 텍스트 확장자를 문자열로 가져오도록 번들러를 구성합니다.

### 이미지

PNG와 JPEG는 무손실로 최적화한 뒤 커밋합니다. 이미지를 추가하거나 수정했으면 다음을 실행합니다.

```sh
npm run optimize:images
```

현재 브랜치에서 바뀐 이미지 중 픽셀과 메타데이터를 보존하면서 용량을 최소 5% 및 2KB 줄일 수 있는 파일만 다시 씁니다. JPEG에는 libjpeg-turbo의 `jpegtran`이 필요합니다(macOS `brew install jpeg-turbo`, Debian/Ubuntu `apt install libjpeg-turbo-progs`). CI는 변경 이미지에 더 줄일 수 있는 파일이 남으면 실패합니다. 다음 명령으로 같은 검사를 실행할 수 있습니다.

```sh
npm run check:images
```

### 예제 테스트

Vite 예제 브라우저를 열려면 `npm run dev`를, 자동 새로 고침 없이 열려면 `npm run develop`을 실행합니다. [회전 큐브 iframe](http://localhost:5555/iframe/misc_hello-world.html)처럼 개별 iframe을 직접 열 수도 있습니다.

기본적으로 두 개발 명령 모두 `../src/index.js`의 엔진을 제공합니다. 빌드한 ESM 엔진을 사용하려면 `ENGINE_PATH=../build/playcanvas.mjs npm run dev`처럼 지정합니다.

## 예제 모듈

예제 전용 모듈로 그래픽 장치 및 조작 패널과 연동합니다.

- `examples/context`: observer인 `data`와 선택된 그래픽 `deviceType`
- `examples/assets/*`: 예제의 공용 에셋 모듈. 실행할 때 쓸 에셋 URL이 필요하면 `./assets/...` 사용
- `playcanvas/scripts/*`: 공용 엔진 스크립트 모듈. 실행할 때 쓸 스크립트 URL이 필요하면 `./scripts/...` 사용

## 배포용 빌드

1. `/engine`에서 `npm install`로 엔진 의존성을 설치합니다.
2. `/engine/examples`에서 `npm install`, `npm run build`, `npm run serve`를 실행합니다.
3. 새 예제나 미리보기 변경이 있는 경우에만 `npm run build:thumbnails`를 실행합니다. 아직 없는 `thumbnail-large.webp`와 `thumbnail-small.webp`를 각 예제 폴더에 만듭니다. 이 명령은 포트 12321에 자체 서버를 실행합니다. CI는 미리보기 파일이 누락되면 실패하므로 `npm run check:thumbnails`로 미리 확인할 수 있습니다.

원작 배포 절차에서는 `dist/`의 내용을 [playcanvas.github.io](https://github.com/playcanvas/playcanvas.github.io) 저장소 루트에 복사하되 `pcui/`는 지우지 않습니다. `git commit -m "Update to Engine 1.XX.X"`로 커밋하고 PR을 만듭니다. 한국어 포크를 다른 경로에 배포할 때는 예제 브라우저를 빌드하면서 `EXAMPLES_PUBLIC_URL`에 실제 공개 기본 URL을 지정하면 공유 카드가 올바른 썸네일과 링크를 사용합니다.

## 캔버스 한글 글꼴 갱신

HTML 예제 브라우저는 번들된 Noto Sans KR 웹 폰트를 사용합니다. 엔진의 텍스트 요소를 사용하는 예제는 별도의 `roboto-hangul-*.json` 에셋을 사용합니다. 이 에셋은 기존 Roboto 페이지를 그대로 두고 예제에 쓰인 한글 글리프의 SDF 페이지를 추가합니다. 두 글꼴의 라이선스는 `assets/fonts/`에 있습니다.

새 한글 글자를 추가했다면 Python 환경에 Pillow, numpy, scipy, `fontTools[woff]`를 설치한 뒤 `examples/`에서 `python utils/build-ko-glyph-atlas.py`를 실행합니다. 아틀라스는 소스에 이미 있는 글자를 담으므로 사용자가 입력하는 임의의 한글을 모두 지원하지 않습니다. 동적 입력에는 브라우저 글꼴을 사용하는 `CanvasFont` 등을 따로 검토하세요.

이모지 예제는 시스템에 컬러 이모지 글꼴이 없는 브라우저에서도 같은 문자를 표시합니다. `DemoColorEmoji.woff2`는 Noto Emoji의 `Noto-COLRv1-noflags.ttf`(커밋 `3f09871afd5de7289104b2feb6192f5c196af32a`)에서 예제에 쓰는 문자만 골라 이름을 바꾼 OFL 1.1 글꼴입니다. 원본에서 다시 만들려면 `python utils/build-demo-emoji-font.py <원본-TTF>`를 실행합니다. 글꼴과 함께 `DemoColorEmoji-OFL.txt`를 유지합니다.
