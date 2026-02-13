'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Play, Pause, Volume2, VolumeX, SkipBack, SkipForward, X } from 'lucide-react';
import { formatTime } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

interface AudioPlayerProps {
    src: string;
    title: string;
    author?: string;
    onClose?: () => void;
    autoPlay?: boolean;
}

export function AudioPlayer({ src, title, author, onClose, autoPlay = false }: AudioPlayerProps) {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [isPlaying, setIsPlaying] = useState(autoPlay);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolume] = useState(1);
    const [isMuted, setIsMuted] = useState(false);

    useEffect(() => {
        if (autoPlay && audioRef.current) {
            audioRef.current.play().catch(e => console.error("Autoplay failed", e));
        }
    }, [src, autoPlay]);

    const togglePlay = () => {
        if (!audioRef.current) return;
        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play();
        }
        setIsPlaying(!isPlaying);
    };

    const handleTimeUpdate = () => {
        if (audioRef.current) {
            setCurrentTime(audioRef.current.currentTime);
        }
    };

    const handleLoadedMetadata = () => {
        if (audioRef.current) {
            setDuration(audioRef.current.duration);
        }
    };

    const handleSeek = (value: number[]) => {
        if (audioRef.current) {
            audioRef.current.currentTime = value[0];
            setCurrentTime(value[0]);
        }
    };

    const toggleMute = () => {
        if (audioRef.current) {
            audioRef.current.muted = !isMuted;
            setIsMuted(!isMuted);
        }
    };

    const handleVolumeChange = (value: number[]) => {
        if (audioRef.current) {
            audioRef.current.volume = value[0];
            setVolume(value[0]);
            setIsMuted(value[0] === 0);
        }
    };

    const skip = (seconds: number) => {
        if (audioRef.current) {
            audioRef.current.currentTime += seconds;
        }
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 100, opacity: 0 }}
                className="fixed bottom-0 left-0 right-0 bg-background/95 backdrop-blur-md border-t border-border p-4 shadow-2xl z-50"
            >
                <audio
                    ref={audioRef}
                    src={src}
                    onTimeUpdate={handleTimeUpdate}
                    onLoadedMetadata={handleLoadedMetadata}
                    onEnded={() => setIsPlaying(false)}
                />

                <div className="container mx-auto flex flex-col md:flex-row items-center gap-4">
                    {/* Track Info */}
                    <div className="flex-1 min-w-0 text-center md:text-left flex items-center gap-4">
                        <div className="hidden md:flex h-12 w-12 bg-mouride-gold/20 items-center justify-center rounded-lg">
                            <Volume2 className="h-6 w-6 text-mouride-gold" />
                        </div>
                        <div>
                            <h4 className="font-bold truncate text-sm md:text-base">{title}</h4>
                            {author && <p className="text-xs text-muted-foreground truncate">{author}</p>}
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="flex flex-col items-center gap-2 flex-grow max-w-md w-full">
                        <div className="flex items-center gap-4">
                            <Button variant="ghost" size="icon" onClick={() => skip(-10)} className="text-muted-foreground hover:text-foreground">
                                <SkipBack className="h-5 w-5" />
                            </Button>

                            <Button
                                size="icon"
                                onClick={togglePlay}
                                className="h-10 w-10 rounded-full bg-mouride-gold hover:bg-mouride-gold/90 text-white shadow-md hover:scale-105 transition-transform"
                            >
                                {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 ml-0.5" />}
                            </Button>

                            <Button variant="ghost" size="icon" onClick={() => skip(10)} className="text-muted-foreground hover:text-foreground">
                                <SkipForward className="h-5 w-5" />
                            </Button>
                        </div>

                        <div className="flex items-center gap-3 w-full text-xs text-muted-foreground font-mono">
                            <span>{formatTime(currentTime)}</span>
                            <Slider
                                value={[currentTime]}
                                max={duration}
                                step={0.1}
                                onValueChange={handleSeek}
                                className="w-full cursor-pointer"
                            />
                            <span>{formatTime(duration)}</span>
                        </div>
                    </div>

                    {/* Volume & Close */}
                    <div className="flex items-center gap-4 flex-1 justify-end">
                        <div className="hidden md:flex items-center gap-2 w-32">
                            <Button variant="ghost" size="icon" onClick={toggleMute} className="h-8 w-8 text-muted-foreground">
                                {isMuted || volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                            </Button>
                            <Slider
                                value={[isMuted ? 0 : volume]}
                                max={1}
                                step={0.01}
                                onValueChange={handleVolumeChange}
                                className="w-full"
                            />
                        </div>

                        {onClose && (
                            <Button variant="ghost" size="icon" onClick={onClose} className="text-muted-foreground hover:text-destructive">
                                <X className="h-5 w-5" />
                            </Button>
                        )}
                    </div>
                </div>
            </motion.div>
        </AnimatePresence>
    );
}
