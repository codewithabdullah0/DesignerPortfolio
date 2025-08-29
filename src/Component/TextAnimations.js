import React from "react";
import { motion } from "framer-motion";

const textVariants = {
    fadeUp: {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        transition: { duration: 0.6, ease: "easeInOut" },
        viewport: { once: true, amount: 0.3 }
    },
    fadeDown: {
        initial: { opacity: 0, y: -30 },
        whileInView: { opacity: 1, y: 0 },
        transition: { duration: 0.6, ease: "easeInOut" },
        viewport: { once: true, amount: 0.3 }
    },
    slideLeft: {
        initial: { opacity: 0, x: -50 },
        whileInView: { opacity: 1, x: 0 },
        transition: { duration: 0.6, ease: "easeInOut" },
        viewport: { once: true, amount: 0.3 }
    },
    slideRight: {
        initial: { opacity: 0, x: 50 },
        whileInView: { opacity: 1, x: 0 },
        transition: { duration: 0.6, ease: "easeInOut" },
        viewport: { once: true, amount: 0.3 }
    }
};

const TextAnimation = ({ children, animation = "fadeUp" }) => {
    const selectedVariant = textVariants[animation];
    return (
        <motion.div {...selectedVariant}>
            {children}
        </motion.div>
    );
};

export default TextAnimation;
