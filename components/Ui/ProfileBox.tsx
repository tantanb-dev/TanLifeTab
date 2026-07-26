'use client';
import Image from 'next/image';

export default function ProfileBox() {
    return (
        // Parent defines the exact size
        <div className="w-[240px] h-[150px] bg-[#102A43] border-3 rounded-[2px] border-blue-400 ml-[5px] overflow-hidden relative">
            <Image 
              src="/tanlifetab-profile.png" 
              alt="Profile" 
              fill
              // Optimized: Tells browser this image is always roughly 240px
              sizes="240px" 
            />
        </div>
    );
}   