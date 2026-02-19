import { state, save } from "./state.js";
const bust = "?t=" + Date.now();

const ui = await fetch("ui.html" + bust).then((r) => r.text());
document.getElementById("ui").outerHTML = ui;

let logic = await import("./logic.js" + bust);

setInterval(() => {
	logic.tick();
	document.getElementById("n").textContent = state.n;
}, 1000);

document.addEventListener("keydown", async (e) => {
	if (e.key === "h") {
		logic = await import("./logic.js?" + Date.now());
		const res = await fetch("ui.html?" + Date.now());
		document.getElementById("ui").outerHTML = await res.text();
	}
});
window.addEventListener("beforeunload", save);
