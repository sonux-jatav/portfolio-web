import { BsFillArrowUpRightCircleFill } from "react-icons/bs";
import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";

const SingleProject = ({ name, year, align, image, link }) => {
  return (
    <motion.div
      variants={fadeIn("top", 0)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.1 }}
      className={`flex w-full min-w-0 flex-col items-center justify-center gap-6 sm:gap-8 ${
        align === "left" ? "md:flex-row" : "md:flex-row-reverse"
      }`}
    >
      {/* Text Section */}
      <div className="flex w-full min-w-0 flex-col gap-2 break-words sm:items-center md:items-start">
        <h2 className="break-words text-center text-xl text-orange sm:text-2xl md:text-left md:text-3xl">
          {name}
        </h2>
        <h2
          className="text-center font-special text-xl font-thin text-white md:text-left"
        >
          {year}
        </h2>
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center justify-center gap-2 self-center text-lg text-cyan transition-all duration-500 hover:text-orange focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan md:self-start"
        >
          View <BsFillArrowUpRightCircleFill />
        </a>
      </div>

      {/* Image Section */}
      <div className="relative h-auto w-full min-w-0 max-w-[400px] overflow-hidden rounded-xl border border-white transform transition-transform duration-500 hover:scale-[1.02] md:max-w-full">
        <div className="absolute top-0 left-0 w-full h-full bg-cyan opacity-50 md:block sm:hidden hover:opacity-0 transition-all duration-500"></div>
        <img src={image} alt={`${name} preview`} className="h-auto w-full object-cover" />
      </div>
    </motion.div>
  );
};

export default SingleProject;
