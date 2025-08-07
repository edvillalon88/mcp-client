
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import { config } from "dotenv";
config();

async function main () {
    console.log("Client is starting...");
    const transport = new StdioClientTransport({
        command: "node",
        args: [process.env.STDIO_SERVER_PATH || "dist/index.js"]
    });

    const client = new Client(
    {
        name: "example-client",
        version: "1.0.0"
    }
    );

    await client.connect(transport);

 

    // list tools
    const tools = await client.listTools();
    console.log("Tools:");
    console.log(tools);
    /**
    Call to read a resource
    const resource = await client.readResource({
            uri: "file:///example.txt"
        });
     */

    /**
    call prompt
    const promptResult = await client.getPrompt({
        name: "review-code",
        arguments: {
            code: "console.log(\"Hello world\")"
        }
    });
     */

    // Call a tool
    const result = await client.callTool({
        name: "explicarFuncion",
        arguments: {
            functionCode: "() => { console.log('Hello, world!'); }"
        }
    });
    console.log("Result of tool call:");
    console.log(result);
  // Additional initialization or setup can be done here
}

main().catch((error) => {
    console.error("An error occurred:", error);
    process.exit(1);
});
