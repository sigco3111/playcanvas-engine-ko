# 단위 테스트

PlayCanvas는 단위 테스트에 [Mocha](https://mochajs.org/)와 [Chai](https://www.chaijs.com/)를 사용합니다. 모든 테스트는 Node에서 실행되며 엔진의 소스 모듈을 직접 불러옵니다. 따라서 엔진을 먼저 빌드할 필요는 없습니다.

전체 테스트를 성공적으로 실행하려면 브라우저 환경이 필요합니다. Node에서는 [jsdom](https://github.com/jsdom/jsdom)이 이 환경을 제공합니다.

## 단위 테스트 실행

```sh
npm test
```

## WebGPU에서 단위 테스트 실행

[`webgpu`](https://www.npmjs.com/package/webgpu) 패키지가 제공하는 Google Dawn으로 실제 WebGPU 구현에서도 테스트할 수 있습니다.

```sh
npm run test:webgpu
```

이 명령은 널 장치 대신 엔진의 WebGPU 장치로 같은 테스트를 실행합니다. 엔진의 WebGPU API 호출을 검증하고 WGSL 셰이더를 컴파일합니다. 기본값인 Dawn의 `null` 백엔드는 검증 전부를 수행하되 GPU에서 실제 작업은 하지 않습니다. 따라서 GPU가 없는 CI에서도 실행할 수 있습니다. GPU에서 실행하려면 `PC_WEBGPU_BACKEND`를 `metal`, `vulkan` 또는 `d3d12`로 지정합니다. 테스트 도중 WebGPU가 오류를 보고하면 해당 테스트는 실패합니다.

테스트는 `test/device.mjs`의 `createGraphicsDevice()`로 실행 설정에 맞는 장치를 가져옵니다. 특정 장치의 동작에 대한 테스트는 그 장치를 직접 만듭니다. Node에서 사용할 수 없는 GLSL 트랜스파일러가 필요한 테스트는 이 실행에서 제외됩니다.

## 코드 커버리지

PlayCanvas는 [C8](https://github.com/bcoe/c8)로 단위 테스트 커버리지를 측정하고 보고합니다. 커버리지 보고서를 출력하는 명령은 다음과 같습니다.

```sh
npm run test:coverage
```

## 테스트 작성

PlayCanvas 엔진은 ES 모듈로 구성됩니다. 각 모듈에 대응하는 단위 테스트 모듈을 작성합니다. 예를 들어 다음 소스 파일에는

```
/src/core/math/vec3.js
```

다음 테스트 파일이 대응합니다.

```
/test/core/math/vec3.test.mjs
```

엔진의 소스 모듈을 테스트하려면 다음을 따릅니다.

1. `test` 아래에서 원본 디렉터리 구조에 맞는 경로에 파일을 만듭니다.
2. `.js`를 `.test.mjs`로 바꿉니다. `.mjs` 확장자는 파일이 ES 모듈임을 Node에 알려 줍니다.

테스트 코드는 다음 형식을 따릅니다.

```javascript
import { expect } from 'chai';

import { SomeClass } from '../../src/path/to/some-class.js';

describe('SomeClass', function () {

    describe('#someProperty', function () {

        it('does something', function () {
            // 테스트 코드
        });

    });

    describe('#constructor()', function () {

        // 추가 테스트

    });

    describe('#someFunc()', function () {

        // 추가 테스트

    });

});
```

- 속성을 먼저 묶고, 그 뒤에 생성자와 멤버 함수를 배치합니다.
- 테스트 모듈에 나열하는 API는 [공식 API 레퍼런스](https://api.playcanvas.com/engine/)와 같이 알파벳순으로 정렬합니다.
- `describe`와 `it`에는 [화살표 함수 사용을 피합니다](https://mochajs.org/#arrow-functions).
- `it` 호출이 자연스러운 문장으로 읽히도록 작성합니다. 예를 들어 `it('returns null on failure', …)`는 적절하지만 `it('null is returned', …)`는 권장하지 않습니다.

## 테스트 디버깅

PlayCanvas 엔진 개발에는 VS Code를 권장합니다.

1. VS Code에서 PlayCanvas 엔진 복제본의 루트 폴더를 엽니다.
2. 왼쪽 세로 도구 모음 맨 위의 탐색기 패널을 선택합니다.
3. 디버깅할 테스트 파일에서 중단점을 설정합니다.
4. 탐색기 하단의 **NPM Scripts** 패널에서 `test` 스크립트를 찾아 디버그 버튼을 클릭합니다.
   - **NPM Scripts** 패널이 보이지 않으면 다른 하위 패널을 마우스 오른쪽 버튼으로 클릭해 목록에 추가합니다.

## 커버리지 100%에 기여하기

단위 테스트 기여를 환영합니다. 개선할 부분이 보이면 계획을 알리는 이슈를 열고 PR을 제출해 주세요.
