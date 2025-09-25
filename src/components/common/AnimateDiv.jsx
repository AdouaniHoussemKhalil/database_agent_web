import {motion } from "framer-motion";

const AnimateDiv = ({ children }) => {
  return (
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: "auto" }}
        exit={{ opacity: 0, height: 0 }}
        transition={{ duration: 0.3 }}
        className="ml-5 pl-4 mt-2 relative overflow-hidden"
      >
        {children}
      </motion.div>
  );
};

export default AnimateDiv;
