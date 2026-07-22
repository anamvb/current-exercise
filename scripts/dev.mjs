// `next dev` elige el puerto ANTES de leer .env.local, así que el PORT que
// escribe el hook de worktrees no le llegaría. Este lanzador lo lee él mismo
// y se lo pasa con -p. Sin PORT (árbol principal), Next usa el 3000 de siempre.
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";

let port = "3000";
try {
	const match = readFileSync(".env.local", "utf8").match(/^PORT=(\d+)$/m);
	if (match) port = match[1];
} catch {
	// Sin .env.local: puerto por defecto.
}

const child = spawn("npx", ["cross-env", "WATCHPACK_POLLING=true", "next", "dev", "-p", port], {
	stdio: "inherit",
	shell: process.platform === "win32",
});

child.on("exit", (code) => process.exit(code ?? 0));
