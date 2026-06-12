"use client";
import { Canvas, useFrame } from "@react-three/fiber";

import { useGLTF } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Mesh } from "three";
import MixerGear from "./MixerGear";
import { Libre_Baskerville } from "next/font/google";

const d = Libre_Baskerville({
  variable: "--font-Lib_Bask",
  weight: ["500", "400", "600", "700"],
});

function Coffee() {
  const meshRef = useRef<Mesh>(null);
  const [turn, setTurn] = useState(false);
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005 * (turn ? 1 : -1);

      if (meshRef.current.rotation.y <= -2.64) {
        setTurn(true);
      } else if (meshRef.current.rotation.y >= -0.5) {
        setTurn(false);
      }
    }
  });

  const gltf = useGLTF("/Coffee.glb", true);
  const clonedScene = useMemo(() => gltf.scene.clone(), [gltf.scene]);
  return (
    <group
      position={[0, 0, -3]}
      ref={meshRef}
      rotation={[0, -1, 0]}
      scale={0.8}
    >
      {" "}
      <primitive object={clonedScene} />
    </group>
  );
}

export default function Home() {
  const [first, setFirst] = useState("");
  const [second, setSecond] = useState("");
  const [page, setPage] = useState(1);
  const [progress, setProg] = useState(0);
  const pF2 = progress > 200 ? 100 : progress - 100 < 0 ? 0 : progress - 100;
  const pF3 = progress > 240 ? progress - 240 : 0;
 
  const t = pF2 > 80 ? "top-[-100px]" : "";

  useEffect(function () {
    setFirst("firstt");
    setSecond("secondd");
    let d = setInterval(() => {
      if (Math.floor(outerHeight) < scrollY) {
        setPage(3);
      } else if (Math.floor(outerHeight * 0.5) < scrollY) {
        setPage(2);
      } else {
        setPage(1);
      }
      setProg(Math.ceil(100 * 2 * (scrollY / innerHeight) + 30));
    }, 70);
    return () => {
      clearInterval(d);
    };
  });

  return (
    <>
      <header
        className={
          "flex justify-center transition-all duration-300 w-full top-5 drop-shadow-xl drop-shadow-[#3b3b3b] fixed z-50 " +
          t
        }
      >
        <nav className="w-[50%] h-14  rounded-3xl bg-[#ffffff] border border-[#5BB8D410] flex justify-between items-center text-[#1A6E8E] text-[16px] font-bold leading-7 p-[0px_48px]">
          <span className="font-Montserrat">
            <span className="font-extrabold">3</span>D Workshop
          </span>
          <div className="flex h-full gap-9 items-center">
            <Link
              href={"/#"}
              className=" text-[#125772] text-[14px] font-thin leading-5 hover:scale-110 transition-all cursor-pointer active:scale-95 "
            >
              About
            </Link>
            <Link
              href={"/#"}
              className="text-[#125772] text-[14px] font-thin leading-5 hover:scale-110 transition-all cursor-pointer active:scale-95"
            >
              Order
            </Link>
            <Link
              href={"/#"}
              className="text-[#125772] text-[14px] font-thin leading-5 hover:scale-110 transition-all cursor-pointer active:scale-95"
            >
              Exapmles
            </Link>
            <Link
              href={"/#"}
              className="text-[#125772] text-[14px] font-thin leading-5 hover:scale-110 transition-all cursor-pointer active:scale-95"
            >
              Reach us
            </Link>
          </div>
        </nav>
      </header>
      <main className={`${d.className}`}>
        <section className="h-screen bg-[#222222] relative flex justify-center items-center ">
          <div className={"size-140 bottom-0 -left-100 absolute " + first}>
            <Canvas>
              <ambientLight intensity={0.5} />

              <directionalLight
                position={[10, 10, 10]}
                intensity={1}
                color={"#FFF"}
              />

              <MixerGear rotation={1.6} defposition={[-10, -10, -47]} />
            </Canvas>
          </div>
          <div className={"size-140 top-20 -right-100 absolute " + second}>
            <Canvas>
              <ambientLight intensity={0.5} />

              <directionalLight
                position={[-10, -10, 10]}
                intensity={1}
                color={"#FFF"}
              />

              <MixerGear rotation={1.6} defposition={[10, 10, -55]} />
            </Canvas>
          </div>
          <p className="text-white text-[40px] tracking-wider opacity-0 font-bold texttt ">
            Turn your ideas into reality
          </p>
          <p className="text-white duration-300 tracking-wider text-[60px] absolute opacity-0 blur-3xl texttt transition-all font-extrabold hover:text-[#54cfff]">
            Turn your ideas into reality
          </p>
          <button className="bottom-27  opacity-0 texttt right-20 absolute text-[#44b0db] font-bold tracking-tight hover:scale-110 transition-all cursor-pointer active:scale-95 p-[20px_40px] bg-[#12577210] border-2 border-[#125772] rounded-2xl">
            Order now
          </button>
        </section>
        <section className="h-screen bg-[#222] grid-cols-2 grid justify-center">
          <div
            className="absolute ddd z-40"
            style={{ opacity: pF2 / 100 }}
          ></div>
          <div
            style={{ opacity: pF2 / 100 }}
            className="w-100 h-[80%] inline-block justify-self-center self-end"
          >
            <Canvas>
              <ambientLight intensity={0.5} />

              <directionalLight
                position={[10, 0, 5]}
                intensity={3}
                color={"#125772"}
              />

              <directionalLight
                position={[0.5, 10, 1]}
                intensity={1}
                color={"#FFF"}
              />
              <directionalLight
                position={[5, 5, 5]}
                intensity={0.5}
                color={"#FFF"}
              />
              <directionalLight
                position={[-5, -5, 0]}
                intensity={0.4}
                color={"#FFFFFF"}
              />
              <Coffee />
              {/* <OrbitControls /> */}
            </Canvas>
          </div>
          <div className=" flex flex-col justify-center items-start">
            <p
              style={{ opacity: pF2 / 100 }}
              className="text-[#ffffff] tracking-widest text-5xl mb-6"
            >
              Lorem
            </p>
            <p
              style={{ opacity: pF2 / 100 }}
              className={
                " w-[70%] text-[#ffffff] leading-7 tracking-widest font-thin text-[13px] "
              }
            >
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Neque
              molestiae deserunt eius, tenetur nam quos quidem quia adipisci ex
              illo quasi voluptates facilis consectetur modi beatae molestias,
              vel totam? Minima! Lorem ipsum dolor sit amet consectetur
              adipisicing elit. Sunt similique distinctio temporibus nisi rerum
              impedit, atque corrupti laboriosam alias sit recusandae, esse
              tenetur maxime. Minima ex dignissimos
            </p>
          </div>
        </section>
        <section className="h-screen bg-[#222] flex flex-col items-center relative overflow-hidden">
          <p
            style={{
              opacity: pF3 / 100,
            }}
            className="text-white text-[40px] tracking-wider font-bold"
          >
            Our best works
          </p>
          <div className="w-[80%] h-170 grid grid-cols-3 grid-rows-2 gap-7 mt-[50px] relative z-40">
            <div
              style={{
                opacity: pF3 / 100,
              }}
              className={
                "bg-[#d8d8d8] rounded-2xl relative duration-300 overflow-hidden transition-all scale-95 hover:scale-105 hover:bg-[#ebebeb] " +
                (pF3 > 85 ? "scale-100" : "")
              }
            ></div>
            <div
              style={{
                opacity: (pF3 - 10) / 100,
              }}
              className={
                "bg-[#d8d8d8] rounded-2xl relative duration-300 overflow-hidden transition-all scale-95 hover:scale-105 hover:bg-[#ebebeb] " +
                (pF3 > 95 ? "scale-100" : "")
              }
            ></div>
            <div
              style={{
                opacity: (pF3 - 20) / 100,
              }}
              className={
                "bg-[#d8d8d8] rounded-2xl relative duration-300 overflow-hidden transition-all scale-95 hover:scale-105 hover:bg-[#ebebeb] " +
                (pF3 > 105 ? "scale-100" : "")
              }
            ></div>
            <div
              style={{
                opacity: (pF3 - 30) / 100,
              }}
              className={
                "bg-[#d8d8d8] rounded-2xl relative duration-300 overflow-hidden transition-all scale-95 hover:scale-105 hover:bg-[#ebebeb] " +
                (pF3 > 115 ? "scale-100" : "")
              }
            ></div>
            <div
              style={{
                opacity: (pF3 - 40) / 100,
              }}
              className={
                "bg-[#d8d8d8] rounded-2xl relative  duration-300 overflow-hidden transition-all scale-95 hover:scale-105 hover:bg-[#ebebeb] " +
                (pF3 > 125 ? "scale-100" : "")
              }
            ></div>
            <div
              style={{
                opacity: (pF3 - 50) / 100,
              }}
              className={
                "bg-[#d8d8d8] rounded-2xl relative duration-300 overflow-hidden transition-all scale-95 hover:scale-105 hover:bg-[#ebebeb] " +
                (pF3 > 135 ? "scale-100" : "")
              }
            ></div>
          </div>
          <div
            className="absolute bg-[#1d8ab6] blur-[100px] w-[110%] bottom-0 h-10 z-40  "
            style={{ opacity: (pF3 - 80) / 100 }}
          >
            asdsadasdasd
          </div>
        </section>
      </main>
    </>
  );
}
