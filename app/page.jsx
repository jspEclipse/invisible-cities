import Image from "next/image";
import Textbox from "./textbox";

export default function Home() {

  return (
    <div className="flex flex-col min-h-screen p-5">
      <div className="flex flex-col grow items-center justify-center">
       <div className="text-3xl">
          CITY ARCHIVES
        </div> 
        <div>
          ---------------------------------
        </div>
        <div>
          Memory - Cities and Memory
        </div>
        <div>
          Desire - Cities and Desire
        </div>
        <div>
          Signs - Cities and Signs
        </div>
      </div>
      <Textbox/>
    </div>
  );
}
