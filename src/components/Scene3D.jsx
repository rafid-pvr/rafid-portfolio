import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';

function Knot() {
  const ref = useRef();
  const wire = useRef();
  useFrame((state, dt) => {
    const { x, y } = state.pointer;
    ref.current.rotation.x += dt * 0.12 + (y * 0.4 - ref.current.rotation.x) * 0.02;
    ref.current.rotation.y += dt * 0.18 + (x * 0.6 - ref.current.rotation.y) * 0.02;
    wire.current.rotation.set(-ref.current.rotation.x, -ref.current.rotation.y * 1.4, 0);
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.12;
    wire.current.position.y = ref.current.position.y;
  });
  return (
    <group position={[2.1, 0.55, -1]}>
      <mesh ref={ref}>
        <icosahedronGeometry args={[1.9, 1]} />
        <meshBasicMaterial color="#C9A45C" wireframe transparent opacity={0.28} />
      </mesh>
      <mesh ref={wire} scale={0.62}>
        <icosahedronGeometry args={[1.9, 0]} />
        <meshBasicMaterial color="#3f7a64" wireframe transparent opacity={0.45} />
      </mesh>
    </group>
  );
}

function Dust() {
  const ref = useRef();
  const count = 260;
  const pos = new Float32Array(count * 3).map(() => (Math.random() - 0.5) * 12);
  useFrame((_, dt) => { ref.current.rotation.y += dt * 0.02; });
  return (
    <points ref={ref}>
      <bufferGeometry><bufferAttribute attach="attributes-position" count={count} array={pos} itemSize={3} /></bufferGeometry>
      <pointsMaterial size={0.02} color="#F3EEE3" transparent opacity={0.5} />
    </points>
  );
}

export default function Scene3D() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.3} />
      <directionalLight position={[3, 4, 5]} intensity={2.2} color="#F3EEE3" />
      <pointLight position={[-4, -2, 2]} intensity={30} color="#C9A45C" />
      <Knot />
      <Dust />
    </Canvas>
  );
}
