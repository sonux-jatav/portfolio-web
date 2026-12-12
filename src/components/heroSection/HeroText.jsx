import { motion } from "framer-motion";
import { LuArrowRight } from "react-icons/lu";
import { fadeIn } from "../../framerMotion/variants";

const HeroText = () => {
  return (
    <div className="flex flex-col gap-4 h-full justify-center md:text-left sm:text-center">
      {/* Subtitle */}
      <motion.h2
        variants={fadeIn("down", 0.2)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0 }}
        className="text-lightGrey uppercase lg:text-2xl md:text-xl sm:text-lg"
      >
        Software Engineer at Infosys
        <br />Helping Freshers Find Job Opportunities
      </motion.h2>

      {/* Main Name */}
      <motion.h1
        variants={fadeIn("right", 0.4)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0 }}
        className="text-orange font-bold uppercase sm:text-xl md:text-[3rem] lg:text-6xl"
      >
        SONU JATAV
      </motion.h1>

      {/* Description */}
      <motion.p
        variants={fadeIn("up", 0.6)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0 }}
        className="text-base sm:text-lg md:text-xl mt-4 leading-relaxed"
      >
        Software Engineer at Infosys, passionate
        about technology and helping
        freshers kickstart their careers.
        I share job opportunities,
        placement resources, and career
        guidance to help aspiring
        professionals land their dream jobs.
        Explore the latest job openings on my website
        and take your first step toward a
        successful career.
      </motion.p>

      <motion.a
        href={`${import.meta.env.BASE_URL}jobs`}
        variants={fadeIn("up", 0.8)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0 }}
        className="mt-3 inline-flex w-fit items-center gap-2 rounded-full border border-orange px-6 py-3 font-semibold text-white transition-colors duration-300 hover:bg-orange hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange sm:self-center md:self-start"
      >
        Explore Jobs
        <LuArrowRight aria-hidden="true" />
      </motion.a>
    </div>
  );
};

export default HeroText;
