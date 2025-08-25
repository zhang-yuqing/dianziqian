/* 根据提供字段去重合并对象数组 */
export function uniqueByfields(arr1 : any[], arr2 : any[], fields : string, reverse : boolean = false) {
	return arr1.concat(arr2).reduce((acc, current) => {
		const x = acc.find((item : any) => item[fields] === current[fields]);
		if (!x) {
			acc.push(current);
		} else {
			// 如果存在相同的 id，可以选择保留哪个对象
			// 这里选择保留 array1 中的对象
			if (reverse) {
				Object.assign(current, x);
				return
			}
			Object.assign(x, current);
		}
		return acc;
	}, []);
}