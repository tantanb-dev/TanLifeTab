import { FaInternetExplorer } from "react-icons/fa";

export default function Button(){

    return (
  
  <div className="w-[170px] h-[40px] bg-blue-500 flex items-center border-2 border-[#BFD9FF] rounded-[2px] gap-3 p-2">
                        <FaInternetExplorer className="text-3xl text-[#E2B84B]" />
                        <div className="flex flex-col pt-3 pb-3 text-sm text-[#E2B84B]">
                        <p> Internet</p>
                        <p> Explorer 6.8+ </p>
                        </div>
                      </div>

    );
}