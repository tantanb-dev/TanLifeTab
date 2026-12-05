"use client";

import { useEffect, useRef, useState } from "react";
import {
  IoPauseSharp,
  IoPlaySharp,
  IoPlayBackSharp,
  IoPlayForwardSharp,
} from "react-icons/io5";
import { LuMusic4 } from "react-icons/lu";

// Playlist
const playlist = [
  {
    src: "/audio/Songs/Angel-Baby-Shania-Yan-Cover.mp3",
    title: "Angel Baby",
  },
  {
    src: "/audio/Songs/Be-Mine-FV.mp3",
    title: "Be Mine",
  },
  {
    src: "/audio/Songs/Be-Mine-If-You-Will-x-EtherealQueen-Mashup.mp3",
    title: "Be Mine x Ethereal Queen",
  },
   {
    src: "/audio/Songs/Rags-Not-So-Different-at-All.mp3",
    title: "Not So Different at all",
  },
   {
    src: "/audio/Songs/Max-Schneider-Someday-Lyrics.mp3",
    title: "Someday",
   },
];

export default function Player() {
  const audioRef = useRef<HTMLAudioElement>(null);

  const [playing, setPlaying] = useState(false);
  const [currentSong, setCurrentSong] = useState(0);

  // Load a new song whenever currentSong changes
  useEffect(() => {
    if (!audioRef.current) return;

    audioRef.current.load();

    if (playing) {
      audioRef.current.play();
    }
  }, [currentSong, playing]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateMute = (event: Event) => {
      if (event instanceof CustomEvent && typeof event.detail === "boolean") {
        audio.muted = event.detail;
      }
    };

    audio.muted = document.documentElement.dataset.musicMuted === "true";
    window.addEventListener("music-mute-change", updateMute);

    return () => window.removeEventListener("music-mute-change", updateMute);
  }, []);

  
  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setPlaying(!playing);
  };


  const nextMusic = () => {
    setCurrentSong((prev) => (prev + 1) % playlist.length);
  };

  const prevMusic = () => {
    setCurrentSong(
      (prev) => (prev - 1 + playlist.length) % playlist.length
    );
  };

 
  
  const clickSound = useRef<HTMLAudioElement>(null);

  const playClick = () => {
  if (!clickSound.current) return;

  // Start from the beginning every click
  clickSound.current.currentTime = 0;

  // Play the sound
  clickSound.current.play();
};

const handleClick = () => {
  playClick();
};

  
    return (
        <>

            <div className="flex flex-col">

                <div className="flex flex-row gap-2 items-center text-sm text-[#E2B84B] py-1 px-2">
                    <button className="p-2 bg-[#08549b] rounded-[4px]"> <LuMusic4 /> </button>
                    <p>{playlist[currentSong].title}</p>
                </div>

                <div className="flex flex-col gap-1 py-4">

                    <div className="flex flex-row gap-1 mx-3">
                        <div className={playing ? "equalizer" : "equalizer paused"}>
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>

                        <div className={playing ? "equalizer" : "equalizer paused"}>
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                        <div className={playing ? "equalizer" : "equalizer paused"}>
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                        <div className={playing ? "equalizer" : "equalizer paused"}>
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    </div>

                    <audio
                        ref={audioRef}
                        src={playlist[currentSong].src}
                        onEnded={nextMusic}
                    />

                    <div className="flex flex-row justify-center">

                        <div className="border-1 border-[#3a3a3b] rounded-[2px] text-black">
                            <button className="bg-[#E2B84B] border-2 border-[#f9edd0] border-b-0 border-r-0 rounded-[2px] cursor-pointer flex items-center justify-center text-[#b38105] text-sm h-[25px] w-[45px]">
                                <IoPlayBackSharp onClick={handleClick} />
                            </button>
                        </div>

                        <div className="border-1 border-[#3a3a3b] rounded-[1px] text-black">
                            <button onClick={prevMusic} className="bg-[#E2B84B] border-2 border-[#f9edd0] border-b-0 border-r-0 rounded-[2px] cursor-pointer flex items-center justify-center h-[25px] w-[46px]">
                                <IoPlayBackSharp onClick={handleClick} />
                            </button>
                        </div>

                        <div className="border-1 border-[#3a3a3b] rounded-[1px] text-black">
                            <button onClick={toggleMusic} className="bg-[#E2B84B] border-2 border-[#f9edd0] border-b-0 border-r-0 rounded-[2px] cursor-pointer flex items-center justify-center h-[25px] w-[46px]">
                                {playing ? <IoPauseSharp onClick={handleClick}/> : <IoPlaySharp onClick={handleClick}/>}
                            </button>
                        </div>

                        <div className="border-1 border-[#3a3a3b] rounded-[1px] text-black">
                            <button onClick={nextMusic} className="bg-[#E2B84B] border-2 border-[#f9edd0] border-b-0 border-r-0 rounded-[2px] cursor-pointer flex items-center justify-center h-[25px] w-[47px]">
                                <IoPlayForwardSharp onClick={handleClick}/>
                            </button>
                        </div>

                        <div className="border-1 border-[#3a3a3b] rounded-[1px] text-black">
                            <button className="bg-[#E2B84B] border-2 border-[#f9edd0] border-b-0 border-r-0 rounded-[2px] cursor-pointer flex items-center justify-center text-[#b38105] text-sm h-[25px] w-[45px]">
                                <IoPlayForwardSharp onClick={handleClick}/>
                            </button>
                        </div>
                    </div>
                </div>

                      <audio ref={clickSound} src="/audio/soundEffects/musicbuttonClick.mp3" preload="auto" />
            </div>
        </>
    );
}