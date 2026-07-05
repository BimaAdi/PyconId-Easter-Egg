export {};

declare global {
	interface Window {
		answerPy: (pythonCode: string) => void;
	}
}
