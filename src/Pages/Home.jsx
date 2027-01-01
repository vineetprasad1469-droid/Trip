import { MotionConfig } from "motion/react";
import Navbar from "../Component/Navbar";
import AtlasSection from "../Component/AtlasSection";

import HomeFooter from "../Component/HomeFooter";
import PackageSection from "../Component/PackageSection";

import Loader from "../Component/Loader";
import Reveal from "../Component/Reveal";

const Home = () => {
  return (
    <MotionConfig reducedMotion="user">
    <div>
    <Loader/>
    <Navbar/>
    <Reveal id="experience"><AtlasSection/></Reveal>
    <Reveal id="services"><PackageSection/></Reveal>
    <div id="contacts"><HomeFooter/></div>
    </div>
    </MotionConfig>
  )
}

export default Home