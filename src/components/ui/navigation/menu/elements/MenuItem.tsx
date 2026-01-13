"use client";

import { useGlobalState } from "src/contexts/GlobalStateContext";
import { motion } from "framer-motion";

export default function MenuItem({ title, index = 0 }: { title: string; index?: number }) {
    const { isMenuOpen, toggleMenu } = useGlobalState()

    return (
        <motion.div
            className='flex items-center relative'
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: "easeOut"
            }}
        >
            <motion.a
                aria-label={title}
                className="relative text-center py-2 px-1 group"
                onClick={isMenuOpen ? toggleMenu : undefined}
                href={"/#" + title}
                whileHover={{
                    y: -3,
                    scale: 1.05,
                    color: "#a78bfa",
                    transition: { duration: 0.2 }
                }}
                whileTap={{ scale: 0.95 }}
            >
                {title}
                {/* アンダーラインアニメーション */}
                <motion.span
                    className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-violet-400 to-fuchsia-400"
                    initial={{ width: 0 }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                />
            </motion.a>
        </motion.div>
    );
}