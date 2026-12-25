import { toDisplayName } from './strings.mjs';

/** @type {Record<string, string>} */
const categoryLabels = {
    animation: '애니메이션', camera: '카메라', 'camera-frame': '카메라 프레임', compute: 'GPU 컴퓨트',
    debug: '디버깅', demos: '데모', 'gaussian-splatting': '가우시안 스플래팅',
    'gaussian-splatting-fx': '가우시안 스플래팅 효과', gizmos: '기즈모', graphics: '그래픽',
    'graphics-advanced': '고급 그래픽', input: '입력', integrations: '외부 도구 연동',
    'lights-and-shadows': '조명과 그림자', loaders: '로더', materials: '머티리얼', misc: '기타',
    particles: '파티클', physics: '물리', 'render-targets': '렌더 타깃', shaders: '셰이더', sound: '사운드',
    test: '테스트', 'user-interface': '사용자 인터페이스', xr: 'XR'
};

/** Localized display labels only. The paths and serialized IDs remain upstream-compatible. */
const rows = `
animation|blend-trees-1d=1D 블렌드 트리|blend-trees-2d-cartesian=2D 블렌드 트리: 직교 좌표|blend-trees-2d-directional=2D 블렌드 트리: 방향|component-properties=컴포넌트 속성|crowd=군중|events=이벤트|layer-masks=레이어 마스크|locomotion=이동 애니메이션|tween=트윈 보간|vat-characters=VAT 캐릭터
camera|first-person=1인칭 카메라|fly=비행 카메라|multi=여러 카메라|orbit=오빗 카메라
camera-frame|ambient-occlusion=앰비언트 오클루전|anti-aliasing=안티앨리어싱|auto-exposure=자동 노출|custom-compose-shader=사용자 정의 합성 셰이더|depth-of-field=피사계 심도|dynamic-sky=동적 하늘|hdr=HDR|ink-outline=잉크 윤곽선|lens-flare=렌즈 플레어|post-processing=후처리|taa=시간적 안티앨리어싱|volumetric-fog=볼류메트릭 안개|volumetric-fog-local-lights=볼류메트릭 안개: 국소 조명|volumetric-fog-shafts=볼류메트릭 안개: 빛줄기
compute|edge-detect=윤곽 검출|histogram=히스토그램|indirect-dispatch=간접 디스패치|indirect-draw=간접 드로우|particles=컴퓨트 파티클|scene-maps=장면 맵|texture-gen=텍스처 생성|vertex-update=정점 갱신
debug|frustum-culling=절두체 컬링|grid=격자|inspector=인스펙터|lines=선|mini-stats=간단한 통계|texture-renderer=텍스처 렌더러|wire-shapes=와이어프레임 도형
demos|car-showcase=자동차 전시|catapult=투석기|ocean-assault=오션 어설트|splash-one=스플래시 원|villa-sales=빌라 분양|welcome=PlayCanvas 시작하기
gaussian-splatting|annotations=주석|benchmark=벤치마크|billions=수십억 개의 스플랫|downtown=도심|editor=편집기|first-person=1인칭 시점|flipbook=플립북|global-sorting=전역 정렬|multi-splat=여러 스플랫|multi-view=여러 뷰|picking=선택|simple=기본 스플랫|simple-glb=GLB 스플랫|simple-on-demand=필요할 때만 렌더링|simple-sh=구면 조화 함수(SH)|simple-spz=SPZ 스플랫|streamed-instances=스트리밍 인스턴스|streamed-lcc2=LCC2 스트리밍|streamed-sog=SOG 스트리밍|streamed-sog-sh=구면 조화 함수가 포함된 SOG 스트리밍|third-person=3인칭 시점|viewer=뷰어|vr-lod=VR 세부 수준(LOD)|world=월드|xr-views=XR 뷰
gaussian-splatting-fx|black-hole=블랙홀|blind-data=사용자 정의 스플랫 데이터|clipping=클리핑|color-grading=색 보정|cropping=자르기|depth-effects=깊이 효과|depth-of-field=피사계 심도|glass-refraction=유리 굴절|glyph-rain=문자비|paint=페인트|particle-blast=파티클 폭발|portal=포털|procedural-instanced=절차적으로 생성한 인스턴스|procedural-mesh=절차적으로 생성한 메시|procedural-shapes=절차적으로 생성한 도형|relighting=조명 재설정|reveal=서서히 나타내기|shader-dissolve=셰이더 디졸브|shader-effects=셰이더 효과|shader-rings=셰이더 고리|shadow-soft=부드러운 그림자|shadows=그림자|weather=날씨|wind=바람
gizmos|bounding-box=경계 상자 기즈모|camera=카메라 기즈모|icon=아이콘 기즈모|light=조명 기즈모|shape=도형 기즈모|transform-rotate=회전 기즈모|transform-scale=크기 조절 기즈모|transform-translate=이동 기즈모
graphics|area-picker=영역 선택|asset-viewer=에셋 뷰어|batching-dynamic=동적 배칭|clipping-planes=클리핑 평면|dithered-transparency=디더링 투명도|hierarchy=계층 구조|instancing-basic=기본 인스턴싱|instancing-custom=사용자 정의 인스턴싱|instancing-glb=GLB 인스턴싱|instancing-gooch=Gooch 셰이딩 인스턴싱|mesh-decals=메시 데칼|mesh-deformation=메시 변형|mesh-generation=메시 생성|mesh-morph=메시 모핑|mesh-morph-many=여러 메시 모프 타깃|model-asset=모델 에셋|model-textured-box=텍스처를 입힌 상자|multi-view=여러 뷰|outlines-colored=색이 있는 윤곽선|probe-volume=프로브 볼륨|procedural-sky=절차적으로 생성한 하늘|reflection-box=상자 투영 반사|reflection-cubemap=큐브맵 반사|reflection-planar=평면 반사|reflection-planar-blurred=흐린 평면 반사|render-asset=렌더 에셋|shader-precompile=셰이더 사전 컴파일|shapes=기본 도형|sky=하늘|texture-basis=Basis 텍스처|video-texture=동영상 텍스처|water=물|wide-line=굵은 선|wide-lines-dynamic=움직이는 굵은 선|wide-lines-styles=굵은 선 스타일
graphics-advanced|layers=레이어|multi-draw=멀티 드로우|multi-draw-instanced=인스턴싱 멀티 드로우|multi-draw-instanced-multi-platform=멀티플랫폼 인스턴싱 멀티 드로우|portal=포털|rendering-without-entities=엔티티 없이 렌더링|transform-feedback=변환 피드백|transform-feedback-separate=분리 버퍼를 쓰는 변환 피드백
input|gamepad=게임패드|keyboard=키보드|mouse=마우스
integrations|helsinki-3d-tiles=헬싱키 3D 타일|loaders-gl=loaders.gl 연동|mars-3d-tiles=화성 3D 타일|spine=Spine 애니메이션|spine-physics=Spine 물리 효과
lights-and-shadows|area-lights=면광원|clustered-area-lights=클러스터 면광원|clustered-light-cookies=클러스터 조명 쿠키|clustered-lighting=클러스터 조명|clustered-omni-shadows=클러스터 전방향 광원 그림자|clustered-spot-shadows=클러스터 스포트라이트 그림자|light-physical-units=조명의 물리 단위|lights=광원|lights-baked=베이크된 조명|lights-baked-a-o=베이크된 앰비언트 오클루전|lights-non-clustered=비클러스터 조명|shadow-bounds=그림자 경계|shadow-cascades=캐스케이드 그림자|shadow-catcher=그림자 받기|shadow-soft=부드러운 그림자
loaders|bundle=번들 불러오기|compressed-meshes=압축 메시|glb=GLB 불러오기|gltf-export=glTF 내보내기|obj=OBJ 불러오기|usdz-export=USDZ 내보내기
materials|anisotropy-disc=이방성 원판|anisotropy-lamp=이방성 조명 기구|anisotropy-rotation=이방성 방향 회전|anisotropy-strength=이방성 강도|clear-coat=클리어 코트|diffuse-transmission=확산 투과|dispersion=색 분산|lit-material=조명 적용 머티리얼|material-anisotropic=이방성 머티리얼|material-clear-coat=클리어 코트 머티리얼|material-physical=물리 기반 머티리얼|material-refraction=굴절 머티리얼|material-translucent-specular=반투명 표면의 정반사|material-transparency=머티리얼 투명도|normals-and-tangents=법선과 접선|parallax-mapping=시차 매핑|parallax-terrain=시차 매핑 지형|transmission-roughness=투과 거칠기
misc|animated-sprite=애니메이션 스프라이트|annotations=주석|editor=에디터|esm-script=ES 모듈 스크립트|hello-world=첫 예제: 회전 큐브|html-texture=HTML 텍스처|html-texture-configurator=HTML 텍스처 설정기|multi-app=여러 앱 실행|sprite-colors=스프라이트 색상|sprite-platformer=스프라이트 플랫폼 게임
particles|anim-index=파티클 애니메이션 인덱스|impact-effects=충돌 효과|mesh=메시 파티클|random-sprites=무작위 스프라이트|snow=눈|spark=불꽃
physics|compound-collision=복합 충돌체|falling-shapes=떨어지는 도형|joints=물리 관절|mesh-collider-scaling=메시 충돌체의 크기 조절|offset-collision=위치가 오프셋된 충돌체|ragdoll=래그돌|raycast=레이캐스트|vehicle=차량 물리
render-targets|custom-msaa-resolve=사용자 정의 MSAA 리졸브|integer-textures=정수 텍스처|msaa-depth-fog=MSAA 깊이 안개|multi-render-targets=다중 렌더 타깃|paint-mesh=메시에 그리기|painter=그림판|render-pass-camera=렌더 패스: 카메라|render-pass-procedural-texture=렌더 패스: 절차적 텍스처|render-pass-shader-quad=렌더 패스: 쿼드 셰이더|render-to-texture=텍스처로 렌더링|texture-array-impostors=텍스처 배열 임포스터|volume-texture=볼륨 텍스처
shaders|cloud-shadows=구름 그림자|grab-pass=화면 캡처 패스|ground-fog=지면 안개|point-cloud=포인트 클라우드|point-cloud-simulation=포인트 클라우드 시뮬레이션|shader-burn=타들어가는 효과|shader-hatch=해칭 효과|shader-material=셰이더 머티리얼|shader-material-shadows=셰이더 머티리얼의 그림자|shader-toon=툰 셰이딩|shader-wobble=출렁임 효과|texture-array=텍스처 배열|trees=나무
sound|positional=위치 기반 사운드
test|alpha-to-coverage=알파 커버리지|attenuation=광원 감쇠|clustered-many-lights=다수 광원의 클러스터 처리|contact-hardening-shadows=접촉부가 선명한 그림자|detail-map=디테일 맵|dual-source-blending=이중 소스 블렌딩|element-colors=요소 색상|element-states=요소 상태|environment-sources=환경 소스|global-shader-properties=전역 셰이더 속성|gsplat-shadow-orientation=스플랫 그림자 방향|independent-blending=독립 블렌딩|light-masks=조명 마스크|lightmap-sources=라이트맵 소스|material-instance-overrides=인스턴스별 머티리얼 재정의|material-test=머티리얼 테스트|material-texture-transforms=머티리얼 텍스처 변환|multi-uv=다중 UV|opacity=불투명도|primitive-mode=프리미티브 모드|radix-sort-compute=컴퓨트 기수 정렬|radix-sort-indirect-compute=간접 컴퓨트 기수 정렬|render-target-orientation=렌더 타깃 방향|reverse-z=역방향 Z|scene-depth-read=장면 깊이 읽기|shader-compile=셰이더 컴파일|specular=정반사|taa-alpha=TAA 알파|text-markup=텍스트 마크업|texture-copy=텍스처 복사|texture-copy-read-layered=계층형 텍스처 복사와 읽기|texture-formats=텍스처 형식|texture-ktx2-cubemap=KTX2 큐브맵|texture-read=텍스처 읽기|texture-renderer=텍스처 렌더러|two-sided-lighting=양면 조명|xr-views=XR 뷰
user-interface|anchors=앵커|buttons=버튼|common-widgets=기본 위젯|custom-shader=사용자 정의 셰이더|drag-and-drop=끌어 놓기|image-fit=이미지 맞춤|input-events=입력 이벤트|layout-group=레이아웃 그룹|masking=마스킹|panel=패널|particle-system=UI 파티클 시스템|render-to-image=이미지로 렌더링|screen-scaling=화면 크기 조정|scroll-view=스크롤 뷰|text=텍스트|text-auto-font-size=자동 글자 크기|text-emojis=이모지|text-justify=텍스트 정렬|text-localization=텍스트 현지화|text-markup=텍스트 마크업|text-typewriter=타자기 효과|world-to-screen=월드 좌표를 화면 좌표로|world-ui=월드 공간 UI
xr|ar-anchors=AR 앵커|ar-basic=AR 기본|ar-camera-access=AR 카메라에 접근하기|ar-camera-depth=AR 카메라 깊이|ar-dom-overlay=AR DOM 오버레이|ar-hit-test=AR 히트 테스트|ar-room-understanding=AR 실내 공간 인식|vr-basic=VR 기본|vr-locomotion=VR 이동|xr-controllers=XR 컨트롤러|xr-grab=XR에서 물체 잡기|xr-hands=XR 손 추적|xr-menu=XR 메뉴|xr-model-viewer=XR 모델 뷰어|xr-performance=XR 성능|xr-ui=XR UI
`.trim().split('\n');

/** @type {Record<string, string>} */
const exampleLabels = {};
for (const row of rows) {
    const [category, ...entries] = row.split('|');
    for (const entry of entries) {
        const [example, label] = entry.split('=');
        exampleLabels[`${category}/${example}`] = label;
    }
}

/**
 * @param {string} category - Stable category ID.
 * @returns {string} Localized category label.
 */
export const categoryLabel = category => categoryLabels[category] ?? toDisplayName(category);

/**
 * @param {string} category - Stable category ID.
 * @param {string} example - Stable example ID.
 * @returns {string} Localized example label.
 */
export const exampleLabel = (category, example) => exampleLabels[`${category}/${example}`] ?? toDisplayName(example);
