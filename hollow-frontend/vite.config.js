import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
    server: {
        host: "0.0.0.0", // force IPv4
        port: 5173
    }
})
