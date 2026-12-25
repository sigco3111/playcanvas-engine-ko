// @config
//
// 가우시안 스플랫 모델에 인터랙티브한 3D 주석을 표시합니다. 핫스폿을 클릭하면 3D 위치를 따라다니는 말풍선에 제품 정보가 나타납니다.
//
//
// @credit
// title: Bicycle
// author: Stéphane Agullo
// source: https://www.stephane-agullo.fr/

import {
    AppBase,
    AppOptions,
    Asset,
    AssetListLoader,
    CameraComponentSystem,
    Color,
    Entity,
    FILLMODE_FILL_WINDOW,
    GSPLAT_RENDERER_AUTO,
    GSplatComponentSystem,
    GSplatHandler,
    RESOLUTION_AUTO,
    RenderComponentSystem,
    ScriptComponentSystem,
    TextureHandler,
    Vec2,
    Vec3,
    createGraphicsDevice
} from 'playcanvas';
import { Annotation, AnnotationManager } from 'playcanvas/scripts/esm/annotations.mjs';
import { CameraControls } from 'playcanvas/scripts/esm/camera-controls.mjs';
import { CameraFrame } from 'playcanvas/scripts/esm/camera-frame.mjs';

import { data, deviceType } from 'examples/context';

const canvas = /** @type {HTMLCanvasElement} */ (document.getElementById('application-canvas'));
window.focus();

const gfxOptions = {
    deviceTypes: [deviceType],

    // Disable antialiasing as gaussian splats do not benefit from it and it's expensive
    antialias: false
};

const device = await createGraphicsDevice(canvas, gfxOptions);
device.maxPixelRatio = Math.min(window.devicePixelRatio, 2);

const createOptions = new AppOptions();
createOptions.graphicsDevice = device;

createOptions.componentSystems = [
    RenderComponentSystem,
    CameraComponentSystem,
    ScriptComponentSystem,
    GSplatComponentSystem
];
createOptions.resourceHandlers = [TextureHandler, GSplatHandler];

const app = new AppBase(canvas);
app.init(createOptions);

// Set the canvas to fill the window and automatically change resolution to be the same as the canvas size
app.setCanvasFillMode(FILLMODE_FILL_WINDOW);
app.setCanvasResolution(RESOLUTION_AUTO);

// Ensure canvas is resized when window changes size
const resize = () => app.resizeCanvas();
window.addEventListener('resize', resize);
app.on('destroy', () => {
    window.removeEventListener('resize', resize);
});

// Create an Entity with a camera component
const camera = new Entity('Camera');
camera.addComponent('camera', {
    fov: 30
});
camera.setLocalPosition(-2, 1.2, -2.5);

// Add camera controls and post-processing
camera.addComponent('script');
camera.script.create(CameraControls, {
    properties: {
        enableFly: false,
        enablePan: false,
        focusPoint: new Vec3(0, 0.575, 0),
        zoomRange: new Vec2(1, 5)
    }
});
camera.script.create(CameraFrame, {
    properties: {
        vignette: {
            enabled: true,
            color: Color.BLACK,
            curvature: 0.5,
            intensity: 0.5,
            inner: 0.5,
            outer: 1
        }
    }
});
app.root.addChild(camera);

const assets = {
    bicycle: new Asset('gsplat', 'gsplat', { url: './assets/splats/bicycle.sog' })
};

await new Promise((resolve) => {
    new AssetListLoader(Object.values(assets), app.assets).load(resolve);
});

app.start();

data.on('renderer:set', () => {
    app.scene.gsplat.renderer = data.get('renderer');
    const current = app.scene.gsplat.currentRenderer;
    if (current !== data.get('renderer')) {
        setTimeout(() => data.set('renderer', current), 0);
    }
});
data.set('renderer', GSPLAT_RENDERER_AUTO);

// Create the bicycle gsplat
const bicycle = new Entity('Bicycle');
bicycle.addComponent('gsplat', {
    asset: assets.bicycle
});
bicycle.setLocalEulerAngles(0, 0, 180);
app.root.addChild(bicycle);

const koreanFont = new FontFace('PlayCanvas Annotation Korean', "url('./assets/fonts/NotoSansKR.woff2')", { weight: '100 900' });
document.fonts.add(koreanFont);
await koreanFont.load().catch(() => null);
const koreanStyle = document.createElement('style');
koreanStyle.textContent = `body .pc-annotation { font-family: 'PlayCanvas Annotation Korean', sans-serif; word-break: keep-all; }`;
document.head.appendChild(koreanStyle);
app.on('destroy', () => {
    document.fonts.delete(koreanFont);
    koreanStyle.remove();
});

// Add annotation manager to the bicycle entity
bicycle.addComponent('script');
const manager = bicycle.script.create(AnnotationManager);

// Set default values for controls
data.set('data', {
    hotspotSize: 25,
    hotspotColor: [0.8, 0.8, 0.8],
    hoverColor: [1, 0.4, 0],
    opacity: 1,
    behindOpacity: 0.25
});

// Handle control changes - update the manager directly
data.on('*:set', (/** @type {string} */ path, /** @type {any} */ value) => {
    const prop = path.split('.')[1];
    if (prop === 'hotspotSize') {
        manager.hotspotSize = value;
    } else if (prop === 'hotspotColor' || prop === 'hoverColor') {
        manager[prop] = new Color(value[0], value[1], value[2]);
    } else if (prop === 'opacity') {
        manager.opacity = value;
    } else if (prop === 'behindOpacity') {
        manager.behindOpacity = value;
    }
});

// Create annotations at specific locations (positions are local to the bicycle entity)
const annotations = [
    {
        pos: [0, -0.6, -0.86],
        name: 'Smooth-Rolling Tires',
        title: '부드럽게 구르는 타이어',
        text: '넓고 튼튼한 타이어가 노면의 진동을 흡수해 부드럽게 구릅니다. 승차감과 접지력, 주행 효율의 균형을 잡아 줍니다.'
    },
    {
        pos: [0, -0.88, -0.49],
        name: 'Front Lighting System',
        title: '전조등',
        text: '기본 장착된 전조등이 어두운 곳에서 시야를 밝히고 주변에서 자전거를 쉽게 알아볼 수 있게 해 줍니다.'
    },
    {
        pos: [0, -1.13, -0.31],
        name: 'Upright Handlebar Position',
        title: '상체를 세울 수 있는 핸들바',
        text: '높은 핸들바 덕분에 상체를 세우고 탈 수 있어 허리, 어깨, 손목의 부담이 줄어듭니다.'
    },
    {
        pos: [0, -0.656, -0.048],
        name: 'Step-Through Frame',
        title: '타고 내리기 편한 낮은 프레임',
        text: '낮은 프레임은 발을 넘기기 쉬워 출퇴근이나 일상 주행에 편합니다.'
    },
    {
        pos: [-0.07, -0.391, 0.181],
        name: 'Chain Guard',
        title: '체인 가드',
        text: '체인을 감싸 옷이 끼거나 기름이 묻는 것을 막고, 관리 부담을 줄여 줍니다.'
    },
    {
        pos: [-0.062, -0.748, 0.234],
        name: 'Adjustable Seat Height',
        title: '높이 조절식 안장',
        text: '주행 방식이나 자세에 맞춰 안장 높이를 쉽게 조절할 수 있어 편안하게 조작할 수 있습니다.'
    },
    {
        pos: [0, -1.0, 0.309],
        name: 'Ergonomic Saddle',
        title: '인체공학적 안장',
        text: '넓고 쿠션이 있는 안장이 몸을 받쳐 주어 오래 타도 편안합니다.'
    },
    {
        pos: [0, -0.58, 0.416],
        name: 'Reliable Braking System',
        title: '안정적인 제동 장치',
        text: '브레이크가 꾸준한 제동력을 내므로 교통량이 많은 곳이나 내리막, 날씨가 변하는 상황에서도 안심하고 탈 수 있습니다.'
    },
    {
        pos: [0, -0.78, 0.596],
        name: 'Rear Cargo Rack',
        title: '뒤쪽 짐받이',
        text: '튼튼한 짐받이에 가방이나 장 본 물건을 실을 수 있어 출퇴근이나 일상 용무에 쓰기 좋습니다.'
    },
    {
        pos: [0, -0.701, 0.816],
        name: 'Full Coverage Fenders',
        title: '바퀴를 넓게 감싸는 흙받이',
        text: '앞뒤 흙받이가 물과 흙이 튀는 것을 줄여 젖은 길에서도 옷을 깨끗하게 유지합니다.'
    }
];

annotations.forEach(({ pos, name, title, text }, index) => {
    const annotation = new Entity(name);
    annotation.setLocalPosition(pos[0], pos[1], pos[2]);
    annotation.addComponent('script');
    annotation.script.create(Annotation, {
        properties: {
            label: String(index + 1),
            title,
            text
        }
    });
    bicycle.addChild(annotation);
});
