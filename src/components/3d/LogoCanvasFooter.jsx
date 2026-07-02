import { Canvas } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { Model } from "./Model";

export const LogoCanvasFooter = () => (
  <Canvas
    gl={{ antialias: false, preserveDrawingBuffer: false }}
    className="w-full h-full"
  >
    <Environment files="https://dl.polyhaven.org/file/ph-assets/HDRIs/exr/1k/studio_small_03_1k.exr" />
    <directionalLight color="white" position={[0, 0, 0]} intensity={70.5} />
    <ambientLight intensity={0.5} />
    <directionalLight color="white" position={[-5, 0, -5]} intensity={70.5} />
    <directionalLight color="white" position={[0, 1, 0]} intensity={70.5} />
    <Model
      position={[0, 0.3, 0]}
      rotation={[4.5, 0.7, 2.3]}
      scale={50}
      enableRotatingEffect={true}
    />
  </Canvas>
);

export default LogoCanvasFooter;
