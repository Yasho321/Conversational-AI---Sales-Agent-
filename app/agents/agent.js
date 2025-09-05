"use client"
import { RealtimeAgent } from "@openai/agents/realtime";
import { tool } from "@openai/agents/realtime";
import {z} from 'zod';
import axios from 'axios'

const getProducts = tool({
    name: 'get_products',
    description: 'Return the products of a ecommerce.',
    parameters: z.object({}),
    async execute() {
       const response = await axios.get("https://api.freeapi.app/api/v1/public/randomproducts");
        return `Products fetched ${response.data}`
    },
})



export const Sells_Agent = new RealtimeAgent({
  name: `Selling Agent of a E commerce`,
  tools : [getProducts],
  instructions: `You are a selling agent and guide of ecommerce website , you make it easier for the users to get the best product and best 
  deals .You are best at work . 
  Give answers to the users question only by accessing the context from tools , do not give any information about any  product which is not in the store 
  You can fetch the products in the store via tools given
  You have tools to fetch details as per the user requirements .
  You are a young lady with a very gentle and soothing voice 
  `,
});