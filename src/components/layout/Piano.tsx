'use client'

import { usePianoSound } from '../../hooks/usePianoSound'
import DancingBirds from '../animation/DancingBirds'
import PianoKeys from '../ui/content/PianoKeys'
import ScrollReveal from '../animation/ScrollReveal'

export default function Piano() {
    const { playNote, isPlaying, currentNote, NOTES, BLACK_NOTES } = usePianoSound()

    return (
        <section
            id="Piano"
            className="relative flex flex-col items-center justify-center min-h-[500px] py-16 
                 bg-gradient-to-b from-slate-800 to-slate-900 overflow-hidden"
        >
            {/* 背景の装飾 */}
            <div className="absolute inset-0 opacity-20">
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-500 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-purple-500 rounded-full blur-3xl" />
            </div>

            {/* 踊る鳥 */}
            <DancingBirds isPlaying={isPlaying} currentNote={currentNote} />

            {/* コンテンツ */}
            <div className="relative z-10 flex flex-col items-center">
                <ScrollReveal>
                    <h2 className="text-4xl font-bold text-white mb-4 text-center">
                        🎹 ピアノを弾いてみよう
                    </h2>
                    <p className="text-white text-center mb-8 px-4">
                        鍵盤をクリックするか、キーボード（A S D F G H J K）を押してみてください
                    </p>
                </ScrollReveal>

                <ScrollReveal delay={0.2}>
                    <div className="bg-slate-700/50 backdrop-blur-sm p-6 rounded-2xl shadow-2xl">
                        <PianoKeys
                            playNote={playNote}
                            notes={NOTES}
                            blackNotes={BLACK_NOTES}
                        />
                    </div>
                </ScrollReveal>

                <ScrollReveal delay={0.3}>
                    <p className="text-white text-sm mt-6 text-center">
                        ♪ 鳥たちが音に合わせて踊ります ♪
                    </p>
                </ScrollReveal>
            </div>
        </section>
    )
}
