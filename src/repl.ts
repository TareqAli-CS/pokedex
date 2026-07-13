import * as readline from "node:readline";
import { getCommands } from "./commands.js";

export function cleanInput(input: string): string[] {
  return input.toLowerCase().trim().split(" ").filter(Boolean);
}

export function startREPL() {
  const commands = getCommands();

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  rl.prompt();

  rl.on("line", (line) => {
    const words = cleanInput(line);

    if (words.length === 0) {
      rl.prompt();
      return;
    }

    const command = commands[words[0]];

    if (command) {
      try {
        command.callback(commands);
      } catch (err) {
        console.log(err);
      }
    } else {
      console.log("Unknown command");
    }

    rl.prompt();
  });
}
