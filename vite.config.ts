
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');

  const base = env.BASE_PATH
    ? `/${env.BASE_PATH.replace(/^\/+|\/+$/g, '')}`
    : '';

  return {
    plugins: [
      sveltekit({
        adapter: adapter({
          fallback: '404.html'
        }),
        paths: {
          base: base as '' | `/${string}`
        }
      })
    ]
  };
});
