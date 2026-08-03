'use client'
import { useState, useEffect, useRef } from "react"
import TabHeader from "@/components/Ui/TabHeader";
import ProfileBox from "@/components/Ui/ProfileBox";
import TabButtons from "@/components/Ui/TabButtons";
import Image from 'next/image';
import { BiHeart, BiSolidHeart, BiUser, BiSolidSave, } from "react-icons/bi";
import { IoFish } from "react-icons/io5"
import { Content, Patrick_Hand, Pixelify_Sans, Silkscreen } from "next/font/google";
import Link from "next/link";
import { usePathname } from 'next/navigation';
import Button from "@/components/Ui/Button";
import { MdOutlineKeyboardDoubleArrowRight } from "react-icons/md";
import LeftSection from "@/components/Sections/Left";
import MiddleSection from "@/components/Sections/Middle";


const silkscreen = Silkscreen({
    subsets: ["latin"],
    weight: ["400", "700"],
});


const Patrick = Patrick_Hand({
    subsets: ["latin"],
    weight: "400",
});

const pixelify = Pixelify_Sans({
    variable: "--font-pixelify",
    subsets: ["latin"],
    weight: ["500", "700"],
});



export default function RightSection() {

    // Stores the Hunger value (starts at 130 pixels wide)
    const [hunger, setHunger] = useState(80);

    // Stores the Content value (starts at 130 pixels wide)
    const [content, setContent] = useState(80);

    // Stores the Energy value (starts at 130 pixels wide)
    const [energy, setEnergy] = useState(80);


    // Runs when the fish icon is clicked
    const feedPet = () => {

        // Increase Hunger by 10 pixels
        // Math.min stops it from going above 160
        setHunger((prev) => Math.min(prev + 10, 160));
    };


    // Runs when the pet icon is clicked
    const petCat = () => {

        // Increase Content by 10 pixels
        // Stops at 160 pixels
        setContent((prev) => Math.min(prev + 10, 160));
    };


    // Runs when the bed icon is clicked
    const sleepPet = () => {

        // Increase Energy by 10 pixels
        // Stops at 160 pixels
        setEnergy((prev) => Math.min(prev + 10, 160));
    };



    // Every 22 seconds decrease Hunger by 10
    useEffect(() => {
        const interval = setInterval(() => {
            setHunger((prev) => Math.max(prev - 10, 0));
        }, 29 * 1000); // 22 seconds

        return () => clearInterval(interval);
    }, []);



    // Every 15 seconds decrease Hunger by 10
    useEffect(() => {
        const interval = setInterval(() => {
            setEnergy((prev) => Math.max(prev - 10, 0));
        }, 22 * 1000); // 15 seconds

        return () => clearInterval(interval);
    }, []);



    // Every 8 seconds decrease Hunger by 10
    useEffect(() => {
        const interval = setInterval(() => {
            setContent((prev) => Math.max(prev - 10, 0));
        }, 15 * 1000); // 8 seconds

        return () => clearInterval(interval);
    }, []);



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


    //Button clicks  
    const clickEffects = useRef<HTMLAudioElement>(null);

    const runClick = () => {
        if (!clickEffects.current) return;


        // Start from the beginning every click
        clickEffects.current.currentTime = 0;

        // Play the sound
        clickEffects.current.play();
    };

    const makeClick = () => {
        runClick();
    };


    const handleFeed = () => {
        runClick();
        feedPet();
    };

    const handleSleep = () => {
        runClick();
        sleepPet();
    };

    const handlePet = () => {
        runClick();
        petCat();
    };

    return (
        <div className="flex flex-col gap-3 h-[90vh]">


            {/* Links Container */}
            <div className="h-70 w-62.5 bg-[#BFD9FF] flex flex-col">
                {/* Tab Header */}

                <div className="w-[97%] h-[25px] bg-blue-400 flex flex-row mx-1 my-1 items-center px-2 text-black border-1 border-blue-400 rounded-[2px] justify-between">
                    <h3 className={`text-white font-semibold text-[10px] ${silkscreen.className}`}>Links.exe</h3>
                    <TabButtons />
                </div>

                <div className="flex flex-row text-blue-500 items-center text-[12px] px-[10px] py-[5px]">
                    <BiSolidHeart className="text-blue-300" />
                    <BiSolidHeart className="text-blue-300" />
                    <p>Cool Links</p>
                    <BiSolidHeart className="text-blue-300" />
                    <BiSolidHeart className="text-blue-300" />
                </div>


                <div className={`flex flex-col text-[#4D7FC7] text-[14px] gap-1 px-[15px] py-[5px] h-[160px] w-[240px] overflow-y-auto scrollbar-custom cursor-pointer underline ${Patrick.className}`}>
                    <Link href='https://neocities.org/'>Neocities</Link>
                    <Link href='https://geocities.restorativland.org/'>Geocities</Link>
                    <Link href='https://pixeliconlibrary.com/'>PixelIcon Library</Link>
                    <Link href='https://react-icons.github.io/react-icons/'>React Icons</Link>
                    <Link href='https://moewalls.com/'>Moe Walls</Link>
                    <Link href='https://pixabay.com/'>Pixabay</Link>
                    <Link href='https://emoji.gg/'>emoji.gg</Link>
                    <Link href='https://app.joypixels.com/'>JoyPixels</Link>
                    <Link href='https://itch.io/'>itch.io</Link>
                    <Link href='/'>Neocities</Link>
                </div>
            </div>



            {/* Pet Container */}
            <div className="h-[215px] w-[250px] bg-[#BFD9FF]">

                {/* Tab Header */}
                <div className="w-[97%] h-[25px] bg-blue-400 flex flex-row mx-1 my-1 items-center px-2 text-black border-1 border-blue-400 rounded-[2px] justify-between">

                    <h3 className={`text-white font-semibold text-[10px] ${silkscreen.className}`}>Pet.exe</h3>

                    <TabButtons />
                </div>
                <div className="flex flex-col text-black text-sm items-center mt-5 relative">
                    <Image
                        src="/Icons/pet-img.png"
                        alt="Pet"
                        width={80}
                        height={80}
                        onClick={handleClick}
                        className="cat cursor-pointer"
                    />

                    <audio ref={clickSound} src="/audio/soundEffects/catMeow.mp3" preload="auto" />


                    <div className="flex flex-col gap-1 text-[10px] ml-[-8%]">
                        {/*Progress bars */}
                        <div className="flex flex-row gap-2 items-center">
                            <label>Hunger:</label>
                            <div className="bg-[#f8dc97] w-[160px] h-[5px] relative">
                                <div
                                    className={`absolute h-[5px] ${hunger < 40 ? "bg-[#e40303]" : "bg-[#135ec7]"
                                        }`}

                                    style={{ width: `${hunger}px` }}
                                ></div>
                            </div>
                        </div>

                        <div className="flex flex-row gap-1 items-center">
                            <label>Content:</label>
                            <div className="bg-[#f8dc97] w-[160px] h-[5px] relative">
                                <div
                                    className={`absolute h-[5px] ${content < 40 ? "bg-[#e40303]" : content < 80 ? "bg-[#E2B84B]" : "bg-[#135ec7]"
                                        }`}
                                    style={{ width: `${content}px` }}
                                ></div>
                            </div>
                        </div>

                        <div className="flex flex-row gap-2 items-center">
                            <label>Energy:</label>
                            <div className="bg-[#f8dc97] w-[160px] h-[5px] relative">
                                <div
                                    className={`absolute h-[5px] ${energy < 40 ? "bg-[#e40303]" : energy < 80 ? "bg-[#E2B84B]" : "bg-[#135ec7]"
                                        }`}
                                    style={{ width: `${energy}px` }}
                                ></div>
                            </div>
                        </div>


                    </div>
                </div>


                <div className="flex flex-row w-[97%] h-[25px] border-2 border-blue-400 m-1 my-[5%] justify-evenly items-center">

                   <button className="bg-transparent border-1 border-blue-400 w-[80px] h-[25px] pl-[10%]">
                    <IoFish
                        onClick={handleFeed}
                        className="text-[#F2C14E] text-lg text-center"
                        style={{ cursor: 'url("/Images/paw-img.png") 0 0, pointer' }}
                        title="Food"
                    />
                    </button>

                     <button className="bg-transparent border-1 border-blue-400 w-[80px] h-[25px]">
                    <span onClick={handlePet} className="text-lg cursor-pointer" title="Pet">🫳</span>
                    </button>

                     <button className="bg-transparent border-1 border-blue-400 w-[80px] h-[25px]">
                    <span onClick={handleSleep} className="text-lg cursor-pointer" title="Sleep">🛏️</span>
                    </button>

                </div>

                <audio ref={clickEffects} src="/audio/soundEffects/mouseClick.mp3" preload="auto" />
            </div>



            {/* Message Container */}
            <div className="md:h-37 lg:h-43 w-62.5 bg-[#BFD9FF]">

                {/* Tab Header */}
                <div className="w-[97%] h-6.25 bg-blue-400 flex flex-row mx-1 my-1 items-center px-2 text-black border-1 border-blue-400 rounded-[2px] justify-between">
                    <div className="flex flex-row gap-[5px]">
                        <h3 className={`text-white font-semibold text-[10px] ${silkscreen.className}`}>Message of the day</h3>
                    </div>
                    <TabButtons />
                </div>
                <p className={`text-[#00217c] text-[16px] flex py-1 px-3 ${pixelify.className}`}> "Be still, and Know that I'm God!" -Psalms 46:10  </p>
                <span className="flex flex-row justify-center">
                    <Image
                        src="/Icons/save-img.png"
                        alt="save-icon"
                        width={30}
                        height={30}
                    />
                    💫
                </span>
            </div>

        </div>
    );
}