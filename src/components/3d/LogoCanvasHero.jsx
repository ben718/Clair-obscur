import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { Model } from "./Model";

export const LogoCanvasHero = () => (
  <Canvas gl={{ antialias: false, preserveDrawingBuffer: false }}>
    <Environment files="https://dl.polyhaven.org/file/ph-assets/HDRIs/exr/1k/studio_small_03_1k.exr" />
    <ambientLight intensity={0.5} />
    <directionalLight color="white" position={[-15, 0, -5]} intensity={7.5} />
    <directionalLight color="white" position={[0.5, -7.5, 2.5]} intensity={7.5} />
    <Model
      position={[0, 2, 0]}
      rotation={[0, -0.65, 0.5]}
      enableFloatingEffect={false}
      enableRotatingEffect={false}
      enableScrollEffect={true}
    />
  </Canvas>
);

export default LogoCanvasHero;
