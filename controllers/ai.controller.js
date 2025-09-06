import OpenAI from "openai";
import sql from "../configs/db.js";
import { clerkClient } from "@clerk/express"

const AI = new OpenAI({
    apiKey: process.env.GEMINI_API_KEY,
    baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/"
});

export const articleGenerator = async (req, res) => {
    try {

        const { userId } = req.auth();
        const { prompt, length } = req.body;
        // const plan=req.plan;
        // const free_usage=req.free_usage;

        // if(plan !== 'premium' && free_usage>10){
        //     return res.json({success:'false',message:"upgrage plan !!!!"})
        // }
        const response = await AI.chat.completions.create({
            model: "gemini-2.0-flash",
            messages: [
                {
                    role: "user",
                    content: prompt,
                },
            ],
            temperature: 0.7,
            max_tokens: length
        });
        const content = response.choices[0].message.content
        await sql`INSERT INTO creation (user_id,prompt,content,type)
        values (${userId},${prompt},${content},'article')`
        if (plan !== 'premium') {
            await clerkClient.users.updateMetadata(userId, {
                privateMetadata: {
                    free_usage: free_usage + 1
                }
            })
        }
        return res.status(200).json({ success: true, content })
    } catch (error) {
            return res.status(400).json({success:false,message:error.message})
    }
}