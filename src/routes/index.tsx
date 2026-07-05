import { createFileRoute } from "@tanstack/react-router";
import { loadPyodide } from "pyodide";
import { useEffect } from "react";

export const Route = createFileRoute("/")({
	component: RouteComponent,
});

function RouteComponent() {
	useEffect(() => {
		const asyncInit = async () => {
			console.log("Want free Voucher? answer the code below using python");
			console.log(`Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

You may assume that each input would have exactly one solution, and you may not use the same element twice. You must return the answer in order.`);
			console.log(
				"to answer just call window.answerPy function and put your python code there then print the answer. Here the example",
			);
			console.log(`window.answerPy(\`
import random

# Generate 10 random integers between 1 and 100
numbers = [random.randint(1, 100) for _ in range(10)]

print(numbers)\`)`);
			const pyodide = await loadPyodide({
				indexURL: "https://cdn.jsdelivr.net/npm/pyodide@314.0.2",
			});
			window.answerPy = (pythonCode: string) => {
				return pyodide.runPython(pythonCode);
			};
		};
		asyncInit();
	}, []);
	return <div>Hello "/"!</div>;
}
