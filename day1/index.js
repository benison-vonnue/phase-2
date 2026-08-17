import process from "node:process";
import os from "node:os";
export function getAllArguements() {
    return process.argv.slice(2);
}
const args = getAllArguements();
export const commandCallbacks = {
    "--help": () => {
        console.log("Commands: ");
        console.log("--version | -v");
        console.log("--os");
        console.log("--memory");
        console.log("--dir");
        console.log("--env");
    },
    "--version": () => {
        console.log("System Version : ");
        console.log(`${os.version()}`);
    },
    "--os": () => {
        console.log(`System OS : ${os.release()}, ${os.platform}`);
    },
    "--memory": () => {
        console.log(`Total Memory: ${os.totalmem()}, Free Memory: ${os.freemem()}`);
    },
    "--dir": () => {
        console.log(`Current Directory: ${process.cwd()}`);
    },
    "--env": () => {
        console.log(`Environment: ${process.env.NODE_ENV ?? "Development"}`);
    },
    "--json": () => {
        const data = {
            version: `System Version : ${os.version()}`,
            os: `System OS : ${os.release()}, ${os.platform}`,
            memory: `Total Memory: ${os.totalmem()}, Free Memory: ${os.freemem()}`,
            dir: `Current Directory: ${process.cwd()}`,
            env: `Environment: ${process.env.NODE_ENV ?? "Development"}`,
        };
        console.log(JSON.stringify(data, null, 2));
    },
};
args.forEach((element) => {
    switch (element) {
        case "--help":
            commandCallbacks["--help"]();
            break;
        case "--version":
            commandCallbacks["--version"]();
            break;
        case "-v":
            commandCallbacks["--version"]();
            break;
        case "--os":
            commandCallbacks["--os"]();
            break;
        case "--memory":
            commandCallbacks["--memory"]();
            break;
        case "--dir":
            commandCallbacks["--dir"]();
            break;
        case "--env":
            commandCallbacks["--env"]();
            break;
        case "--json":
            commandCallbacks["--json"]();
            break;
    }
});
