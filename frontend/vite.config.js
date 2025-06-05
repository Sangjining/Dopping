import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // ✅ React Router가 처리하게 하기 위해 필수
    historyApiFallback: true,
    open: true, // 브라우저 자동 열기 (선택)
  },
  resolve: {
    alias: {
      // 선택: 경로 별칭 사용하고 싶을 때
      '@': '/src',
    },
  },
});
