// The wheel rims, contacts, axle and dial faces share one local Y axis.
// Moving the wheels along that axis gives a continuous assembled-to-exploded view.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const tau = Math.PI * 2;
const count = 4;

function dialTexture() {
  const plate = document.createElement("canvas");
  plate.width = plate.height = 768;
  const ctx = plate.getContext("2d")!;
  const c = plate.width / 2;
  ctx.translate(c, c);
  ctx.fillStyle = "#31332f";
  ctx.beginPath();
  ctx.arc(0, 0, c, 0, tau);
  ctx.arc(0, 0, c * .32, 0, tau, true);
  ctx.fill();

  for (const radius of [.35, .56, .61, .93, .97]) {
    ctx.beginPath();
    ctx.arc(0, 0, c * radius, 0, tau);
    ctx.strokeStyle = "#b8aa8b";
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  ctx.fillStyle = "#eee3c8";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = '38px monospace';
  for (let i = 0; i < 100; i++) {
    ctx.save();
    ctx.rotate(tau * i / 100);
    ctx.fillRect(-1, -c * .92, i % 5 === 0 ? 3 : 1.5, i % 5 === 0 ? 17 : 8);
    if (i % 5 === 0) ctx.fillText(String(i).padStart(2,"0"), 0, -c * .765);
    ctx.restore();
  }
  const texture = new THREE.CanvasTexture(plate);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createRotor(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setClearColor(0, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  const scene = new THREE.Scene();
  const studio = new RoomEnvironment();
  const generator = new THREE.PMREMGenerator(renderer);
  const reflections = generator.fromScene(studio, .025);
  scene.environment = reflections.texture;
  studio.dispose();
  generator.dispose();

  const camera = new THREE.OrthographicCamera(-3, 3, 2, -2, .1, 35);
  camera.position.set(0, 0, 12);
  const drum = new THREE.Group();
  scene.add(drum);
  const materials: THREE.Material[] = [];
  const shapes = new Set<THREE.BufferGeometry>();
  function metal(color: number, roughness: number) {
    const mat = new THREE.MeshStandardMaterial({color, roughness, metalness: .91});
    materials.push(mat);
    return mat;
  }
  const brass = metal(0xab8250, .33);
  const steel = metal(0xb6bab6, .28);
  const dark = metal(0x353734, .36);
  const texture = dialTexture();
  const face = new THREE.MeshStandardMaterial({ map: texture, alphaTest: .6, roughness: .41, metalness: .6, side: THREE.DoubleSide });
  materials.push(face);
  function mesh(parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material, y = 0) {
    shapes.add(geometry);
    const part = new THREE.Mesh(geometry, material);
    part.position.y = y;
    parent.add(part);
    return part;
  }
  // Revolve a bevelled annular profile. Alternating radii cut the fine grip
  // teeth into the outer edge, leaving a real bore through each wheel.
  function ring(radius: number, depth: number, bore: number, toothed = false) {
    const bevel = Math.min(.032, depth / 4);
    const h = depth / 2;
    const coords = [[bore,-h],[bore,-h+bevel],[bore,h-bevel],[bore+bevel,h],
      [radius-bevel,h],[radius,h-bevel],[radius,-h+bevel],[radius-bevel,-h],[bore,-h]].reverse();
    const geometry = new THREE.LatheGeometry(coords.map(([x,y]) => new THREE.Vector2(x,y)), 256);
    if (toothed) {
      const pos = geometry.attributes.position;
      for (let i=0; i<pos.count; i++) {
        const segment = Math.floor(i / coords.length);
        if (segment % 4 === 0 && Math.hypot(pos.getX(i),pos.getZ(i)) > radius - .045) {
          pos.setXYZ(i, pos.getX(i)*.978, pos.getY(i), pos.getZ(i)*.978);
        }
      }
      geometry.computeVertexNormals();
    }
    return geometry;
  }
  const axle = mesh(drum, new THREE.CylinderGeometry(.18,.18,1,48), steel);
  const wheelShape = ring(1.04,.32,.23,true);
  const goldLip = ring(1.03,.055,.24);
  const hub = ring(.33,.18,.19);
  const faceShape = new THREE.PlaneGeometry(1.92,1.92);
  const contactShape = new THREE.CylinderGeometry(.044,.048,.06,12);
  shapes.add(contactShape);
  const wheels = Array.from({length:count}, (_,i) => {
    const wheel = new THREE.Group();
    drum.add(wheel);
    mesh(wheel,wheelShape,i % 2 === 0 ? steel : brass);
    mesh(wheel,goldLip,dark,-.163);
    mesh(wheel,hub,brass,.17);
    const dial = mesh(wheel,faceShape,face,.164);
    dial.rotation.x = -Math.PI / 2;
    const pins = new THREE.InstancedMesh(contactShape,brass,24);
    const placement = new THREE.Matrix4();
    for(let j=0; j<24; j++) {
      const a=tau*j/24;
      placement.makeTranslation(.47*Math.cos(a),.18,.47*Math.sin(a));
      pins.setMatrixAt(j,placement);
    }
    wheel.add(pins);
    return wheel;
  });
  const caps = [-1,1].map(() => {
    const cap = new THREE.Group();
    drum.add(cap);
    mesh(cap,ring(.45,.105,.15,true),brass);
    mesh(cap,ring(.36,.16,.14),steel);
    return cap;
  });
  const key = new THREE.DirectionalLight(0xffefd7,2);
  key.position.set(-3,4,6);
  scene.add(key);

  return {
    resize(width: number, height: number) {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1,1.6));
      renderer.setSize(width,height,false);
      const half = Math.max(1.72, 2.63 * height / width);
      camera.top=half; camera.bottom=-half;
      camera.right=half*width/height; camera.left=-camera.right;
      camera.updateProjectionMatrix();
    },
    render(progress: number) {
      const p = THREE.MathUtils.smoothstep(progress,0,1);
      const spacing = .40 + .52 * p;
      drum.rotation.order = "ZXY";
      drum.rotation.set(.57 + .20*p, -.30 + .29*p, .84 + .36*p);
      wheels.forEach((wheel,i) => {
        wheel.position.y = (i - (count-1)/2)*spacing;
        wheel.rotation.y = i*.37 + p*(i%2 ? 2.6 : -1.95);
      });
      const end = spacing*1.5+.36+.22*p;
      axle.scale.y=end*2+.24;
      caps.forEach((cap,i) => { cap.position.y = (i ? 1 : -1)*end; });
      renderer.render(scene,camera);
    },
    dispose() {
      shapes.forEach(shape=>shape.dispose());
      materials.forEach(material=>material.dispose());
      scene.traverse(object=>{ if(object instanceof THREE.InstancedMesh) object.dispose(); });
      texture.dispose(); reflections.dispose(); renderer.dispose();
    },
  };
}
