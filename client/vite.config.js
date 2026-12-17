import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// [Tailwind setup ขั้นที่ 1/2] plugin ของ Tailwind สำหรับ Vite
// อ้างอิง: https://tailwindcss.com/docs/installation/using-vite
// (ขั้นที่ 2/2 อยู่ที่ src/index.css → @import "tailwindcss";)
import tailwindcss from '@tailwindcss/vite'

// https://vitejs.dev/config/
export default defineConfig({
  // tailwindcss() ทำให้ Vite สร้าง CSS จาก class ของ Tailwind ที่เขียนใน className ของไฟล์ .jsx
  plugins: [react(), tailwindcss()],
})
