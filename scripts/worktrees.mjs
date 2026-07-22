// Mapa de los worktrees del repo: la URL de cada app y si responde. Pensado
// para el reto de paralelizar: tres features a la vez y cero memoria de qué
// puerto era cada una. Se invoca con `./cly worktrees` (o `npm run worktrees`
// desde cualquier árbol) y solo usa builtins de Node: no requiere npm install.
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { basename, join } from "node:path";
import { Socket } from "node:net";

function worktrees() {
	const porcelain = execSync("git worktree list --porcelain", { encoding: "utf8" });
	const trees = [];
	let current = null;
	for (const line of porcelain.split("\n")) {
		if (line.startsWith("worktree ")) current = { path: line.slice("worktree ".length) };
		else if (line === "" && current) {
			trees.push(current);
			current = null;
		}
	}
	return trees;
}

// Sin PORT en .env.local (árbol principal) la app usa el 3000 de siempre.
function portOf(tree) {
	try {
		const match = readFileSync(join(tree.path, ".env.local"), "utf8").match(/^PORT=(\d+)$/m);
		if (match) return Number(match[1]);
	} catch {}
	return 3000;
}

function isListening(port) {
	return new Promise((resolve) => {
		const socket = new Socket();
		socket.setTimeout(500);
		socket.once("connect", () => {
			socket.destroy();
			resolve(true);
		});
		socket.once("error", () => resolve(false));
		socket.once("timeout", () => {
			socket.destroy();
			resolve(false);
		});
		socket.connect(port, "127.0.0.1");
	});
}

const rows = await Promise.all(
	worktrees().map(async (tree, index) => {
		const port = portOf(tree);
		return {
			worktree: index === 0 ? `${basename(tree.path)} (principal)` : basename(tree.path),
			app: `http://localhost:${port}`,
			estado: (await isListening(port)) ? "✓ levantada" : "✗ parada",
		};
	}),
);

const headers = { worktree: "WORKTREE", app: "APP", estado: "ESTADO" };
const width = (key) => Math.max(headers[key].length, ...rows.map((row) => row[key].length));
const line = (row) =>
	["worktree", "app", "estado"].map((key) => row[key].padEnd(width(key))).join("  ");

console.log(line(headers));
for (const row of rows) console.log(line(row));
