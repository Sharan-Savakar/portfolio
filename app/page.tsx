import Image from "next/image";
import styles from "./page.module.css";

import LetterGlitch from "@/components/LetterGlitch";
import Shuffle from "@/components/Shuffle";

export default function Home() {
  return (
    <>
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
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "flex-start",
            paddingTop: "10vh",
            paddingLeft: "3vw",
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
            className="font-display text-white"
            style={{ fontSize: "3rem" }}
          />
        </div>

        {/* Fade the bottom of the background into black, so the change to the next section is gentle. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-1/3"
          style={{ background: "linear-gradient(to bottom, rgba(0, 0, 0, 0), #000000)" }}
        />

        {/* Scroll hint: a decorative arrow that gently bounces. It isn't clickable. */}
        <div
          aria-hidden="true"
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce text-white"
        >
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </div>
      </div>

      <section
        id="education"
        className="flex flex-col items-center bg-black py-10 text-white"
      >
        <h2 className="font-display text-4xl underline underline-offset-8">Education</h2>
        <div style={{ padding: "2.5rem", alignSelf: "flex-start", width: "100%" }}>

          <div style={{ display: "flex", alignItems: "center", gap: "2rem", paddingTop: "2.5rem", paddingRight: "2.5rem", paddingBottom: "2.5rem", paddingLeft: "5vw" }}>
            <Image
              src="/BITS_Pilani-Logo.png"
              alt="BITS Pilani logo"
              width={130}
              height={130}
            />
            <div>
              <p className="font-fira text-3xl">BITS Pilani, Pilani</p>
              <p className="font-fira text-2xl text-neutral">B.E Computer Science + MSc Chemistry</p>
              <p className="font-fira text-lg text-[#C7C7C7]">AUG 2024 - 2029</p>
            </div>
            <div className="flex-1">
              <p className="font-fira text-lg">Data Structures, Efficient Algorithms, Operating Systems, Computer Security, Database Systems, Information Devices and Systems, Programming Languages and Compilers, Artificial Intelligence</p>
            </div>
          </div>


        </div>
      </section>

      <section
        id="experience"
        className="flex flex-col items-center bg-black py-10 text-white"
      >
        <h2 className="font-display text-4xl underline underline-offset-8">Work Experience</h2>
        <div style={{ padding: "2.5rem", alignSelf: "flex-start", width: "100%" }}>

          <div style={{ display: "flex", alignItems: "center", gap: "2rem", paddingTop: "2.5rem", paddingRight: "2.5rem", paddingBottom: "2.5rem", paddingLeft: "5vw" }}>
            <Image
              src="/onfinance-ai-logo.png"
              alt="OnFinance AI logo"
              width={358}
              height={64}
              style={{ backgroundColor: "#d8d8d8", borderRadius: "12px" }}
            />
            <div>
              <p className="font-fira text-3xl">AI Engineer</p>
              <p className="font-fira text-lg text-[#C7C7C7]">[MAY 2026 - JULY 2026]</p>
            </div>
            <div className="flex-1">
              <p className="font-fira text-lg">Built a text-to-UML generator. [Filler: describe your responsibilities, the tools you used and the results.]</p>
            </div>
          </div>


        </div>
      </section>
    </>
  );
}
