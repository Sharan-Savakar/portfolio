import Image from "next/image";
import styles from "./page.module.css";

import LetterGlitch from "@/components/LetterGlitch";
import Shuffle from "@/components/Shuffle";

export default function Home() {
  return (
    <div style={{ width: "100%", height: "100vh", position: "relative" }}>
      <LetterGlitch
        glitchColors={["#5d5d5d", "#61dca3"]}
        glitchAmount={0.5}
        speed={0.5}
        flow={0.5}
        clickEffect="tear"
        baseColor="#6a6a6a"
        fontSize={14}
        spacing={0.6}
        density={0.9}
        baseOpacity={0.16}
        smooth
        edgeFade={0}
        centerFade={0}
        interactive
        cursorRadius={140}
        intro
        lightMode={false}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-start",
          paddingLeft: "8vw",
          zIndex: 1,
        }}
      >
        <Shuffle
          text="Sharan Savakar"
          effect="slide"
          shuffleDirection="right"
          duration={1.05}
          animationMode="evenodd"
          shuffleTimes={1}
          ease="power3.out"
          stagger={0.03}
          threshold={0.1}
          triggerOnce={true}
          triggerOnHover
          hoverRadius={40}
          motionBlur={false}
          respectReducedMotion={true}
          maxDelay={0}
          scrambleCharset=""
          loop={false}
          loopDelay={0}
          className="text-white"
          style={{ fontSize: "3.75rem" }}
        />
      </div>
    </div>
  );
}