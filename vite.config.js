/*
 * @Author: xixiao
 * @Date: 2025-10-30 11:25:11
 * @LastEditors: xixiao
 * @LastEditTime: 2025-10-30 14:48:34
 * @FilePath: /galaxy_alliance/vite.config.js
 * @Description: 
 * @Hint: 
 * 
 * Copyright (c) 2025 by 南京三零幺科技有限公司, All Rights Reserved. 
 */
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    host: '0.0.0.0', // 允许外部访问
    port: 5173, // 端口号（默认5173）
    strictPort: false, // 如果端口被占用，尝试下一个可用端口
  }
})
