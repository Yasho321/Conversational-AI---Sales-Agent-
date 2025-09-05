"use client"
import axios from "axios";
import {  RealtimeSession } from "@openai/agents/realtime";
import {  Sells_Agent } from "./agents/agent";



export default function Home() {
  const handleClick = async () =>{
     try {
      console.log("here");
      
      const response = await axios.get('/api')
      console.log("here2");
      const tempkey = response.data.tempkey
      console.log("here3");
      const session = new RealtimeSession(Sells_Agent , {
        model : 'gpt-realtime'
      });
      await session.connect({apiKey : tempkey});
      console.log("here4");

      
     } catch (error) {
        console.log(error);
        

      
     }
  }
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      
          <button
            className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:w-auto"
           onClick={handleClick}
          >
           
            Talk to me now
          </button>
          
    </div>
  );
}
