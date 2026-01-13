'use client'

import { useCallback, useRef, useState } from 'react'
import * as Tone from 'tone'

// ピアノの音階定義（1オクターブ）
const NOTES = ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5']
const BLACK_NOTES = ['C#4', 'D#4', 'F#4', 'G#4', 'A#4']

export function usePianoSound() {
    const [isPlaying, setIsPlaying] = useState(false)
    const [currentNote, setCurrentNote] = useState<string | null>(null)
    const synthRef = useRef<Tone.Synth | null>(null)
    const isStartedRef = useRef(false)

    // Tone.jsを初期化
    const initAudio = useCallback(async () => {
        if (!isStartedRef.current) {
            await Tone.start()
            isStartedRef.current = true
        }

        if (!synthRef.current) {
            synthRef.current = new Tone.Synth({
                oscillator: { type: 'triangle' },
                envelope: {
                    attack: 0.005,
                    decay: 0.1,
                    sustain: 0.3,
                    release: 1
                }
            }).toDestination()
        }
    }, [])

    // 音を再生
    const playNote = useCallback(async (note: string) => {
        await initAudio()

        if (synthRef.current) {
            setIsPlaying(true)
            setCurrentNote(note)
            synthRef.current.triggerAttackRelease(note, '8n')

            // 300ms後にリセット
            setTimeout(() => {
                setIsPlaying(false)
                setCurrentNote(null)
            }, 300)
        }
    }, [initAudio])

    return {
        playNote,
        isPlaying,
        currentNote,
        NOTES,
        BLACK_NOTES
    }
}
