'use client'

import { motion } from 'framer-motion'

interface DancingBirdsProps {
    isPlaying: boolean
    currentNote: string | null
}

export default function DancingBirds({ isPlaying, currentNote }: DancingBirdsProps) {
    // 鳥の位置とアニメーション設定
    const birds = [
        { id: 1, x: '10%', y: '20%', delay: 0, scale: 0.8 },
        { id: 2, x: '80%', y: '15%', delay: 0.1, scale: 0.7, flip: true },
        { id: 3, x: '25%', y: '60%', delay: 0.2, scale: 0.6 },
        { id: 4, x: '70%', y: '55%', delay: 0.15, scale: 0.75, flip: true },
    ]

    // 音階に応じてジャンプの高さを変える
    const getJumpHeight = (note: string | null) => {
        if (!note) return 0
        const noteIndex = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'].indexOf(note)
        return noteIndex >= 0 ? (noteIndex + 1) * 3 : 10
    }

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {birds.map((bird) => (
                <motion.div
                    key={bird.id}
                    className="absolute"
                    style={{
                        left: bird.x,
                        top: bird.y,
                        transform: `scale(${bird.scale}) ${bird.flip ? 'scaleX(-1)' : ''}`
                    }}
                    animate={isPlaying ? {
                        y: [-getJumpHeight(currentNote), 0],
                        rotate: [bird.flip ? 5 : -5, 0],
                    } : {
                        y: [0, -3, 0],
                    }}
                    transition={isPlaying ? {
                        duration: 0.3,
                        delay: bird.delay,
                        ease: 'easeOut'
                    } : {
                        duration: 2,
                        delay: bird.delay,
                        repeat: Infinity,
                        ease: 'easeInOut'
                    }}
                >
                    <img
                        src="/images/bird.png"
                        alt="dancing bird"
                        className="w-16 h-16 md:w-20 md:h-20"
                    />
                </motion.div>
            ))}
        </div>
    )
}
