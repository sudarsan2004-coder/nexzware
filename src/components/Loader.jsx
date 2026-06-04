import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div className="loader" exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
          <motion.div className="brandMark big" animate={{ rotateY: 360 }} transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}>
            N
          </motion.div>
          <h1>NEXZWARE</h1>
          <p>Technology For Tomorrow</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
