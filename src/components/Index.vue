<script setup>
import { ref, computed } from 'vue'
import apps from '../values/apps'
import atomics from '../values/atomics'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

// 导入图片资源
import sparkleImage from '../assets/images/sparkle_image.png'
import galaxyLogo from '../assets/images/galaxy_logo.png'
import leftBraces from '../assets/images/left_braces.png'
import rightBraces from '../assets/images/right_braces.png'
import actionBannerSusuan from '../assets/images/action_banner_susuan.png'

const handleAppClick = (app) => {
  if (app.appLink) {
    window.open(app.appLink, '_blank')
  }
}

// 活动数据
const activities = ref([
  {
    id: 1,
    image: actionBannerSusuan
  }
])

const handleBanner=(activities)=>{
  switch (activities.id) {
    case 1:
      // 打开素算计算器
      handleAppClick(apps.find(item=>item.name=="素算"))
      break;
  
    default:
      break;
  }

}

const swiperModules = [Navigation, Pagination, Autoplay]

// 根据活动数量判断是否启用循环和自动播放
const hasMultipleActivities = computed(() => activities.value.length > 1)
</script>

<template>
  <div class="home-container">
    <!-- Header -->
     <img class="sparkle-bg" :src="sparkleImage" alt="">
    <header class="header">
      <img style="width: 180px;object-fit: contain;margin-top: 30px;" :src="galaxyLogo" alt="">
      <p class="slogan">共建鸿蒙生态，打造优质、易用的鸿蒙应用！</p>
    </header>

    <!-- Recent Activities -->
    <section class="recent-activities">
      <div class="section-title-wrapper">
        <img class="brace-icon" :src="leftBraces" alt="">
        <span class="section-title">近期活动</span>
        <img class="brace-icon" :src="rightBraces" alt="">
      </div>
      <div class="swiper-container">
        <Swiper
          :modules="swiperModules"
          :slidesPerView="1"
          :spaceBetween="20"
          :centeredSlides="true"
          :loop="hasMultipleActivities"
          :initialSlide="0"
          :centeredSlidesBounds="hasMultipleActivities"
          :breakpoints="{
            450: {
              slidesPerView: hasMultipleActivities ? 2.2 : 1,
              spaceBetween: 20,
              centeredSlides: true,
            },
            800: {
              slidesPerView: hasMultipleActivities ? 3 : 1,
              spaceBetween: 24,
              centeredSlides: true,
            },
          }"
          :autoplay="hasMultipleActivities ? {
            delay: 5000,
            disableOnInteraction: false,
          } : false"
          :pagination="false"
          :navigation="false"
          class="activity-swiper"
        >
          <SwiperSlide v-for="activity in activities" :key="activity.id">
             <div class="activity-card-wrapper" >
                <img class="activity-card" @click="handleBanner(activity)" :src="activity.image" alt="">
             </div>
          </SwiperSlide>
        
        </Swiper>
      </div>
    </section>

    <!-- Apps Grid -->
    <section class="apps-section">
      <div class="section-title-wrapper">
        <img class="brace-icon" :src="leftBraces" alt="">
        <span class="section-title">星河联盟APP</span>
        <img class="brace-icon" :src="rightBraces" alt="">
      </div>
      <div class="apps-grid">
        <div 
          v-for="app in apps" 
          :key="app.name"
          class="app-item"
          @click="handleAppClick(app)"
        >
          <div class="app-icon-wrapper">
            <img :src="app.icon" :alt="app.name" class="app-icon" />
          </div>
          <p class="app-name">{{ app.name }}</p>
        </div>
      </div>
    </section>

    <!-- Apps Grid -->
    <section class="apps-section">
      <div class="section-title-wrapper">
        <img class="brace-icon" :src="leftBraces" alt="">
        <span class="section-title">星河联盟元服务</span>
        <img class="brace-icon" :src="rightBraces" alt="">
      </div>
      <div class="apps-grid">
        <div 
          v-for="app in atomics" 
          :key="app.name"
          class="app-item"
          @click="handleAppClick(app)"
        >
          <div class="app-icon-wrapper">
            <img :src="app.icon" :alt="app.name" class="app-icon" />
          </div>
          <p class="app-name">{{ app.name }}</p>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-container {
  width: 100%;
  max-width: 100vw;
  min-height: 100vh;
  background: linear-gradient(180deg, #DAE4F5 11%, #F7FAFC 32%, #F1F5F8 100%);
  padding: clamp(12px, 3vw, 20px);
  padding-bottom: clamp(40px, 8vw, 60px);
  box-sizing: border-box;
  position: relative;
}

.home-container > * {
  max-width: 100%;
}

.sparkle-bg {
  width: 100%;
  max-width: 100%;
  height: auto;
  object-fit: contain;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 0;
  pointer-events: none;
}

.header {
  text-align: center;
  position: relative;
  margin-bottom: clamp(20px, 4vw, 30px);
  z-index: 1;
}

.logo-wrapper {
  display: flex;
  justify-content: center;
  margin-bottom: clamp(8px, 1.5vw, 10px);
}

.logo {
  width: clamp(50px, 12vw, 60px);
  height: clamp(50px, 12vw, 60px);
  border-radius: 50%;
  background: linear-gradient(135deg, #e0e0e0 0%, #f0f0f0 100%);
  border: 2px dashed #999;
  position: relative;
}

.logo::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 50%;
  height: 50%;
  border-radius: 50%;
  background: #ccc;
}

.title {
  font-size: clamp(20px, 5vw, 28px);
  font-weight: 600;
  color: #333;
  margin: clamp(8px, 1.5vw, 10px) 0;
}

.close-btn {
  position: absolute;
  top: 0;
  right: 0;
  background: none;
  border: none;
  font-size: clamp(24px, 6vw, 32px);
  color: #666;
  cursor: pointer;
  width: clamp(32px, 8vw, 40px);
  height: clamp(32px, 8vw, 40px);
  line-height: 1;
  padding: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.close-btn:hover {
  color: #333;
}

.close-btn:active {
  opacity: 0.7;
}

.slogan {
  font-size: clamp(12px, 2.8vw, 14px);
  color: #8B99B4;
  padding: 0 clamp(10px, 2vw, 20px);
}

.section-title-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: clamp(6px, 1.5vw, 10px);
  margin: clamp(15px, 3vw, 25px) 0;
  margin-bottom: clamp(20px, 5vw, 30px);
}

.section-title {
  font-size: 18px;
  color: #3D3D3D;
  font-weight: bold;
  margin: 0;
  line-height: 1;
}

.brace-icon {
  width: 10px;
  object-fit: contain;
  display: block;
}

.recent-activities {
  margin-bottom: clamp(30px, 6vw, 40px);
  position: relative;
  z-index: 1;
}

.swiper-container {
  position: relative;
  width: 100%;
  max-width: 100%;
  overflow: hidden;
}

.activity-swiper {
  width: 100%;
  max-width: 100%;
  overflow: hidden;
}

.activity-swiper :deep(.swiper-wrapper) {
  display: flex;
  align-items: center;
}

.activity-swiper :deep(.swiper-slide) {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.4s ease;
}

/* 450-800px之间：显示2.5个slide，中间完整，两边各一半 */
@media (min-width: 450px) and (max-width: 799px) {
  .activity-swiper :deep(.swiper-slide) {
    opacity: 0.6;
    transform: scale(0.9);
    transition: all 0.4s ease;
  }

  .activity-swiper :deep(.swiper-slide-active) {
    opacity: 1;
    transform: scale(1);
    z-index: 10;
  }

  /* .activity-swiper :deep(.swiper-slide-active) .activity-card {
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  } */
}

/* 800px以上：显示3个slide */
@media (min-width: 800px) {
  .activity-swiper :deep(.swiper-slide) {
    opacity: 0.6;
    transform: scale(0.85);
    transition: all 0.4s ease;
  }

  .activity-swiper :deep(.swiper-slide-active) {
    opacity: 1;
    transform: scale(1);
    z-index: 10;
  }

  /* .activity-swiper :deep(.swiper-slide-active) .activity-card {
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  } */
}

.activity-swiper :deep(.swiper-button-next),
.activity-swiper :deep(.swiper-button-prev) {
  color: #333;
  background: rgba(255, 255, 255, 0.9);
  width: clamp(36px, 8vw, 44px);
  height: clamp(36px, 8vw, 44px);
  border-radius: 50%;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  transition: all 0.3s;
}

.activity-swiper :deep(.swiper-button-next):hover,
.activity-swiper :deep(.swiper-button-prev):hover {
  background: rgba(255, 255, 255, 1);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.activity-swiper :deep(.swiper-button-next::after),
.activity-swiper :deep(.swiper-button-prev::after) {
  font-size: clamp(16px, 3.5vw, 20px);
  font-weight: bold;
}

.activity-swiper :deep(.swiper-pagination) {
  bottom: 0 !important;
}

.activity-swiper :deep(.swiper-pagination-bullet) {
  width: clamp(8px, 1.8vw, 12px);
  height: clamp(8px, 1.8vw, 12px);
  background: rgba(0, 0, 0, 0.3);
  opacity: 1;
}

.activity-swiper :deep(.swiper-pagination-bullet-active) {
  background: #333;
}

.activity-card-wrapper {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.activity-card {
  width: 100%;
  height: auto;
  border-radius: clamp(12px, 3vw, 16px);
  object-fit: cover;
  display: block;
}

/* 450-800px之间：限制图片宽度 */
@media (min-width: 450px) and (max-width: 799px) {
  .activity-card-wrapper {
    padding: 0 clamp(4px, 1vw, 8px);
  }

  .activity-card {
    max-width: clamp(400px, 35vw, 400px);
  }
}

/* 大屏幕才限制宽度并添加边距 */
@media (min-width: 800px) {
  .activity-card-wrapper {
    padding: 0 clamp(4px, 1vw, 8px);
  }

  .activity-card {
    max-width: clamp(400px, 30vw, 500px);
  }
}

.activity-content {
  display: flex;
  gap: clamp(16px, 4vw, 24px);
  align-items: flex-start;
}

.activity-left {
  flex-shrink: 0;
}

.phone-illustration {
  position: relative;
  width: clamp(80px, 20vw, 120px);
  height: clamp(130px, 35vw, 200px);
}

.phone-screen {
  width: 100%;
  height: 100%;
  background: #fff;
  border-radius: clamp(8px, 2vw, 12px);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.calculator-icon {
  font-size: clamp(32px, 8vw, 48px);
  color: #666;
  font-weight: bold;
}

.floating-icons {
  position: absolute;
  top: clamp(-8px, -2vw, -10px);
  right: clamp(-8px, -2vw, -10px);
  display: flex;
  flex-direction: column;
  gap: clamp(3px, 0.8vw, 5px);
}

.icon-dot {
  width: clamp(8px, 2vw, 12px);
  height: clamp(8px, 2vw, 12px);
  border-radius: 50%;
  background: #ff6b6b;
}

.icon-dot:nth-child(2) {
  background: #4ecdc4;
}

.icon-dot:nth-child(3) {
  background: #ffe66d;
}

.activity-label {
  margin-top: clamp(8px, 1.5vw, 10px);
  font-size: clamp(10px, 2.2vw, 12px);
  color: #333;
  background: rgba(255, 255, 255, 0.8);
  padding: clamp(3px, 0.8vw, 4px) clamp(8px, 2vw, 12px);
  border-radius: clamp(8px, 2vw, 12px);
  display: inline-block;
}

.activity-right {
  flex: 1;
  min-width: 0;
}

.activity-title {
  font-size: clamp(18px, 4.5vw, 24px);
  font-weight: 600;
  color: #333;
  margin: 0 0 clamp(6px, 1.5vw, 10px) 0;
  line-height: 1.3;
}

.activity-subtitle {
  font-size: clamp(14px, 3.2vw, 16px);
  color: #333;
  margin: 0 0 clamp(6px, 1.5vw, 10px) 0;
  line-height: 1.4;
}

.activity-description {
  font-size: clamp(12px, 2.8vw, 14px);
  color: #555;
  margin: 0 0 clamp(12px, 3vw, 20px) 0;
  line-height: 1.6;
}
.activity-card-wrapper{
  display: flex;
  justify-content: center;
}

.experience-btn {
  background: #FFD700;
  color: #333;
  border: none;
  border-radius: clamp(8px, 2vw, 12px);
  padding: clamp(10px, 2.2vw, 12px) clamp(16px, 4vw, 24px);
  font-size: clamp(14px, 3.2vw, 16px);
  font-weight: 600;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: clamp(6px, 1.5vw, 8px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  transition: transform 0.2s;
  white-space: nowrap;
}

.experience-btn:active {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.calc-icon {
  font-size: clamp(14px, 3.5vw, 18px);
}

.apps-section {
  margin-top: clamp(40px, 10vw, 50px);
  position: relative;
  z-index: 1;
}

.apps-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  column-gap: clamp(8px, 2vw, 24px);
  row-gap: clamp(20px, 5vw, 40px);
  max-width: 1600px;
  margin: 0 auto;
  padding: 0 clamp(8px, 2vw, 0);
}

.app-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  transition: transform 0.2s;
  -webkit-tap-highlight-color: transparent;
  outline: none;
  user-select: none;
}

.app-item:active {
  transform: translateY(-6px);
}

.app-icon-wrapper {
  width: 100%;
  max-width: clamp(60px, 15vw, 80px);
  aspect-ratio: 1;
  border-radius: clamp(12px, 3vw, 16px);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: clamp(6px, 1.5vw, 8px);
  overflow: hidden;
}

.app-icon {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.app-name {
  font-size: clamp(11px, 2.5vw, 14px);
  color: #333;
  margin: 0;
  text-align: center;
  line-height: 1.3;
  word-break: keep-all;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  max-width: 100%;
}

/* 平板适配 */
@media (min-width: 769px) and (max-width: 1024px) {
  .apps-grid {
    grid-template-columns: repeat(5, 1fr);
    column-gap: clamp(16px, 2.5vw, 20px);
    row-gap: clamp(24px, 5vw, 40px);
  }
}

/* 移动端隐藏导航按钮 */
@media (max-width: 768px) {
  .activity-swiper :deep(.swiper-button-next),
  .activity-swiper :deep(.swiper-button-prev) {
    display: none;
  }
}

/* 中等屏幕适配 */
@media (min-width: 1025px) and (max-width: 1440px) {
  .apps-grid {
    grid-template-columns: repeat(6, 1fr);
    column-gap: clamp(20px, 2.5vw, 24px);
    row-gap: clamp(28px, 5vw, 44px);
  }

  .app-item:hover {
    transform: translateY(-4px);
  }

  .experience-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  }
}

/* 大屏幕适配 */
@media (min-width: 1441px) {
  .apps-grid {
    grid-template-columns: repeat(7, 1fr);
    column-gap: clamp(20px, 2.5vw, 24px);
    row-gap: clamp(28px, 5vw, 44px);
  }

  .app-item:hover {
    transform: translateY(-4px);
  }

  .experience-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  }
}

/* 超大屏幕适配 */
@media (min-width: 1920px) {
  .apps-grid {
    grid-template-columns: repeat(8, 1fr);
    row-gap: clamp(32px, 5vw, 48px);
  }
}

/* 横屏模式 */
@media (orientation: landscape) and (max-height: 600px) {
  .home-container {
    padding: clamp(8px, 2vw, 12px);
  }

  .header {
    margin-bottom: clamp(12px, 2vw, 20px);
  }

  .recent-activities {
    margin-bottom: clamp(20px, 4vw, 30px);
  }

  .apps-section {
    margin-top: clamp(20px, 4vw, 30px);
  }
}
</style>
