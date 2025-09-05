import axios from "axios";
import "dotenv/config";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    

    // ✅ Correct request payload
    const response = await axios.post(
      "https://api.openai.com/v1/realtime/client_secrets",
      {
        
        session: {
          type: "realtime", 
          model: "gpt-realtime", 
        }
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
      }
    );

    
    const tempkey = response.data.value;

   

    return NextResponse.json({ tempkey });

  } catch (error) {
    console.error(
      
      error.response?.data || error.message
    );

    return NextResponse.json(
      { error: error.response?.data || error.message },
      { status: 500 }
    );
  }
}
