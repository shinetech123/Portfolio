
import myphoto from "../assets/myphoto.png";

import { FaLess } from "react-icons/fa";

import Typewriter from "typewriter-effect";

function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center px-5">

      {/* Left Side */}
      <div className="w-1/2">

        <p className=" text-2xl  mt-0 px-5 py-5 ">
          👋 Hi, I'm  {""}
          <span className="text-cyan-400 inline-block font-bold">

             <Typewriter
      onInit={(typewriter) => {
        typewriter.typeString("Sushila").start();
      }}
      options={{
        loop: false,
        cursor: "",
        delay: 100,
      }}
    />
             </span>
      
     </p>

       <h2 className="text-2xl text-gray-400 mt-4 py-5 px-5">
          DevOps Engineer in Progress
          Cloud & Automation Enthusiast
          Building Modern Web Applications.
        </h2>

        <p className="mt-6 text-gray-300 max-w-lg py-5 px-5">
          I enjoy building modern web applications and
          continuously learning React, Node.js, Python,
          Cloud and DevOps technologies.
        </p>
<div className="flex gap-8 mt-10 px-5 py-5">

<button
className="bg-cyan-500 px-7 py-3 rounded-full text-white font-semibold hover:scale-105 duration-300 py-5 px-5">

Explore My Work

</button>

<button
className="border border-cyan-500 px-7 py-3 rounded-full hover:bg-cyan-500 hover:text-white duration-300">

Download Resume

</button>

</div>

      </div>
      
  <section className="min-h-screen flex items-center justify-between px-20">

  {/* Left Side */}
  <div className="w-1/2">
  
  </div>

  {/* Right Side */}
  <div className="w-1/2 flex justify-center">
    <img
   
  src={myphoto}
  alt="Sushila"
  className="w-100 h-60 rounded-half object-cover border-4 border-cyan-400 shadow-2x  "
/>
    
  </div>

</section>
    

     
    </section>
  );
}

export default Hero;