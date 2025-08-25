export function debounce<T extends (...args : any[]) => any>(func : T, wait : number) : T {
	let timeout : NodeJS.Timeout | null = null;

	return function (this : any, ...args : any[]) {
		const context = this;

		if (timeout) {
			clearTimeout(timeout);
		}

		timeout = setTimeout(() => {
			func.apply(context, args);
		}, wait);
	} as T;
}