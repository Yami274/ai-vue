<template>
<<<<<<< HEAD
  <!-- 知识库页面：展示文章列表、筛选与分页。 -->
=======
>>>>>>> f6542e7 (first-version)
  <div class="knowledge-container">
    <div class="header-section">
      <div class="header-content">
        <img class="header-icon" :src="bookIcon" alt="book" />
        <h2>心理知识库</h2>
      </div>
      <p>系统化学习心理健康知识，让自我照顾更有方向。</p>
    </div>

    <div class="content" v-loading="loading">
      <aside class="recommend-section">
        <h3 class="section-title">
          <img class="tiny-icon" :src="likeIcon" alt="recommend" />
          推荐阅读
        </h3>
        <div class="recommend-list">
          <div
            v-for="item in recommendList"
            :key="item.id || item.title"
            class="recommend-item"
            @click="handleOpenDetail(item)"
          >
            <div>{{ item.title || '未命名文章' }}</div>
            <div class="read-count">
              <span>阅读量：{{ item.readCount || 0 }}</span>
            </div>
          </div>
        </div>
      </aside>

      <main class="article-list">
        <article
          class="article-item"
          v-for="item in articleList"
          :key="item.id || item.title"
          @click="handleOpenDetail(item)"
        >
          <el-image
            style="width: 180px; height: 120px; border-radius: 10px"
            fit="cover"
            :src="item.cover || defaultCover"
          />
          <div class="info">
            <div class="title">
              <h3>{{ item.title || '未命名文章' }}</h3>
              <el-tag size="small" type="warning">{{ item.categoryName || '心理健康' }}</el-tag>
            </div>
            <p>{{ item.summary || item.content || '暂无摘要内容' }}</p>
            <div class="flex-box">
              <img class="tiny-icon" :src="commentsIcon" alt="views" />
              <span>{{ item.readCount || 0 }} 次阅读</span>
            </div>
          </div>
        </article>

        <el-empty v-if="!loading && !articleList.length" description="暂无知识文章" />
      </main>
    </div>

    <div class="pagination-wrapper">
      <el-pagination
        background
        layout="prev, pager, next"
        :current-page="query.currentPage"
        :page-size="query.size"
        :total="total"
        @current-change="handlePageChange"
      />
    </div>
  </div>
</template>

<script setup>
<<<<<<< HEAD
// 知识库脚本：请求列表数据、处理分页和跳转详情。
=======
>>>>>>> f6542e7 (first-version)
import { computed, onMounted, reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getKnowledgeArticlesRequest, pickResponseData } from '../utils/request'
import bookIcon from '../assets/images/book.png'
import likeIcon from '../assets/images/like.png'
import commentsIcon from '../assets/images/comments.png'

const router = useRouter()
const defaultCover = 'https://file.itndedu.com/psychology_ai.png'

const loading = ref(false)
const articleList = ref([])
const total = ref(0)

const query = reactive({
  sortField: 'readCount',
  sortDirection: 'desc',
  currentPage: 1,
  size: 5
})

const recommendList = computed(() => articleList.value.slice(0, 5))

const parseListData = (res) => {
  const data = pickResponseData(res) || {}
  const records = data.records || data.list || data.items || (Array.isArray(data) ? data : [])

  articleList.value = records
  total.value = data.total || records.length || 0
}

const loadArticles = async () => {
  try {
    loading.value = true
    const res = await getKnowledgeArticlesRequest(query)
    parseListData(res)
  } catch (error) {
    ElMessage.error(error?.message || '加载知识库失败')
  } finally {
    loading.value = false
  }
}

const handlePageChange = (page) => {
  query.currentPage = page
  loadArticles()
}

const handleOpenDetail = (item) => {
  if (!item?.id) {
    ElMessage.warning('当前文章缺少详情ID')
    return
  }
  router.push(`/knowledge/${item.id}`)
}

onMounted(() => {
  loadArticles()
})
</script>

<style scoped lang="scss">
<<<<<<< HEAD
/* 知识库样式：控制卡片布局、标题和分页区域。 */
=======
>>>>>>> f6542e7 (first-version)
.knowledge-container {
  background: linear-gradient(135deg, #fafbfc 0%, #f7f9fc 50%, #f2f6fa 100%);

  .flex-box {
    display: flex;
    align-items: center;

    span {
      margin-left: 10px;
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
      margin-bottom: 8px;

      .header-icon {
        width: 28px;
        height: 28px;
        object-fit: contain;
      }
    }
  }

  .content {
    display: flex;
    gap: 20px;
    margin: 0 auto;
    width: 1200px;
    max-width: 100%;
    padding: 20px;

    .recommend-section {
      width: 280px;
      background: white;
      border-radius: 12px;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
      padding: 15px;
      height: 400px;

      .section-title {
        font-size: 12px;
        font-weight: 600;
        color: #374151;
        margin-bottom: 10px;
        display: flex;
        align-items: center;
        gap: 5px;
      }

      .recommend-list {
        display: flex;
        flex-direction: column;
        gap: 1rem;

        .recommend-item {
          border-left: 4px solid #f59e0b;
          padding-left: 10px;
          cursor: pointer;

          .read-count {
            margin-top: 15px;
            font-size: 12px;
            color: #6b7280;
            display: flex;
            align-items: center;
            gap: 10px;
          }
        }
      }
    }

    .article-list {
      flex: 1;

      .article-item {
        background: white;
        border-radius: 12px;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
        padding: 15px;
        margin-bottom: 20px;
        display: flex;
        cursor: pointer;

        .info {
          margin-left: 20px;

          .title {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 10px;
          }

          p {
            color: #4b5563;
            line-height: 1.8;
            margin-bottom: 10px;
          }
        }
      }
    }
  }

  .tiny-icon {
    width: 16px;
    height: 16px;
    object-fit: contain;
  }

  .pagination-wrapper {
    display: flex;
    justify-content: center;
    padding-bottom: 30px;
  }
}
</style>
