import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  CanvasTexture,
  Color,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  Shape,
  WebGLRenderer,
} from "three";
import { toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";

/**
 * Das X der Wortmarke als poliertes Metall. Wird erst nach dem Laden der Seite nachgeladen
 * (siehe XObjekt.tsx). Der Startwinkel entspricht dem Standbild public/images/qontex-x.webp,
 * deshalb ist der Wechsel vom Bild zum 3D-Objekt nicht zu sehen.
 */
export const START = 1.3;

/* Das X steht rechts der Kamera (wie im Bild auf der Seite). Aus diesem Blickwinkel spiegeln die
   Flächen blau statt weiß. */
const VERSATZ = 1.55;

/* Umriss: zwei Schrägen mit waagerechten Enden, wie das X in der breiten Archivo */
const UMRISS: Array<[number, number]> = [
  [-1.36, 1], [-0.62, 1], [0, 0.34], [0.62, 1], [1.36, 1], [0.42, 0],
  [1.36, -1], [0.62, -1], [0, -0.34], [-0.62, -1], [-1.36, -1], [-0.42, 0],
];

/* Lichtflächen im unsichtbaren Studio: Breite, Höhe, x, y, z, Farbe, Stärke.
   Nur ihre Spiegelung im Metall ist zu sehen. */
const LICHT: Array<[number, number, number, number, number, number, number]> = [
  [4, 11, -7, 1, 4, 0xffffff, 9],
  [2.2, 12, 7, 0, 3, 0x4cc9f0, 10],
  [12, 2, 0, 7.5, 2, 0xdff2ff, 9],
  [10, 2.4, 1, -7, 3, 0x1f66e0, 5],
  [1, 9, 2.6, 1, 9, 0xffffff, 8],
  [7, 7, -3, 0, -9, 0x2b86dc, 2],
  [16, 14, -5, 5, 11, 0x1d5f9e, 0.55],
  [9, 12, 8, -3, 9, 0x2f9fd6, 0.5],
];

function weicheKante() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 8;
  const k = c.getContext("2d")!;
  const v = k.createLinearGradient(0, 0, 256, 0);
  v.addColorStop(0, "#000");
  v.addColorStop(0.3, "#fff");
  v.addColorStop(0.7, "#fff");
  v.addColorStop(1, "#000");
  k.fillStyle = v;
  k.fillRect(0, 0, 256, 8);
  return new CanvasTexture(c);
}

export type XSzene = {
  zeichne: (winkel: number, mausX: number, mausY: number) => void;
  passeAn: (breite: number, hoehe: number) => void;
  raeumeAuf: () => void;
};

export function baueXSzene(canvas: HTMLCanvasElement): XSzene {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const studio = new Scene();
  studio.background = new Color(0x02050b);
  const kante = weicheKante();
  for (const [b, h, x, y, z, farbe, staerke] of LICHT) {
    const flaeche = new Mesh(
      new PlaneGeometry(b, h),
      new MeshBasicMaterial({
        map: kante,
        color: new Color(farbe).multiplyScalar(staerke),
        side: DoubleSide,
        blending: AdditiveBlending,
      }),
    );
    flaeche.position.set(x, y, z);
    flaeche.lookAt(0, 0, 0);
    studio.add(flaeche);
  }
  const pmrem = new PMREMGenerator(renderer);
  const spiegelung = pmrem.fromScene(studio, 0.01);

  const szene = new Scene();
  szene.environment = spiegelung.texture;
  const form = new Shape();
  UMRISS.forEach(([x, y], i) => (i ? form.lineTo(x, y) : form.moveTo(x, y)));
  form.closePath();
  const geometrie = toCreasedNormals(
    new ExtrudeGeometry(form, {
      depth: 0.2,
      bevelEnabled: true,
      bevelThickness: 0.2,
      bevelSize: 0.17,
      bevelOffset: -0.17,
      bevelSegments: 26,
    }),
    0.5,
  );
  geometrie.center();
  const metall = new MeshPhysicalMaterial({
    color: 0xa9c6e2,
    metalness: 1,
    roughness: 0.2,
    clearcoat: 0.6,
    clearcoatRoughness: 0.06,
    envMapIntensity: 1.2,
  });
  const halter = new Group();
  halter.add(new Mesh(geometrie, metall));
  halter.position.x = VERSATZ;
  szene.add(halter);

  const kamera = new PerspectiveCamera(24, 1.15, 0.1, 30);
  kamera.position.z = 8;

  return {
    zeichne(winkel, mausX, mausY) {
      halter.rotation.y = Math.sin(winkel) * 0.62 + mausX * 0.5;
      halter.rotation.x = Math.sin(winkel * 0.7) * 0.13 + mausY * 0.25;
      renderer.render(szene, kamera);
    },
    passeAn(breite, hoehe) {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.setSize(breite, hoehe, false);
      // Das X steht seitlich der Kamera, gezeigt wird nur der Ausschnitt um das X
      const proEinheit = hoehe / (2 * Math.tan((kamera.fov * Math.PI) / 360) * kamera.position.z);
      const ganz = breite + 2 * VERSATZ * proEinheit;
      kamera.aspect = ganz / hoehe;
      kamera.setViewOffset(ganz, hoehe, ganz - breite, 0, breite, hoehe);
    },
    raeumeAuf() {
      geometrie.dispose();
      metall.dispose();
      kante.dispose();
      spiegelung.dispose();
      pmrem.dispose();
      renderer.dispose();
    },
  };
}
