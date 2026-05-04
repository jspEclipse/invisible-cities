'use client'
import { useRef, useState } from "react"
import { usePathname, useRouter } from 'next/navigation'
import { data } from "./data";

export default function Textbox() {
    const [input, setInput] = useState("");
    const record = useRef(null); 
    const pathname = usePathname();
    const router = useRouter();

    function handleOutput(inp) {
        if (pathname === '/') {
            switch (inp) {
                case "Memory": router.push("Memory"); break;
                case "Desire": router.push("Desire"); break;
                case "Signs": router.push("Signs"); break;
            }
        } else {
            switch (inp) {
                case "Home": router.back(); break;
                case "Anastasia":
                case "Despina":
                case "Diomira":
                case "Dorothea":
                case "Isadora":
                case "Tamara":
                case "Zaira":
                case "Zora":
                    if (record.current) {
                        record.current.pause();
                        record.current.currentTime = 0;
                    }

                    const cityData = data.find((item) => item.city === inp);
                    if (cityData) {
                        const temp = new Audio(cityData.audio);
                        
                        record.current = temp;
                        record.current.play().catch(e => console.log("Playback blocked:", e));
                    }
                    break;
            }
        }
    }

    return (
        <div className="flex h-20 border-t-2 border-white">
            <div> {"$>"} </div>
            <input 
                className="h-5 mt-1 bg-transparent outline-none w-full"
                type="text" 
                value={input} 
                onChange={e => setInput(e.target.value)} 
                onKeyDown={e => {
                    if (e.key === "Enter") {
                        handleOutput(input);
                        setInput("");
                    }
                }} 
            />
        </div>
    )
}
