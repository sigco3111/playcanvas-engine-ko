이 디렉터리에는 PlayCanvas 엔진에서 선택적으로 사용할 수 있는 사전 컴파일된 WebAssembly 모듈이 들어 있습니다.

모듈 목록:

## ammo.js

Emscripten으로 Bullet 물리 엔진을 JavaScript에 직접 이식한 모듈입니다.
https://github.com/kripken/ammo.js

포함된 빌드는 kripken/ammo.js의 커밋 `c8779e6`입니다(PR #449, 2026-09-22 병합). `emsdk 3.1.35`와 `CLOSURE=1`로 빌드했습니다. 고정된 64MB 힙 대신 16MB 힙으로 시작해 필요한 만큼 늘립니다. 그래서 저사양 기기에서도 인스턴스를 만들 수 있고, 큰 장면에 메모리가 더 필요할 때도 중단되지 않습니다. 메시 충돌체를 엔티티 크기에 맞춰 조정하는 데 필요한 `btScaledBvhTriangleMeshShape` 바인딩(PR #448)을 포함합니다.

## basis.js

Basis Universal GPU 텍스처 코덱입니다.
https://github.com/BinomialLLC/basis_universal

## zstd

SPZ 가우시안 스플랫 파서가 사용하는 ZSTD(Zstandard) 압축 해제기입니다. WASM 바이너리는 https://github.com/facebook/zstd 의 단일 파일 zstd 디코더(`zstddeclib`, BSD-3-Clause)를 https://github.com/donmccurdy/zstddec (MIT)에서 WebAssembly로 컴파일한 것입니다. 연결 스크립트(`zstd.wasm.js`)는 `WasmModule` 규약에 맞춘 래퍼입니다.
