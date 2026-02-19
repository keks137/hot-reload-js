import { state } from "./state.js";

export function tick() {
	++state.n;
}
