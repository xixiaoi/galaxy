/*
 * @Author: xixiao
 * @Date: 2025-10-30 11:42:15
 * @LastEditors: xixiao
 * @LastEditTime: 2025-11-06 15:05:41
 * @FilePath: /galaxy_alliance/src/values/apps.ts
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

const apps: IAppInfo[] = [
  {
    name: "便单",
    icon: getIconPath("便单"),
    appLink: "https://appgallery.huawei.com/app/detail?id=cn.biandangroup.biandan"
  },
  {
    name: "快手笔",
    icon: getIconPath("快手笔"),
    appLink: "https://appgallery.huawei.com/app/detail?id=com.raybell.notraw&channelId=SHARE&source=appshare"
  },
  {
    name: "灵动小组件",
    icon: getIconPath("灵动小组件"),
    appLink: "https://appgallery.huawei.com/app/detail?id=com.dream.nimble_widget_app&channelId=SHARE&source=appshare"
  },
  {
    name: "流舟",
    icon: getIconPath("流舟"),
    appLink: "https://appgallery.huawei.com/app/detail?id=com.liuzho.file.explorer.hmos&channelId=SHARE&source=appshare"
  },
  {
    name: "MeoW",
    icon: getIconPath("MeoW"),
    appLink: "https://appgallery.huawei.com/app/detail?id=com.chuckfang.meow"
  },
  {
    name: "每日咖啡",
    icon: getIconPath("每日咖啡"),
    appLink: "https://appgallery.huawei.com/app/detail?id=cc.studio97.dailycafe"
  },
  {
    name: "轻倒数",
    icon: getIconPath("轻倒数"),
    appLink: "https://applink.tzonecoco.com/countdown"
  },
  {
    name: "轻木鱼",
    icon: getIconPath("轻木鱼"),
    appLink: "https://applink.tzonecoco.com/muyu"
  },
  {
    name: "设备信息",
    icon:  getIconPath("设备信息"),
    appLink: "https://appgallery.huawei.com/app/detail?id=com.liuzh.deviceinfo.hmos&channelId=SHARE&source=appshare"
  },
  {
    name: "素算",
    icon: getIconPath("素算"),
    appLink: "https://applink.tzonecoco.com/susuan"
  },
  {
    name: "溏心音乐",
    icon: getIconPath("溏心"),
    appLink: "https://appgallery.huawei.com/app/detail?id=com.salmon.sweetmusic"
  },
  {
    name: "一日记帐",
    icon: getIconPath("一日记账"),
    appLink: "https://appgallery.huawei.com/app/detail?id=com.ericple.onebill&channelId=SHARE&source=appshare"
  } ,
  {
    name: "悦览",
    icon: getIconPath("悦览"),
    appLink: "https://appgallery.huawei.com/app/detail?id=suiyue.yuelan.com&channelId=SHARE&source=appshare"
  },
  {
    name: "像素匠",
    icon: getIconPath("像素匠"),
    appLink: "https://appgallery.huawei.com/app/detail?id=com.soulharbor.pixelartisan&channelId=SHARE&source=appshare"
  }
]

export default apps 