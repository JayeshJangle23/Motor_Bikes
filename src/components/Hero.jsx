import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "./Navbar";
import { FiChevronsLeft, FiChevronsRight } from "react-icons/fi";

const bikes = [
  {
    src: "/images/harley11.png",
    color: "#061534",
    title: "Harley Davidson R51",
    tagline: "Ride Bold",
    description: `A legendary ride that blends power and classic Harley style. 
                    With unmatched handling and a design that commands attention.`,
    style: { width: "1200px", top: "90px", left: "-380px" },
    link:"https://www.harley-davidson.com",
  },
  {
    src: "/images/harley222.png",
    color: "#272A28",
    title: "SPORTSTER S 2025",
    tagline: "Billiard Gray",
    description: `Custom factory touring bike with unmatched comfort and style. 
                    Built for long journeys, it’s luxury and performance combined.`,
    style: { width: "1200px", top: "80px", left: "-350px" },
    link:"https://www.harley-davidson.com",

  },
  {
    src: "/images/harley33333.png",
    color: "#440A0E",
    title: "NIGHTSTER",
    tagline: "Wiskey Fire",
    description: `A sport cruiser built for thrilling urban adventures. 
                    Its modern engineering delivers speed with precision.`,
    style: { width: "1000px", top: "40px", left: "-370px" },
    link:"https://www.harley-davidson.com",

  },
  {
    src: "/images/harley44.png",
    color: "#191A1A",
    title: "SPORTSTER S",
    tagline: "Mystic Shift",
    description: `A bold evolution of a classic, redefining performance. 
                    Aggressive styling meets advanced tech for the ultimate ride.`,
    style: { width: "1100px", top: "60px", left: "-370px" },
    link:"https://www.harley-davidson.com",

  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  const nextBike = () => {
    setCurrent((prev) => (prev + 1) % bikes.length);
  };
  const prevBike = () => {
    setCurrent((prev) => (prev - 1 + bikes.length) % bikes.length);
  };
  return (
    <motion.div
      className="h-screen overflow-hidden w-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15)_0%,transparent_60%),linear-gradient(to_right,#061534,#061534)]"
      animate={{
        background: `
          radial-gradient(circle at center, rgba(255,255,255,0.15) 0%, transparent 60%),
          linear-gradient(to right, ${bikes[current].color}, ${bikes[current].color})
        `,
      }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <Navbar />
      <div className="ml-[65px] h-full flex-1 grid grid-cols-[1fr_2fr_1fr] items-center px-0 py-[4rem] relative">
        <div className="self-center relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -50, opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
            >
              <h1 className="text-[3.2rem] font-extrabold w-[700px] font-[Oswald,sans-serif] mb-4 uppercase relative bottom-[200px] text-white">
                {bikes[current].title}
              </h1>
              <p className="text-[1.3rem] font-normal font-[Bebas_Neue] tracking-[2px] text-[#ff6600] relative bottom-[210px]">
                {bikes[current].tagline}
              </p>

              <p className="self-center font-[Bebas_Neue] tracking-[2px] relative text-base max-w-[400px] leading-[1.6] text-white/80 bottom-[200px] ">
                {bikes[current].description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative flex justify-center items-center">
          <div
            className="absolute top-[75%] -translate-y-1/2 bg-[#333] text-white 
         w-[45px] h-[45px] rounded-full flex items-center justify-center 
         cursor-pointer transition-all duration-300 ease-in-out z-[3] hover:bg-amber-600 mt-10 left-[-400px]"
          >
            <FiChevronsLeft size={24} onClick={()=>nextBike()} />
          </div>
          <div>
            <img
              src="/images/circle.png"
              alt="Circle"
              className="absolute opacity-80 top-[5px] left-[-500px] max-w-[220%] z-[1] "
            />
            <AnimatePresence mode="wait">
              <motion.img
              key={current}
                className="relative max-w-[186%] left-[-100px] h-auto z-[1] drop-shadow-[0px_10px_30px_rgba(0,0,0,0.6)]"
                src={bikes[current].src}
                style={bikes[current].style}
                alt={`Harley ${current + 1}`}
                initial={{opacity:0 , scale:0.8}}
                animate={{opacity:1 , scale:1}}
                exit={{opacity:0 , scale:0.8}}
                transition={{duration:0.6 , ease:"easeInOut"}}
              />
            </AnimatePresence>
          </div>
          <div
            className="absolute top-[81%] -translate-y-1/2 bg-[#333] text-white 
         w-[45px] h-[45px] rounded-full flex items-center justify-center 
         cursor-pointer transition-all duration-300 ease-in-out z-[3] hover:bg-amber-600 right-[-80px]"
          >
            <FiChevronsRight size={24} onClick={()=>prevBike()} />
          </div>
        </div>
        <div className="absolute flex right-[30px] top-[170px] gap-[1rem] items-start z-50">
          <button onClick={() => window.open(bikes[current].link, "_blank")} className="px-8 py-2.5 text-base font-bold rounded-[30px] cursor-pointer transition-all duration-300 ease-in-out bg-[#ff6600] text-white hover:bg-[#ff8533]">
            Buy Now
          </button>
          <button className="px-7 py-2.5 text-base font-bold rounded-[30px] cursor-pointer transition-all duration-300 ease-in-out bg-transparent border-2 border-[#ff6600] text-[#ff6600] hover:bg-[#ff6600] hover:text-white">
            View Details
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default Hero;
