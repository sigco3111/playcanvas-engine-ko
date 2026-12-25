// @config
//
// 확산 투과는 잎사귀, 종이, 전등갓 같은 얇은 표면을 빛이 통과해 뒤에서 비출 때 밝게 보이게 합니다. 이 예제는 glTF의 [KHR_materials_diffuse_transmission](https://github.com/KhronosGroup/glTF/tree/main/extensions/2.0/Khronos/KHR_materials_diffuse_transmission) 확장 테스트 모델입니다. 방향성 광원이 카메라를 향하므로 사각형은 빛의 반대쪽에서 보입니다. 각 열에서 `diffuseTransmission`을 0부터 1까지 높입니다. 첫 행은 흰 빛을 통과시키고, 두 번째는 `diffuseTransmissionColor`로 물들입니다. 세 번째는 `diffuseTransmissionMap`의 줄무늬로 빛을 가리고, 네 번째는 `diffuseTransmissionColorMap`으로 색을 입힙니다.
//
//
// @credit
// title: Diffuse Transmission Test
// author: Eric Chadwick / Darmstadt Graphics Group GmbH
// source: https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/DiffuseTransmissionTest
// license: CC BY 4.0 (http://creativecommons.org/licenses/by/4.0/)

import {
    AppBase,
    AppOptions,
    Asset,
    AssetListLoader,
    CameraComponentSystem,
    Color,
    ContainerHandler,
    Entity,
    FILLMODE_FILL_WINDOW,
    Keyboard,
    LightComponentSystem,
    Mouse,
    RESOLUTION_AUTO,
    RenderComponentSystem,
    ScriptComponentSystem,
    ScriptHandler,
    TEXTURETYPE_RGBP,
    TONEMAP_NEUTRAL,
    TextureHandler,
    TouchDevice,
    Vec2,
    Vec3,
    createGraphicsDevice
} from 'playcanvas';
import { CameraControls } from 'playcanvas/scripts/esm/camera-controls.mjs';

import { deviceType } from 'examples/context';

const canvas = /** @type {HTMLCanvasElement} */ (document.getElementById('application-canvas'));
window.focus();

const assets = {
    envAtlas: new Asset(
        'env-atlas',
        'texture',
        { url: './assets/cubemaps/table-mountain-env-atlas.png' },
        { type: TEXTURETYPE_RGBP, mipmaps: false }
    ),
    model: new Asset('model', 'container', { url: './assets/models/DiffuseTransmissionTest.glb' })
};

const gfxOptions = {
    deviceTypes: [deviceType]
};

const device = await createGraphicsDevice(canvas, gfxOptions);
device.maxPixelRatio = Math.min(window.devicePixelRatio, 2);

const createOptions = new AppOptions();
createOptions.graphicsDevice = device;
createOptions.mouse = new Mouse(document.body);
createOptions.touch = new TouchDevice(document.body);
createOptions.keyboard = new Keyboard(document.body);

createOptions.componentSystems = [
    RenderComponentSystem,
    CameraComponentSystem,
    LightComponentSystem,
    ScriptComponentSystem
];
createOptions.resourceHandlers = [TextureHandler, ContainerHandler, ScriptHandler];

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

await new Promise((resolve) => {
    new AssetListLoader(Object.values(assets), app.assets).load(resolve);
});

app.start();

// The environment lights the side of the squares facing the camera, showing their base color
app.scene.envAtlas = assets.envAtlas.resource;
app.scene.skyboxMip = 1;

// Instantiate the test model. The lights of a glb are imported disabled, so enable the
// directional light of the model, which shines towards the camera
const modelEntity = assets.model.resource.instantiateRenderEntity();
modelEntity.findComponents('light').forEach((light) => {
    light.enabled = true;
});
app.root.addChild(modelEntity);

// Create a camera with camera controls, looking at the model straight from the front
const camera = new Entity();
camera.addComponent('camera', {
    clearColor: new Color(0.1, 0.1, 0.1),
    toneMapping: TONEMAP_NEUTRAL
});
camera.setLocalPosition(1.18, -1.57, 9.47);
camera.addComponent('script');
camera.script.create(CameraControls, {
    properties: {
        enableFly: false,
        focusPoint: new Vec3(1.18, -1.57, -0.25),
        pitchRange: new Vec2(-90, 90)
    }
});
app.root.addChild(camera);
