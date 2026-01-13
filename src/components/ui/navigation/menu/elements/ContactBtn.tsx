"use client";

import { useEffect } from "react";
import { useGlobalState } from "src/contexts/GlobalStateContext";
import { MdEmail } from "react-icons/md";
import { motion } from "framer-motion";

export default function ContactBtn({ title, index = 3 }: { title: string; index?: number }) {

    const { isModalOpen, isMenuOpen, toggleModal, exitMenu } = useGlobalState();

    function handleClick() {
        exitMenu();
        toggleModal();
    }

    useEffect(() => {
        if (isMenuOpen || isModalOpen) {
            document.body.classList.add("overflow-y-hidden")
        } else {
            document.body.classList.remove("overflow-y-hidden")
        }
    }, [isMenuOpen, isModalOpen]);

    return (
        <motion.button
            className='flex items-center cursor-pointer'
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: "easeOut"
            }}
        >
            <motion.div
                aria-label={title}
                className="relative flex items-center justify-center gap-2 text-center text-2xl border-2 border-white rounded-full px-5 py-2 overflow-hidden"
                onClick={handleClick}
                whileHover={{
                    scale: 1.05,
                    boxShadow: "0 0 20px rgba(167, 139, 250, 0.6), 0 0 40px rgba(167, 139, 250, 0.3)",
                    borderColor: "#a78bfa",
                    transition: { duration: 0.3 }
                }}
                whileTap={{ scale: 0.95 }}
            >
                {/* 背景グラデーションアニメーション */}
                <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-violet-500 to-fuchsia-500 opacity-0"
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                />

                {/* アイコン */}
                <motion.span
                    className="relative z-10 text-white"
                    whileHover={{
                        rotate: [0, -10, 10, -10, 0],
                        transition: {
                            duration: 0.5,
                            repeat: Infinity,
                            repeatDelay: 1
                        }
                    }}
                >
                    <MdEmail />
                </motion.span>

                {/* テキスト */}
                <span className="relative z-10 pb-1 text-white">{title}</span>
            </motion.div>
        </motion.button>
    );
}