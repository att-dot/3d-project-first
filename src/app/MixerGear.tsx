import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, useState } from "react";
import { Group } from "three";

export default function MixerGear({
  rotation = 0,
  position = [0, 0, -35],
  defposition = [0, 0, 0],
}: {
  rotation?: number;
  position?: [number, number, number];
  defposition?: [number, number, number];
}) {
  const meshRef = useRef<Group>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [spinSpeedx, setSpinSpeedx] = useState(0);
//   const [reachedItsPlace, setReachedItsPlace] = useState(false);
    if(isHovered){
        
    }
  useFrame(() => {
    if (meshRef.current) {
      const targetSpeed = isHovered ? 0.01 : 0;
      setSpinSpeedx((prev) => prev + (targetSpeed - prev) * 0.01);

      if (isHovered) {
        meshRef.current.rotation.y += spinSpeedx;
      } else {
        meshRef.current.rotation.y += spinSpeedx;
      }
    //   if (!reachedItsPlace) {
    //     meshRef.current.position.setX(
    //       meshRef.current.position.x +
    //         gettingcloser(meshRef.current.position.x, position[0]),
    //     );
    //     meshRef.current.position.setY(
    //       meshRef.current.position.y +
    //         gettingcloser(meshRef.current.position.y, position[1]),
    //     );
    //     meshRef.current.position.setZ(
    //       meshRef.current.position.z +
    //         gettingcloser(meshRef.current.position.z, position[2]),
    //     );
    //   }

      meshRef.current.rotation.x = rotation;
    }
  });

  const gltf = useGLTF("/MixerGear.glb", true);
  const clonedScene = useMemo(() => gltf.scene.clone(), [gltf.scene]);
  return (
    <group
      position={defposition}
      ref={meshRef}
      rotation={[0, -1, 0]}
      scale={0.8}
      onPointerOver={() => setIsHovered(true)}
      onPointerOut={() => setIsHovered(false)}
    >
      {" "}
      <primitive object={clonedScene} />
    </group>
  );
}

