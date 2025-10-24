import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { transform } from 'framer-motion'
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(),],
  theme:{
    extend:{
      keyFrames:{
        animation:{
          tilt:'tilt 10s infinite linear'
        },
        tilt:{
          "0%, 50%, 100%":{
            transform:"rotate(0deg)",
          },
          "25%":{
            transform:"rotate(1deg)",
          },
          "75%":{
            transform:"rotate(-1deg)",
          }
        }
      }
    }
  }
})
