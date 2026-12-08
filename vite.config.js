
import { defineConfig } from 'vite'

export default defineConfig({
  devtools: {
    apply: 'serve',
  },

  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'three',
              test: /node_modules\/three/,
            },
            {
              name: 'gsap',
              test: /node_modules\/gsap/,
            },
          ],
        },
      },
    },
  },
})
