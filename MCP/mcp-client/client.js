// Local aur remote MCP servers se connect karke unke tools ko LangChain format mein load karne ke liye import kiya hai
import { MCPAdapter } from "@langchain/mcp-adapters";
// Loaded MCP tools ke saath LangChain agent initialize karne ke liye import kiya hai
// NOTE: "createAgent" abhi file mein kahin use nahi hua hai (unused import)
import { createAgent } from "langchain"


// Multi-server MCP client configure kar rahe hain; yeh ek saath local aur remote dono servers manage karta hai
const adapter = new MCPAdapter({
    servers: {
        // Local server: adapter spawns it as a child process (stdio)
        // Yeh config "../mcp-server/server.js" ko node se run karke stdin/stdout ke through connect karti hai
        // NOTE: Relative path "../mcp-server/server.js" current working directory (mcp-client/) par depend karta hai; kisi aur folder se script run karne par path break hoga
        calendar: {
            command: "node",
            args: ["../mcp-server/server.js"],
        },
        // Remote server: Streamable HTTP is the default for a url
        // Yeh config external HTTP endpoint se MCP tools fetch karti hai (koi local process spawn nahi hota)
        docs: {
            url: "https://docs.langchain.com/mcp",
        },
    },
});

// Sabhi configured servers ("calendar" aur "docs") se initialize/handshake karke available tools ki list fetch kar rahe hain
// Output: LangChain-compatible DynamicStructuredTool objects ka array
// NOTE: Agar ek bhi server (jaise calendar ya remote docs) fail hota hai, toh yeh line MCPClientError throw karegi
const tools = await adapter.listTools();

// Fetched tools ka structure aur names console par verify karne ke liye log kar rahe hain
console.log("Available tools:", tools);