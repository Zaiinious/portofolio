"use client";

import Squares from '../components/Squares';
import TextPressure from '../components/TextPressure';
import ScrollVelocity from '../components/ScrollVelocity';
import BlurText from "../components/BlurText";
import TextType from './../components/TextType';
import ProfileCard from "../components/ProfileCard";
import ScrollReveal from './../components/ScrollReveal';

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#19222D] text-white">
      {/* Hero Section */}
      <div className="flex flex-col min-h-screen justify-between items-center relative">
        
        {/* TextType di bagian atas */}
        <div className="pt-10 text-center">
          <TextType
            text={["FAKHRI ZAINUL ARIFIN", "ZAIINIOUS", "JENUL제눌"]}
            typingSpeed={75}
            pauseDuration={1500}
            showCursor={true}
            cursorCharacter="|"
          />
        </div>

        {/* Portofolio di tengah */}
        <div className="flex-grow flex items-center justify-center">
  <div
    className="
    flex flex-col md:flex-row 
    items-center justify-center 
    text-center leading-none
    "
    style={{ fontSize: "clamp(2.5rem, 8vw, 12rem)" }}
  >
    <TextPressure
      text="Porto"
      flex={true}
      alpha={false}
      stroke={false}
      width={true}
      weight={true}
      italic={true}
      textColor="#ffffff"
      strokeColor="#ff0000"
      minFontSize={400}
    />

    <TextPressure
      text="folio"
      flex={true}
      alpha={false}
      stroke={false}
      width={true}
      weight={true}
      italic={true}
      textColor="#ffffff"
      strokeColor="#ff0000"
      minFontSize={400}
    />
  </div>
</div>


        {/* ScrollVelocity di bagian bawah viewport */}
        <div className="pb-10">
          <ScrollVelocity
            texts={['React Bits', 'Scroll Down']} 
            velocity={100} 
            className="custom-scroll-text"
          />
        </div>
      </div>

      {/* ScrollReveal Section */}
      <div className="px-10 py-20">
        <ScrollReveal
          baseOpacity={0}
          enableBlur={true}
          baseRotation={5}
          blurStrength={10}
        >
          When does a man die? When he is hit by a bullet? No! 
          When he suffers a disease? No! 
          When he ate a soup made out of a poisonous mushroom? No! 
          A man dies when he is forgotten!
        </ScrollReveal>
      </div>
    </div>
  );
}
