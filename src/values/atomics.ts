/*
 * @Author: xixiao
 * @Date: 2025-10-30 11:42:15
 * @LastEditors: xixiao
 * @LastEditTime: 2025-11-07 18:05:19
 * @FilePath: /galaxy_alliance/src/values/atomics.ts
 * @Description: 
 * @Hint: 
 * 
 * Copyright (c) 2025 by 南京三零幺科技有限公司, All Rights Reserved. 
 */

import type { IAppInfo } from '../interface/index'

// 使用 import.meta.glob 批量导入所有图标
const iconModules = import.meta.glob('../assets/icons/*.png', { eager: true, import: 'default' }) as Record<string, string>

// 图标名称到路径的映射
const iconMap: Record<string, string> = {}

// 构建图标映射表
Object.keys(iconModules).forEach((path) => {
  const fileName = path.split('/').pop()?.replace('.png', '') || ''
  iconMap[fileName] = iconModules[path] as string
})

// 获取图标路径
function getIconPath(name: string): string {
  return iconMap[name] || ''
}

const atomics: IAppInfo[] = [
  {
    name: "云账本",
    icon: getIconPath("云账本"),
    appLink: "https://h5hosting-drcn.dbankcdn.cn/cch5/ScenarizedDist/filePage/dist/index.html#/filePageMain?id=RWHuzyrVmV2Mn4p/L9EJ6BPocq/REcJetDALZxNc3XI="
  },
  {
    name: "日出日落时间",
    icon: getIconPath("日出日落时间"),
    appLink: "https://h5hosting-drcn.dbankcdn.cn/cch5/ScenarizedDist/filePage/dist/index.html#/filePageMain?id=cxqKXjPji5dvd5OrifRnbNpdWjhhKFfJcDCvY/PQ5to="
  },
  {
    name: "多功能计算器",
    icon: getIconPath("多功能计算器"),
    appLink: "https://h5hosting-drcn.dbankcdn.cn/cch5/ScenarizedDist/filePage/dist/index.html#/filePageMain?id=y7DsEAvECT5b4tfOcNEZQUE8Bvm1ARpmkTAdR4FOyWI="
  },
  {
    name: "轻Ai-证件照生成",
    icon: getIconPath("轻Ai-证件照生成"),
    appLink: "https://h5hosting-drcn.dbankcdn.cn/cch5/ScenarizedDist/filePage/dist/index.html#/filePageMain?id=aTdChH5KxNt/1itgd7q1IYc44VhniKKTokNnduLqHlU="
  },
  {
    name: "轻木鱼lite",
    icon: getIconPath("轻木鱼lite"),
    appLink: "https://h5hosting-drcn.dbankcdn.cn/cch5/ScenarizedDist/filePage/dist/index.html#/filePageMain?id=/VYEkY3Ul7Kv9EAp8coCoBNLbwDtGmJZxhrrD5vqGig="
  }
]

export default atomics 