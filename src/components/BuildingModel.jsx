import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Edges, Float } from "@react-three/drei";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

// A small stepped massing study — a plinth, a mid-rise block, and a
// set-back upper volume, the way an architect would block out a
// concept before any facade detail exists. Pure primitives, so it
// needs no external model file.
const VOLUMES = [
  { size: [1.3, 0.28, 1.3], pos: [0, -0.8, 0] },
  { size: [0.95, 0.3, 0.95], pos: [-0.02, -0.5, 0.02] },
  { size: [0.95, 0.48, 0.65], pos: [-0.18, -0.02, -0.08] },
  { size: [0.52, 0.75, 0.52], pos: [0.28, 0.52, 0.1] },
  { size: [0.3, 0.25, 0.3], pos: [0.28, 1.02, 0.1] },
];

const BuildingModel = ({
  scale = 1,
  accent = "#cfa355",
  baseColor = "#15130f",
  float = true,
  ...props
}) => {
  const group = useRef(null);
  const blockRefs = useRef([]);

  // Pop the volumes in with a staggered scale-up, like a massing
  // model being assembled block by block.
  useGSAP(() => {
    blockRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      gsap.fromTo(
        mesh.scale,
        { x: 0.001, y: 0.001, z: 0.001 },
        {
          x: 1,
          y: 1,
          z: 1,
          duration: 0.9,
          delay: 0.2 + i * 0.12,
          ease: "back.out(1.6)",
        }
      );
    });
  }, []);

  // Slow ambient turntable rotation plus a gentle tilt toward the
  // pointer, so the model still feels alive on pages with no scroll
  // animation tied to it.
  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.12;
    const targetTiltX = state.pointer.y * 0.12;
    const targetTiltZ = -state.pointer.x * 0.12;
    group.current.rotation.x +=
      (targetTiltX - group.current.rotation.x) * 0.04;
    group.current.rotation.z +=
      (targetTiltZ - group.current.rotation.z) * 0.04;
  });

  const content = (
    <group ref={group} scale={scale} {...props}>
      {VOLUMES.map((v, i) => (
        <mesh key={i} ref={(el) => (blockRefs.current[i] = el)} position={v.pos}>
          <boxGeometry args={v.size} />
          <meshStandardMaterial color={baseColor} metalness={0.35} roughness={0.55} />
          <Edges threshold={15} color={accent} />
        </mesh>
      ))}
    </group>
  );

  return float ? (
    <Float speed={1.1} rotationIntensity={0.12} floatIntensity={0.5}>
      {content}
    </Float>
  ) : (
    content
  );
};

export default BuildingModel;
