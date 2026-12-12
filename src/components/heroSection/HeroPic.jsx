import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";
import { PiHexagonThin } from "react-icons/pi";

const HeroPic = () => {
  return (
    <motion.div
      variants={fadeIn("left", 0.2)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0 }}
      className="relative flex h-full w-full max-w-[500px] shrink-0 items-center justify-center"
    >
      <img
        src="/portfolio-web/images/cropped_circle_image (3).png"
        alt="Sonu jatav photo."
        className="max-h-[min(450px,90vw)] max-w-full object-contain"
      />

      <div className="pointer-events-none absolute inset-0 flex animate-pulse items-center justify-center" aria-hidden="true">
        <PiHexagonThin className="h-[min(100vw,600px)] w-[min(100vw,600px)] max-w-full text-blue-300 text-cyan blur-md animate-[spin_50s_linear_infinite]" />
      </div>
    </motion.div>
  );
};

export default HeroPic;
