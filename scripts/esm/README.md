# PlayCanvas 엔진 스크립트

PlayCanvas 엔진에서 바로 쓸 수 있는 [`Script`](https://api.playcanvas.com/engine/classes/Script.html) 클래스 모음입니다. 엔진과 함께 관리되고 버전이 지정됩니다. 스크립트 컴포넌트를 통해 엔티티에 스크립트를 붙일 수 있습니다.

스크립트는 `playcanvas` npm 패키지에 들어 있지만 **엔진 본체 번들에는 포함되지 않습니다.** 필요한 스크립트의 모듈을 직접 가져옵니다.

```javascript
import { Vec3 } from 'playcanvas';
import { CameraControls } from 'playcanvas/scripts/esm/camera-controls.mjs';

entity.addComponent('script');
entity.script.create(CameraControls, {
    properties: {
        focusPoint: new Vec3(0, 1, 0)
    }
});
```

각 클래스의 문서에 나오는 스크립트 속성은 위처럼 `properties`로 넘기거나 PlayCanvas 에디터에서 편집할 수 있습니다.

## 포함된 스크립트

- **카메라와 캐릭터 컨트롤러**: 오빗·비행·이동 카메라 조작, 1인칭 및 3인칭 컨트롤러
- **렌더링 도구**: 카메라 프레임을 이용한 후처리, 평면 반사, 그림자 받기, 기준 격자, 절차적 하늘
- **가우시안 스플래팅**: LOD 프리셋 기반 스트리밍, 등장 애니메이션, 셰이더 효과, 날씨, 텍스트 및 이미지 스플랫
- **XR**: 세션 수명 주기, 컨트롤러, 순간이동으로 이동하기, 물체 조작, 3D 메뉴
- **주석**: DOM 레이블을 쓰는 3D 핫스폿
- **애니메이션**: 화면 밖이나 먼 곳의 캐릭터 애니메이션에 드는 CPU 비용 절감

## 참고 자료

- [공식 엔진 API 레퍼런스](https://api.playcanvas.com/engine/)
- [공식 엔진 예제](https://playcanvas.github.io/): 많은 예제가 이 스크립트들을 사용합니다.
- [공식 스크립팅 사용자 매뉴얼](https://developer.playcanvas.com/user-manual/scripting/)
