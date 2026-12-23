<script setup>
import { RouterLink, useRouter } from 'vue-router';
import { ref } from 'vue';
import loginValidator from '../../utils/validator/domain/auth/loginValidator';
import myAxios from '../../api/myAxios';
import { useAuthStore } from '../../store/useAuthStore';

const authStore = useAuthStore(); // authStore 가져오기 
const router = useRouter();

const loginForm = ref({
  email: '',
  password: '',
})

const validError = ref({
  email: '',
  password: '',
});

const handleSubmit = async () => {
  // 유효성 검사 
  validError.value.email = loginValidator.email(loginForm.value.email);
  validError.value.password = loginValidator.password(loginForm.value.password);

  if(validError.value.email || validError.value.password) {
    // 유효성 검사 실패시, `handleSubmit()` 처리 종료
    return;
  }

  // 로그인 API 호출 
  try {
    const response = await myAxios.post('/api/auth/login', loginForm.value);
    authStore.setAuthState(response.data.payload.user, response.data.payload.accessToken);

    router.replace('/posts'); // replace() : Web History 를 남기지 않고 설정한 페이지로 이동 
  } catch (error) {
    console.error(error)
  }
}
</script>

<template>
  <main class="page page-narrow stack">
    <h2 class="hero-logo">Meerkatgram</h2>
    <form class="form" @submit.prevent="handleSubmit">
      <div class="field">
        <label for="email" class="field-laybel">이메일</label>
        <input type="email" class="input" id="email" placeholder="user@example.com" v-model="loginForm.email">
        <p class="msg-error" v-if="validError.email">{{ validError.email }}</p>
      </div>

      <div class="field">
        <label for="password" class="field-laybel">비밀번호</label>
        <input type="password" class="input" id="password" placeholder="비밀번호" v-model="loginForm.password">
        <p class="msg-error" v-if="validError.password">{{ validError.password }}</p>
      </div>

      <button type="submit" class="btn btn=block">로그인</button>
    </form>
    <p class="link-row">아직 계정이 없으신가요? <RouterLink to="/sign-up">회원가입</RouterLink></p>
  </main>
</template>
