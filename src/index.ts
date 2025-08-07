
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { config } from "dotenv";
import MCPClient from "./Class/MCPClient";
config();

async function main () {
    console.log("Client is starting...");
    const transport = new StdioClientTransport({
        command: "node",
        args: [process.env.STDIO_SERVER_PATH || "dist/index.js"]
    });

    const MCPClientObject =  new MCPClient();
    MCPClientObject.connectToServer(transport);
    const results = await MCPClientObject.run("Explica la siguiente funcion en detalle: ((text: string) => { console.log(text); })('Hello, world!');");
    console.log("Result of tool call:");
    console.log(results);
  // Additional initialization or setup can be done here
}

main().catch((error) => {
    console.error("An error occurred:", error);
    process.exit(1);
});
