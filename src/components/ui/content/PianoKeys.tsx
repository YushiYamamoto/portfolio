'use client'

import { useCallback, useEffect, useMemo } from 'react'

interface PianoKeysProps {
    playNote: (note: string) => void
    notes: string[]
    blackNotes: string[]
}

export default function PianoKeys({ playNote, notes, blackNotes }: PianoKeysProps) {
    // キーボードマッピング
    const keyboardMap: Record<string, string> = useMemo(() => ({
        'a': 'C4', 's': 'D4', 'd': 'E4', 'f': 'F4',
        'g': 'G4', 'h': 'A4', 'j': 'B4', 'k': 'C5',
        'w': 'C#4', 'e': 'D#4', 't': 'F#4', 'y': 'G#4', 'u': 'A#4'
    }), [])

    // キーボード入力のハンドリング
    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        const note = keyboardMap[e.key.toLowerCase()]
        if (note) {
            playNote(note)
        }
    }, [keyboardMap, playNote])

    useEffect(() => {
        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [handleKeyDown])

    // 黒鍵の位置を計算（白鍵の間に配置）
    const blackKeyPositions = [0, 1, 3, 4, 5] // C#, D#, F#, G#, A#の位置

    return (
        <div className="relative flex justify-center items-end select-none">
            {/* 白鍵 */}
            <div className="flex">
                {notes.map((note, index) => (
                    <button
                        key={note}
                        onClick={() => playNote(note)}
                        className="relative w-10 h-32 md:w-14 md:h-44 bg-white border border-gray-300 rounded-b-lg 
                       hover:bg-gray-100 active:bg-gray-200 transition-colors duration-75
                       shadow-lg hover:shadow-xl flex items-end justify-center pb-2"
                        aria-label={`ピアノキー ${note}`}
                    >
                        <span className="text-xs text-gray-400 font-mono">
                            {['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K'][index]}
                        </span>
                    </button>
                ))}
            </div>

            {/* 黒鍵 */}
            <div className="absolute top-0 left-0 right-0 flex justify-center">
                <div className="relative" style={{ width: `${notes.length * 40}px` }}>
                    {blackNotes.map((note, index) => {
                        const position = blackKeyPositions[index]
                        // 黒鍵を白鍵の間に配置（左からの位置を計算）
                        const leftOffset = (position + 1) * 40 - 12 // 40pxは白鍵の幅、12pxは黒鍵の半分

                        return (
                            <button
                                key={note}
                                onClick={() => playNote(note)}
                                className="absolute w-6 h-20 md:w-8 md:h-28 bg-gray-900 rounded-b-md 
                           hover:bg-gray-800 active:bg-gray-700 transition-colors duration-75
                           shadow-md z-10 flex items-end justify-center pb-1"
                                style={{ left: `${leftOffset}px` }}
                                aria-label={`ピアノキー ${note}`}
                            >
                                <span className="text-[10px] text-gray-500 font-mono">
                                    {['W', 'E', 'T', 'Y', 'U'][index]}
                                </span>
                            </button>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}
