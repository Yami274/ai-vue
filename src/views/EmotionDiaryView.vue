<template>
  <div class="emotionDiary-container">
<<<<<<< HEAD
    <!-- 情绪日记页：记录当日情绪并提交保存。 -->
=======
>>>>>>> f6542e7 (first-version)
    <div class="header-section">
      <div class="header-content">
        <el-icon :size="26"><Notebook /></el-icon>
        <h2>情绪日记</h2>
      </div>
      <p>记录你的情绪变化，帮助你更好地觉察自我。</p>
    </div>

    <div class="content">
      <div class="diary-card">
        <div class="title">今天的你，是什么心情？</div>

        <div class="section">
          <p>选择最贴近你状态的情绪等级</p>
          <div class="emotion-grid">
            <div
              v-for="(emotion, idx) in emotionStatus"
              :key="emotion"
              class="emotion-card"
              :class="{ selected: formData.moodScore === idx + 1 }"
              @click="handleSelectMood(idx + 1, emotion)"
            >
              <img class="emotion-icon" :src="emotionIconMap[emotion] || defaultEmotionIcon" :alt="emotion" />
              <div class="emotion-name">{{ emotion }}</div>
            </div>
          </div>
        </div>

        <el-form ref="formRef" :model="formData" :rules="rules" label-position="top" class="detail-form">
          <el-row :gutter="20">
            <el-col :span="12">
              <el-form-item class="form-label" label="记录日期" prop="diaryDate">
                <el-date-picker
                  v-model="formData.diaryDate"
                  type="date"
                  value-format="YYYY-MM-DD"
                  placeholder="请选择日期"
                  style="width: 100%"
                />
              </el-form-item>
            </el-col>
            <el-col :span="12">
              <el-form-item class="form-label" label="主导情绪" prop="dominantEmotion">
                <el-input v-model="formData.dominantEmotion" placeholder="例如：平静、焦虑、愉悦" />
              </el-form-item>
            </el-col>
          </el-row>

          <el-form-item class="form-label" label="情绪触发因素" prop="emotionTriggers">
            <el-input v-model="formData.emotionTriggers" placeholder="今天是什么引发了你的主要情绪？" />
          </el-form-item>

          <el-form-item class="form-label" label="今日感想" prop="diaryContent">
            <el-input
              v-model="formData.diaryContent"
              type="textarea"
              :rows="6"
              maxlength="1000"
              show-word-limit
              placeholder="写下今天想对自己说的话..."
            />
          </el-form-item>

          <div class="life-indicators">
            <div class="indicator-group">
              <el-form-item class="form-label" label="睡眠质量（1-10）" prop="sleepQuality">
                <el-slider v-model="formData.sleepQuality" :min="1" :max="10" show-input />
              </el-form-item>
            </div>
            <div class="indicator-group">
              <el-form-item class="form-label" label="压力水平（1-10）" prop="stressLevel">
                <el-slider v-model="formData.stressLevel" :min="1" :max="10" show-input />
              </el-form-item>
            </div>
          </div>

          <div class="action-buttons">
            <el-button type="primary" size="large" :loading="submitting" @click="handleSubmit">保存日记</el-button>
          </div>
        </el-form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
<<<<<<< HEAD
// 情绪日记脚本：维护表单状态并提交保存请求。
=======
>>>>>>> f6542e7 (first-version)
import { ElMessage } from 'element-plus'
import { Notebook } from '@element-plus/icons-vue'
import { upsertEmotionDiaryRequest } from '../utils/request'
import excitedIcon from '../assets/images/兴奋.png'
import confusedIcon from '../assets/images/困惑.png'
import calmIcon from '../assets/images/平静.png'
import happyIcon from '../assets/images/开心.png'
import sadIcon from '../assets/images/悲伤.png'
import surpriseIcon from '../assets/images/惊讶.png'
import anxiousIcon from '../assets/images/焦虑.png'
import tiredIcon from '../assets/images/疲惫.png'

const emotionStatus = ['绝望崩溃', '消沉抑郁', '焦虑烦躁', '低落不悦', '平静淡然', '轻松惬意', '愉悦舒心', '欢欣满足', '兴奋欣喜', '极致幸福']
const defaultEmotionIcon = calmIcon
const emotionIconMap = {
  绝望崩溃: sadIcon,
  消沉抑郁: tiredIcon,
  焦虑烦躁: anxiousIcon,
  低落不悦: sadIcon,
  平静淡然: calmIcon,
  轻松惬意: calmIcon,
  愉悦舒心: happyIcon,
  欢欣满足: happyIcon,
  兴奋欣喜: excitedIcon,
  极致幸福: surpriseIcon,
  困惑: confusedIcon
}

const formRef = ref(null)
const submitting = ref(false)

const formData = reactive({
  diaryDate: '',
  moodScore: 5,
  dominantEmotion: '平静淡然',
  emotionTriggers: '',
  diaryContent: '',
  sleepQuality: 5,
  stressLevel: 5
})

const rules = {
  diaryDate: [{ required: true, message: '请选择记录日期', trigger: 'change' }],
  moodScore: [{ required: true, message: '请选择情绪评分', trigger: 'change' }],
  dominantEmotion: [{ required: true, message: '请输入主导情绪', trigger: 'blur' }],
  emotionTriggers: [{ required: true, message: '请输入情绪触发因素', trigger: 'blur' }],
  diaryContent: [{ required: true, message: '请输入今日感想', trigger: 'blur' }],
  sleepQuality: [{ required: true, message: '请输入睡眠质量', trigger: 'change' }],
  stressLevel: [{ required: true, message: '请输入压力水平', trigger: 'change' }]
}

const handleSelectMood = (score, emotion) => {
  formData.moodScore = score
  formData.dominantEmotion = emotion
}

const handleSubmit = async () => {
  if (!formRef.value) {
    return
  }

  try {
    await formRef.value.validate()
    submitting.value = true
    await upsertEmotionDiaryRequest({ ...formData })
    ElMessage.success('日记保存成功')
  } catch (error) {
    ElMessage.error(error?.message || '保存失败，请稍后重试')
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped lang="scss">
.emotionDiary-container {
<<<<<<< HEAD
/* 情绪日记样式：定义卡片、表单和结果提示区。 */
=======
>>>>>>> f6542e7 (first-version)
  background: linear-gradient(135deg, #fafbfc 0%, #f7f9fc 50%, #f2f6fa 100%);

  .header-section {
    background: linear-gradient(135deg, #7ed321 0%, #f5a623 100%);
    color: white;
    padding: 48px;

    .header-content {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 8px;
    }

    p {
      opacity: 0.95;
    }
  }

  .content {
    margin: 0 auto;
    width: 980px;
    max-width: 100%;
    padding: 20px;

    .diary-card {
      margin-bottom: 20px;
      background: white;
      border-radius: 10px;
      padding: 20px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);

      .title {
        margin-bottom: 20px;
        font-size: 25px;
        font-weight: 600;
        color: #374151;
      }

      .section {
        margin-bottom: 20px;

        p {
          font-size: 15px;
          color: #6b7280;
          margin-bottom: 15px;
        }
      }

      .emotion-grid {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;

        .emotion-card {
          flex: 1 1 calc(20% - 10px);
          min-width: 150px;
          padding: 15px;
          border: 2px solid #e5e7eb;
          border-radius: 15px;
          text-align: center;
          cursor: pointer;
          background: #f9fafb;
          transition: all 0.2s ease;

          .emotion-name {
            margin-top: 10px;
            color: #374151;
          }

          .emotion-icon {
            width: 42px;
            height: 42px;
            object-fit: contain;
          }

          &.selected {
            border-color: #7ed321;
            background: #f0fdf4;
            transform: translateY(-3px);
          }
        }
      }

      .detail-form {
        .form-label {
          margin: 10px 0;
          color: #374151;
        }

        .life-indicators {
          display: flex;
          gap: 20px;

          .indicator-group {
            flex: 1;
          }
        }

        .action-buttons {
          margin-top: 40px;
        }
      }
    }
  }
}
</style>
