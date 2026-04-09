<template>
  <div class="articleDetail-container" v-loading="loading">
<<<<<<< HEAD
    <!-- 文章详情页：展示单篇文章完整内容。 -->
=======
>>>>>>> f6542e7 (first-version)
    <div class="header-section">
      <div class="header-content">
        <img class="header-icon" :src="bookIcon" alt="book" />
        <h2>知识文章详情</h2>
      </div>
      <div class="flex-box">
        <div class="item">
          <img class="tiny-icon" :src="bookIcon" alt="publish" />
          <span>{{ articleMeta.publishTime }}</span>
        </div>
        <div class="item">
          <img class="tiny-icon" :src="commentsIcon" alt="read" />
          <span>{{ articleMeta.readCount }} 次阅读</span>
        </div>
        <div class="item">
          <img class="tiny-icon" :src="likeIcon" alt="like" />
          <span>{{ articleMeta.likeCount }} 点赞</span>
        </div>
      </div>
    </div>

    <div class="content">
      <div class="diary-card">
        <div class="title">心理知识文章</div>
        <div class="sub-title">
          <el-tag class="category-tag" type="warning">{{ articleMeta.categoryName }}</el-tag>
          <span>{{ articleMeta.author }}</span>
          <span class="dot">|</span>
          <span>{{ articleMeta.commentCount }} 评论</span>
        </div>

        <div class="article-title">{{ article.title || '未命名文章' }}</div>

        <el-image
          class="article-cover"
          fit="cover"
          :src="articleMeta.cover"
        />

        <div class="summary-content">
          {{ article.summary || '暂无摘要内容' }}
        </div>

        <div class="content-wrapper" v-html="formatContent(article.content || article.summary || '暂无内容')"></div>

        <div class="tags-content">
          <div class="tags-title">标签</div>
          <div class="tags-list">
            <el-tag v-for="tag in articleTags" :key="tag" type="info">{{ tag }}</el-tag>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
<<<<<<< HEAD
// 详情页脚本：根据路由参数读取文章并处理加载状态。
=======
>>>>>>> f6542e7 (first-version)
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getKnowledgeArticleDetailRequest, pickResponseData } from '../utils/request'
import bookIcon from '../assets/images/book.png'
import likeIcon from '../assets/images/like.png'
import commentsIcon from '../assets/images/comments.png'

const route = useRoute()
const loading = ref(false)
const article = ref({})
const defaultCover = 'https://file.itndedu.com/psychology_ai.png'

const commonTags = [
  '情绪管理', '焦虑', '抑郁', '压力', '睡眠',
  '冥想', '正念', '放松', '心理健康', '自我成长',
  '人际关系', '工作压力', '学习方法', '生活技巧'
]

const articleTags = computed(() => {
  const tags = article.value.tags || article.value.tagList || article.value.tagNames
  if (Array.isArray(tags) && tags.length) {
    return tags.map((item) => String(item))
  }
  if (typeof tags === 'string' && tags.trim()) {
    return tags.split(/[;,，\s]+/).filter(Boolean)
  }
  return commonTags.slice(0, 5)
})

const articleMeta = computed(() => {
  const data = article.value || {}
  return {
    author: data.author || data.createBy || data.publisher || 'AI心理健康助手',
    categoryName: data.categoryName || data.category || '心理健康',
    publishTime: data.publishTime || data.createTime || data.updateTime || '--',
    readCount: Number(data.readCount || data.views || data.viewCount || 0),
    likeCount: Number(data.likeCount || data.likes || 0),
    commentCount: Number(data.commentCount || data.comments || 0),
    cover: data.cover || data.coverUrl || data.thumbnail || defaultCover
  }
})

const formatContent = (content) => {
  if (!content) return ''

  let formatted = content
    .replace(/\n/g, '<br>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')

  return formatted
}

const loadDetail = async () => {
  const id = route.params.id
  if (!id) {
    ElMessage.error('文章ID不存在')
    return
  }

  try {
    loading.value = true
    const res = await getKnowledgeArticleDetailRequest(id)
    article.value = pickResponseData(res) || {}
  } catch (error) {
    ElMessage.error(error?.message || '加载文章详情失败')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadDetail()
})
</script>

<style scoped lang="scss">
.articleDetail-container {
<<<<<<< HEAD
/* 详情页样式：定义内容宽度、标题、正文和元信息。 */
=======
>>>>>>> f6542e7 (first-version)
  background: linear-gradient(135deg, #fafbfc 0%, #f7f9fc 50%, #f2f6fa 100%);

  .flex-box {
    display: flex;
    align-items: center;

    .item {
      margin-right: 20px;

      span {
        margin-left: 5px;
      }
    }
  }

  .header-section {
    background: linear-gradient(135deg, #f59e0b 0%, #8b5cf6 100%);
    color: white;
    padding: 48px;

    .header-content {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 10px;

      .header-icon {
        width: 28px;
        height: 28px;
        object-fit: contain;
      }
    }
  }

  .tiny-icon {
    width: 16px;
    height: 16px;
    object-fit: contain;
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
        margin-bottom: 15px;
        font-size: 20px;
        font-weight: 600;
        color: #374151;
      }

      .sub-title {
        margin-top: 20px;
        display: flex;
        align-items: center;

        .dot {
          margin: 0 10px;
          color: #9ca3af;
        }

        .category-tag {
          margin-right: 20px;
        }
      }

      .article-title {
        font-size: 28px;
        font-weight: bold;
        color: #111827;
        margin-top: 30px;
        margin-bottom: 10px;
      }

      .summary-content {
        background: rgba(126, 211, 33, 0.1);
        border-left: 4px solid #7ed321;
        padding: 10px 15px;
        border-radius: 0 8px 8px 0;
        position: relative;
      }

      .article-cover {
        margin-top: 16px;
        width: 100%;
        height: 280px;
        border-radius: 12px;
      }

      .content-wrapper {
        font-size: 15px;
        color: #374151;
        margin-top: 20px;

        :deep(p) {
          margin-bottom: 10px;
        }

        :deep(h1),
        :deep(h2),
        :deep(h3),
        :deep(h4),
        :deep(h5),
        :deep(h6) {
          margin: 15px 0 10px;
          color: #111827;
          font-weight: 600;
        }

        :deep(h2) {
          font-size: 15px;
          border-bottom: 2px solid #e5e7eb;
          padding-bottom: 5px;
        }

        :deep(h3) {
          font-size: 13px;
        }

        :deep(ul),
        :deep(ol) {
          padding-left: 15px;
          margin-bottom: 10px;
        }

        :deep(li) {
          margin-bottom: 5px;
        }
      }

      .tags-content {
        margin-top: 20px;
        padding-top: 15px;
        border-top: 1px solid #e5e7eb;

        .tags-title {
          margin-bottom: 10px;
          font-size: 14px;
          font-weight: 600;
          color: #374151;
        }

        .tags-list {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }
      }
    }
  }
}
</style>
