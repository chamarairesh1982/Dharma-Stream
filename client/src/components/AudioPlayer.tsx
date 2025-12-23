import React, { useState, useRef, useEffect } from 'react';
import ReactPlayer from 'react-player';
import * as Slider from '@radix-ui/react-slider';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Maximize2 } from 'lucide-react';
import { clsx } from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';

interface AudioPlayerProps {
  url: string;
  title: string;
  className?: string;
}

export function AudioPlayer({ url, title, className }: AudioPlayerProps) {
  const [playing, setPlaying] = useState(false);
  const [played, setPlayed] = useState(0); // 0 to 1
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [muted, setMuted] = useState(false);
  const [isReady, setIsReady] = useState(false);
  
  const playerRef = useRef<ReactPlayer>(null);

  const formatTime = (seconds: number) => {
    const date = new Date(seconds * 1000);
    const hh = date.getUTCHours();
    const mm = date.getUTCMinutes();
    const ss = pad(date.getUTCSeconds());
    if (hh) {
      return `${hh}:${pad(mm)}:${ss}`;
    }
    return `${mm}:${ss}`;
  };

  const pad = (string: number) => {
    return ('0' + string).slice(-2);
  };

  const handleSeek = (value: number[]) => {
    setPlayed(value[0]);
    playerRef.current?.seekTo(value[0]);
  };

  const handleSkip = (seconds: number) => {
    const currentTime = playerRef.current?.getCurrentTime();
    if (currentTime !== undefined) {
      playerRef.current?.seekTo(currentTime + seconds);
    }
  };

  return (
    <div className={clsx("w-full bg-card rounded-2xl shadow-lg border border-border/50 p-6 overflow-hidden relative", className)}>
      <div className="absolute top-0 left-0 w-full h-1 bg-secondary/30">
        <div 
          className="h-full bg-primary transition-all duration-100 ease-linear"
          style={{ width: `${played * 100}%` }}
        />
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Info */}
        <div className="flex-1 min-w-0 text-center md:text-left">
          <h3 className="text-lg font-semibold truncate font-display text-foreground">{title}</h3>
          <p className="text-sm text-muted-foreground font-mono mt-1">
            {formatTime(duration * played)} / {formatTime(duration)}
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => handleSkip(-10)}
            className="p-2 text-muted-foreground hover:text-primary transition-colors rounded-full hover:bg-primary/5"
          >
            <SkipBack className="w-5 h-5" />
          </button>
          
          <button 
            onClick={() => setPlaying(!playing)}
            className="p-4 bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
            disabled={!isReady}
          >
            {playing ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
          </button>
          
          <button 
            onClick={() => handleSkip(10)}
            className="p-2 text-muted-foreground hover:text-primary transition-colors rounded-full hover:bg-primary/5"
          >
            <SkipForward className="w-5 h-5" />
          </button>
        </div>

        {/* Volume & Hidden Player */}
        <div className="flex items-center gap-2 w-full md:w-32">
          <button onClick={() => setMuted(!muted)} className="text-muted-foreground hover:text-foreground">
            {muted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <Slider.Root 
            className="relative flex items-center select-none touch-none w-full h-5"
            value={[muted ? 0 : volume]}
            max={1}
            step={0.01}
            onValueChange={(val) => {
              setVolume(val[0]);
              setMuted(false);
            }}
          >
            <Slider.Track className="bg-secondary relative grow rounded-full h-[3px]">
              <Slider.Range className="absolute bg-primary rounded-full h-full" />
            </Slider.Track>
            <Slider.Thumb 
              className="block w-3 h-3 bg-white border border-primary/20 shadow-sm rounded-full hover:scale-110 focus:outline-none transition-transform" 
            />
          </Slider.Root>
        </div>
      </div>

      {/* Progress Bar (Interactive) */}
      <div className="mt-6">
        <Slider.Root 
          className="relative flex items-center select-none touch-none w-full h-5 group"
          value={[played]}
          max={1}
          step={0.001}
          onValueChange={handleSeek}
        >
          <Slider.Track className="bg-secondary relative grow rounded-full h-1 group-hover:h-1.5 transition-all duration-300">
            <Slider.Range className="absolute bg-primary rounded-full h-full" />
          </Slider.Track>
          <Slider.Thumb 
            className="block w-4 h-4 bg-white border-2 border-primary shadow-md rounded-full hover:scale-125 focus:outline-none transition-transform opacity-0 group-hover:opacity-100" 
          />
        </Slider.Root>
      </div>

      <div className="hidden">
        <ReactPlayer
          ref={playerRef}
          url={url}
          playing={playing}
          volume={volume}
          muted={muted}
          onReady={() => setIsReady(true)}
          onProgress={({ played }) => setPlayed(played)}
          onDuration={setDuration}
          width="0"
          height="0"
        />
      </div>
    </div>
  );
}
