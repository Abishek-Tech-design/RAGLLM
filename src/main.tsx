import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { ConfigProvider, theme } from 'antd'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import App from '@/App'
import { useChatStore } from '@/store/useChatStore'
import 'antd/dist/reset.css'
import '@/index.css'

const queryClient = new QueryClient()

const AntThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const darkMode = useChatStore((s) => s.darkMode)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', darkMode)
  }, [darkMode])

  return (
    <ConfigProvider
      theme={{
        algorithm: darkMode ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: {
          borderRadius: 14,
        },
      }}
    >
      {children}
    </ConfigProvider>
  )
}

const container = document.getElementById('root')
if (!container) throw new Error('Root container not found')

declare global {
  // eslint-disable-next-line no-var
  var __ragAppRoot: ReturnType<typeof createRoot> | undefined
}

const root = globalThis.__ragAppRoot ?? createRoot(container)
globalThis.__ragAppRoot = root

root.render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <AntThemeProvider>
        <App />
      </AntThemeProvider>
    </QueryClientProvider>
  </StrictMode>,
)

