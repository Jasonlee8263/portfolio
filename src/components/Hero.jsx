import { HERO_CONTENT } from "../constants";
import profilePic from "../assets/profile.jpg";
import { FiDownload } from "react-icons/fi";
import { motion } from "framer-motion";
import resume from "../assets/Resume.pdf";
import OptimizedImage from "./OptimizedImage";

const container = (delay) => ({
  hidden: { x: -100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      delay: delay,
    },
  },
});
const Hero = () => {
  return (
    <div className="border-b border-neutral-900 pb-4 lg:mb-35">
      <div className="flex flex-wrap">
        <div className="w-full lg:w-1/2">
          <div className="flex flex-col items-center lg:items-start">
            <motion.h1
              variants={container(0)}
              initial="hidden"
              animate="visible"
              className="pb-16 text-6xl font-thin tracking-tight lg:mt-16 lg:text-8xl"
            >
              Jonghyuk Lee
            </motion.h1>
            <motion.span
              variants={container(0.5)}
              initial="hidden"
              animate="visible"
              className="bg-gradient-to-r from-pink-300 via-slate-500 to-purple-500 bg-clip-text text-3xl tracking-tight text-transparent"
            >
              Full Stack Developer
            </motion.span>
            <motion.p
              variants={container(1)}
              initial="hidden"
              animate="visible"
              className="my-2 max-w-xl py-6 font-light tracking-tighter"
            >
              {HERO_CONTENT}
            </motion.p>
            <motion.div
              variants={container(1.5)}
              initial="hidden"
              animate="visible"
              className="mb-8 max-w-xl font-light tracking-tight"
            >
              <a
                href={resume}
                download="Jonghyuk_Lee_Resume.pdf"
                className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-purple-500 to-indigo-600 px-6 py-3 text-white font-medium hover:from-purple-600 hover:to-indigo-700 hover:shadow-lg transition-all duration-300"
              >
                <FiDownload className="mr-2 text-lg" />
                Download CV
              </a>
            </motion.div>
          </div>
        </div>
        <div className="w-full lg:w-1/2 lg:p-8">
          <div className="flex justify-center">
            <motion.div
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
            >
              <OptimizedImage
                src={profilePic}
                alt="Jonghyuk Lee - Full Stack Developer"
                className="rounded-lg max-w-md w-full"
                width="400"
                height="400"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
