/// <reference types='@dcloudio/types' />
import 'vue'

declare module '@vue/runtime-core' {
	type Hooks = App.AppInstance & Page.PageInstance

	interface ComponentCustomOptions extends Hooks { }
}

declare module '@vue/shared' {
	const defaultExport : any; // 根据实际情况调整类型
	export default defaultExport;
}