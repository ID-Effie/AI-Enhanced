// 告诉 TypeScript 这个项目是运行在 Vite 环境下的。
/// <reference types="vite/client" />
// 声明一个模块规范
declare module '*.vue' {
  // 它告诉 TS，所有的 Vue 组件其实都有一个共同的内部结构
  import type { DefineComponent } from 'vue'
  // 定义 Vue 组件的通用模型
  /** 它定义了一个叫 component 的变量，并告诉 TS 它是一个 Vue 组件。
   * {}：表示这个组件默认没有特定的属性（Props）。
   * {}：表示默认没有特定的原始数据。
   * any：表示其他内容可以是任何类型
   */
  const component: DefineComponent<{}, {}, any>
  export default component
}
