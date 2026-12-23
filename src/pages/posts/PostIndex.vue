<script setup>
import { onBeforeMount, ref } from 'vue';
import { RouterLink } from 'vue-router';
import myAxios from '../../api/myAxios';

const posts = ref([]);
const nextPage = ref(0);
const hasNext = ref(true);

const getPagination = async () => {
  try {
    const params = {
      page: nextPage.value
    };

    const response = await myAxios.get('/api/posts', { params }); // {params} = params: params // key 와 value 의 이름이 같으면 {a} 로 단축 가능 
    posts.value.push(...response.data.payload.posts); // push 사용시 주의사항 : 객체에 null이 있으면 오류 발생 
    nextPage.value = response.data.payload.page + 1;
    hasNext.value = response.data.payload.hasNext;

    console.log(response);
  } catch (error) {
    console.error(error);
  }
}

// =====================================
// 라이프 사이클 훅스 
// =====================================
onBeforeMount(getPagination);
// `/posts/${post.id}` = "/post/" + post.id // template의 문법이며, script에서 실행될 때 동작이 같은 코드 
</script>

<template>
  <main class="page">
    <div class="post-grid">
      <div v-for="post in posts" :key="post.id">
        <RouterLink class="post-thumb" :to="`/posts/${post.id}`">
          <img :src="post.image" :alt="post.id">
        </RouterLink>
      </div>
    </div>
    <div class="more">
      <button 
        v-if="hasNext"
        class="btn btn-outline"
        @click="getPagination()"
      >더 보기</button>
    </div>
  </main>
</template>

<style scoped>

.post-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-2);
}
.post-thumb {
  display: block;
  aspect-ratio: 1 / 1;
  border-radius: var(--radius);
  overflow: hidden;
  text-decoration: none;
}
.post-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  background: var(--color-surface);
}
.more {
  display: flex;
  justify-content: center;
  margin-top: var(--space-5);
}

/* 화면 폭 768px 이상 */
@media (min-width: 768px) {
  .post-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: var(--space-3);
  }
}
</style>
