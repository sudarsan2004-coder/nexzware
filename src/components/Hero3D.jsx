import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, Text3D, Center, Environment } from "@react-three/drei";

function Cube() {
  return (
    <Float speed={2.2} rotationIntensity={1.2} floatIntensity={1.5}>
      <mesh rotation={[0.5, 0.7, 0]}>
        <boxGeometry args={[2.5, 2.5, 2.5]} />
        <meshStandardMaterial color="#075CFF" metalness={0.55} roughness={0.18} />
      </mesh>
    </Float>
  );
}

function FloatingIcon({ position, color }) {
  return (
    <Float speed={2} floatIntensity={2}>
      <mesh position={position}>
        <sphereGeometry args={[0.22, 32, 32]} />
        <meshStandardMaterial color={color} metalness={0.3} roughness={0.25} />
      </mesh>
    </Float>
  );
}

export default function Hero3D() {
  return (
    <div className="hero3d">
      <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
        <ambientLight intensity={1.4} />
        <directionalLight position={[4, 4, 5]} intensity={2.2} />
        <Cube />
        <FloatingIcon position={[-2.5, 1.8, 0]} color="#6d5dfc" />
        <FloatingIcon position={[2.7, 1.3, 0]} color="#00a3ff" />
        <FloatingIcon position={[-2.2, -1.6, 0]} color="#0447d8" />
        <FloatingIcon position={[2.2, -1.9, 0]} color="#6a35ff" />
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={2.5} />
        <Environment preset="city" />
      </Canvas>
      <div className="orbitRing ring1"></div>
      <div className="orbitRing ring2"></div>
    </div>
  );
}
