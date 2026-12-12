import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";

const SingleExperience = ({ experience }) => {
  return (
    <motion.div
      variants={fadeIn("right", 0)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.7 }}
      className="mx-auto mt-6 w-full min-w-0 max-w-[360px] rounded-2xl border-2 border-dashed border-orange p-4 sm:mx-0 sm:mt-8 xl:mt-12 xl:w-[240px] xl:shrink-0"
    >
      <p className="break-words font-bold text-lg text-cyan sm:text-xl">{experience.job}</p>
      <p className="break-words text-sm text-orange sm:text-base">{experience.company}</p>
      <p className="text-lightGrey text-sm sm:text-base">{experience.date}</p>

      <ul className="list-disc mt-3 sm:mt-4 pl-5 text-sm sm:text-base leading-relaxed">
        {experience.responsibilities.map((resp, index) => (
          <li key={index} className="break-words">{resp}</li>
        ))}
      </ul>
    </motion.div>
  );
};

export default SingleExperience;
