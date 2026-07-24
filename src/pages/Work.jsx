import { Canvas } from "@react-three/fiber";
import WorksSection from "../sections/Works";
import BuildingModel from "../components/BuildingModel";
import { usePageTitle } from "../hooks/usePageTitle";
import { Suspense } from 'react'
import { Environment } from '@react-three/drei'

const Work = () => {
  usePageTitle("Work");
  return (
    <div className="relative pt-24">
      <div className="absolute z-10 hidden w-48 h-48 pointer-events-none right-6 top-24 lg:block xl:h-64 xl:w-64">
        <Canvas camera={{ position: [3, 2, 4], fov: 35 }}>
          <ambientLight intensity={0.7} />
          <directionalLight position={[3, 5, 2]} intensity={1} />
          <BuildingModel scale={0.85} float={false} />
        </Canvas>
      </div>
      <WorksSection
        withScrollTrigger={false}
        subTitle="A practice built one site at a time"
        title="Work"
        text={`Selected projects spanning residential,
    cultural, and civic work
    across East Africa.`}
      />
    </div>
  );
};

export default Work;
