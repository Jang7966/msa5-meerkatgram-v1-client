// 해당 기능 (로그인) 에서 사용할 유효성 검사 항목들을 모아서 그룹을 지어 관리의 용이성을 높이기 위한 코드

import { email, password } from "../../rule/userRule.js"; // js 추가

export default {
  email,
  password
}
