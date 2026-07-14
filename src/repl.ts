import { State } from "./state.js";

export function cleanInput(input: string): string[] {
  return input.toLowerCase().trim().split(" ").filter(Boolean);
}

export function startREPL(state: State) {
  const { rl, commands } = state;

  rl.prompt();

  rl.on("line", async (line) => {
    const words = cleanInput(line);
    const [commandName, ...args] = words;

    if (words.length === 0) {
      rl.prompt();
      return;
    }

    const command = commands[commandName];

    if (command) {
      try {
        await command.callback(state, ...args);
      } catch (err) {
        console.log(err);
      }
    } else {
      console.log("Unknown command");
    }

    rl.prompt();
  });
}
