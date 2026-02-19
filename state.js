export const state = JSON.parse(localStorage.getItem("state")) || { n: 0 };
export function save() {
	localStorage.setItem("state", JSON.stringify(state));
}
