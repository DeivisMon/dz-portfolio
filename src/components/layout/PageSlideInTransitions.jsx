import { motion as Motion } from "framer-motion";
import { useResponsive } from "../../hooks/useResponsive";

export default function PageSlideInTransition({ children }) {
  const responsive = useResponsive();

  const containerVariants = {
    hidden: {
      y: responsive.isMobile || responsive.isTablet ? 0 : 25,
      scale: responsive.isMobile || responsive.isTablet ? 1 : 0.95,
    },
    show: {
      y: 0,
      scale: 1,
      transition: {
        delay: responsive.isMobile || responsive.isTablet ? 1.75 : 0.875,
        duration: 0.5,
        ease: [0.53, 0.2, 0.17, 1],
      },
    },
  };

  return (
    <Motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      exit="exit"
    >
      {children}
    </Motion.div>
  );
}
