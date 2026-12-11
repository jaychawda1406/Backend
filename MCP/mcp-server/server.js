// MCP server instance create karne ke liye core class import ki hai (used in server init)
// NOTE: Package path "@modelcontextprotocol/server.js" galat lag raha hai; standard SDK path "@modelcontextprotocol/sdk/server/mcp.js" hota hai
import { McpServer } from "@modelcontextprotocol/server.js";
// Client (mcp-client/client.js) ke saath stdin/stdout ke through communicate karne ke liye transport import kiya hai
// NOTE: Standard SDK mein yeh "@modelcontextprotocol/sdk/server/stdio.js" se aata hai
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio.js"
// Tool ke input arguments ko runtime par validate karne aur JSON schema generate karne ke liye Zod import kiya hai
import * as z from "zod";

// Created calendar events ko memory mein store karne ke liye temporary array
// NOTE: Server restart hone par yeh data reset ho jayega kyunki koi persistent DB nahi hai
const EVENTS = [];

// ── MCP server ───────────────────────────────────────────────
// MCP server initialize kar rahe hain; name aur version client handshake ke time identify karne ke kaam aata hai
const server = new McpServer({ name: "calendar-server", version: "1.0.0" });

/**
 * MCP client ko "create_event" tool expose karta hai.
 * Input: { title: string, start: string, end: string }
 * Output: MCP standard content array with confirmation text
 * Side effect: Global EVENTS array mein naya event object push karta hai
 */
server.registerTool(
    "create_event",
    {
        // LLM/Agent ko batata hai ki is tool ka use kab aur kis kaam ke liye karna hai
        description: "Create a new calendar event",
        // Tool call ke parameters ka structure aur validation rules define karta hai
        // NOTE: Kuch SDK versions mein inputSchema ke andar raw shape ({ title: z.string() }) expect hota hai, z.object() nahi
        inputSchema: z.object({
            title: z.string().describe("Title of the event"),
            start: z.string().describe("Start time of the event"),
            end: z.string().describe("End time of the event")
        })
    },
    // Jab client (client.js / agent) is tool ko invoke karega tab yeh async handler chalega
    async ({ title, start, end }) => {

        // Incoming parameters se event object banakar in-memory list mein save kar rahe hain
        const event = { title, start, end };
        EVENTS.push(event);

        // MCP protocol ke format mein response return kar rahe hain taaki client/LLM isko padh sake
        return {
            content: [
                {
                    type: "text",
                    text: `Event created: ${title} from ${start} to ${end}`
                }
            ]
        }
    }
)

// Standard input/output (stdio) transport banaya hai kyunki client.js is file ko child process ki tarah spawn karta hai
const transport = new StdioServerTransport();
// Server ko transport se connect karke incoming tool requests listen karna start kar rahe hain
await server.connect(transport);