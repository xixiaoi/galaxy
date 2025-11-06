<!--
 * @Author: xixiao
 * @Date: 2025-10-30 11:25:11
 * @LastEditors: xixiao
 * @LastEditTime: 2025-10-30 16:42:43
 * @FilePath: /galaxy_alliance/src/App.vue
 * @Description: 
 * @Hint: 
 * 
 * Copyright (c) 2025 by 南京三零幺科技有限公司, All Rights Reserved. 
-->
<script setup>
import Index from './components/Index.vue'
</script>

<template>
  <Index />
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 0;
  background-color: #f5f5f5;
  width: 100%;
  max-width: 100vw;
  height: 100vh;
  overflow: hidden;
  position: fixed;
  top: 0;
  left: 0;
}

#app {
  width: 100%;
  max-width: 100vw;
  height: 100vh;
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE and Edge */
}

/* 隐藏 WebKit 浏览器的滚动条 */
#app::-webkit-scrollbar {
  display: none;
}

html {
  overflow: hidden;
  width: 100%;
  max-width: 100vw;
}
</style>
