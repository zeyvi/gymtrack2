import { WebGLRenderer, Scene, Group, OrthographicCamera, Box3, Vector3, PMREMGenerator, ACESFilmicToneMapping } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const renderer = new WebGLRenderer({ alpha:true, antialias:true });
renderer.toneMapping = ACESFilmicToneMapping;
renderer.toneMappingExposure = .84;
const scene = new Scene();
const studio = new RoomEnvironment();
const pmrem = new PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(studio,.04).texture;
studio.dispose();
pmrem.dispose();

const camera = new OrthographicCamera(-1,1,1,-1,.1,20);
camera.position.z = 5;
const stand = new Group();
scene.add(stand);
const loader = new GLTFLoader();
const assets = new Map();

export function loadModel(kind){
  if (!assets.has(kind)) {
    const url = new URL(`./assets/models/gymtrack-${kind}-v2.glb`,import.meta.url);
    assets.set(kind,loader.loadAsync(url.href).then(({scene:model}) => {
      const bounds = new Box3().setFromObject(model);
      const center = bounds.getCenter(new Vector3());
      const size = bounds.getSize(new Vector3());
      const scale = 1.74 / Math.max(size.x,size.y,size.z);
      model.position.sub(center);
      const mount = new Group();
      mount.add(model);
      mount.scale.setScalar(scale);
      return mount;
    }));
  }
  return assets.get(kind);
}

export function paintModel(canvas, model, turn, tilt, kind){
  if (renderer.getContext().isContextLost()) return false;
  const {width,height} = canvas;
  if (renderer.domElement.width!==width || renderer.domElement.height!==height) {
    renderer.setSize(width,height,false);
    camera.left = -width/height;
    camera.right = width/height;
    camera.updateProjectionMatrix();
  }
  stand.clear();
  stand.add(model);
  // Blender's Z points along the equipment's axis, exported as glTF's Y.
  model.rotation.set(Math.PI/2+tilt,0,kind==='dumbbell' ? -.28 : 0);
  stand.rotation.set(0,turn,kind==='dumbbell' ? .74 : 0);
  renderer.render(scene,camera);
  const ctx=canvas.getContext('2d');
  ctx.clearRect(0,0,width,height);
  ctx.drawImage(renderer.domElement,0,0);
  return true;
}
