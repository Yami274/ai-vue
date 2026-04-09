<template>
<<<<<<< HEAD
  <!-- 认证页布局：左侧品牌介绍，右侧显示登录/注册页面。 -->
=======
>>>>>>> f6542e7 (first-version)
  <div class="auth-layout">
    <section class="left-section">
      <div class="content">
        <h1 class="title">欢迎来到 AI心理健康助手</h1>
        <p class="text">我们希望用更有温度的 AI 陪你记录情绪、整理思绪、慢慢找回内在力量。</p>
        <div class="robot">
          <img
            src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png"
            alt="robot"
            width="70"
            height="70"
          />
        </div>
      </div>
    </section>
    <section class="right-section">
      <router-view />
    </section>
  </div>
</template>

<style scoped lang="scss">
<<<<<<< HEAD
/* 布局样式：控制认证页左右分栏和视觉效果。 */
=======
>>>>>>> f6542e7 (first-version)
.auth-layout {
  display: flex;

  .left-section {
    display: flex;
    justify-content: center;
    align-items: center;
    flex: 1;
    background: linear-gradient(90deg, rgb(74, 156, 140) 0%, rgb(61, 138, 122) 100%) rgba(74, 156, 140, 0.95);
    height: 100vh;

    .content {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;

      .title {
        margin-bottom: 20px;
        font-size: 40px;
        font-weight: bold;
        color: #fff;
      }

      .text {
        margin-bottom: 20px;
        width: 460px;
        font-size: 20px;
        color: #fff;
        text-align: center;
      }

      .robot {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 160px;
        height: 160px;
        border-radius: 50%;
        border: 2px solid rgba(255, 255, 255, 0.2);
        background: linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.05) 100%);
        box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.3);
      }
    }
  }

  .right-section {
    display: flex;
    justify-content: center;
    align-items: center;
    flex: 1;
    height: 100vh;
    background-color: #fff;
  }
}
</style>
