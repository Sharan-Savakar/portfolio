import Image from "next/image";
import styles from "./page.module.css";

import LetterGlitch from "@/components/LetterGlitch";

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
    </div>
  );
}