import { Layout, Button, Typography, Tooltip } from 'antd'
import { BulbOutlined, DeleteOutlined } from '@ant-design/icons'
import clsx from 'clsx'
import ChatContainer from '@/components/ChatContainer'
import { useChatStore } from '@/store/useChatStore'

const { Header, Content, Sider } = Layout

const Home = () => {
  const darkMode = useChatStore((s) => s.darkMode)
  const toggleDarkMode = useChatStore((s) => s.toggleDarkMode)
  const clearChat = useChatStore((s) => s.clearChat)

  return (
    <Layout
      className={clsx(
        'min-h-svh',
        'bg-gradient-to-br',
        darkMode
          ? 'from-[#050814] via-[#081428] to-[#140b2e] text-slate-100'
          : 'from-sky-50 via-sky-100/60 to-blue-100/60 text-slate-900',
      )}
    >
      <Sider
        width={300}
        breakpoint="lg"
        collapsedWidth={0}
        className={clsx(
          'hidden border-r backdrop-blur lg:block',
          darkMode ? 'border-white/10 bg-white/5' : 'border-slate-200/70 bg-slate-100/70',
        )}
      >
        <div className="flex h-full flex-col gap-4 p-5">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <Typography.Title
                level={4}
                className={clsx('!m-0', darkMode ? '!text-white' : '!text-slate-900')}
              >
                RAG Chat
              </Typography.Title>
              <Typography.Text className={clsx('text-xs', darkMode ? 'text-slate-300/70' : 'text-slate-600')}>
                Document Q&amp;A workspace
              </Typography.Text>
            </div>
            <Tooltip title={darkMode ? 'Switch to light' : 'Switch to dark'}>
              <Button
                aria-label="Toggle dark mode"
                onClick={toggleDarkMode}
                icon={<BulbOutlined />}
                className="!rounded-xl"
              />
            </Tooltip>
          </div>

          <div
            className={clsx(
              'rounded-2xl border p-4 shadow-sm',
              darkMode ? 'border-white/10 bg-white/5' : 'border-slate-200/70 bg-white',
            )}
          >
            <Typography.Text className={clsx('text-xs', darkMode ? 'text-slate-300/80' : 'text-slate-600')}>
              Tips
            </Typography.Text>
            <ul className={clsx('mt-2 list-disc space-y-1 pl-4 text-sm', darkMode ? 'text-slate-200/90' : 'text-slate-700')}>
              <li>Upload a PDF/DOCX first.</li>
              <li>Ask specific questions.</li>
              <li>Copy answers with one click.</li>
            </ul>
          </div>

          <div className="mt-auto flex gap-2">
            <Tooltip title="Clear conversation">
              <Button
                aria-label="Clear chat"
                onClick={clearChat}
                icon={<DeleteOutlined />}
                className="!w-full !rounded-xl"
              >
                Clear chat
              </Button>
            </Tooltip>
          </div>
        </div>
      </Sider>

      <Layout className="bg-transparent">
        <Header
          className={clsx(
            'sticky top-0 z-10 flex items-center justify-between gap-3 border-b px-4 backdrop-blur lg:hidden',
            darkMode ? 'border-white/10 bg-white/5' : 'border-slate-200/70 bg-white/80',
          )}
        >
          <div className="min-w-0">
            <Typography.Text
              className={clsx('block truncate text-sm font-semibold', darkMode ? 'text-white' : 'text-slate-900')}
            >
              RAG Chat
            </Typography.Text>
            <Typography.Text className={clsx('block truncate text-xs', darkMode ? 'text-slate-300/70' : 'text-slate-600')}>
              ChatGPT-style UI (mock backend)
            </Typography.Text>
          </div>
          <div className="flex items-center gap-2">
            <Button
              aria-label="Clear chat"
              onClick={clearChat}
              icon={<DeleteOutlined />}
              className="!rounded-xl"
            />
            <Button
              aria-label="Toggle dark mode"
              onClick={toggleDarkMode}
              icon={<BulbOutlined />}
              className="!rounded-xl"
            />
          </div>
        </Header>

        <Content className="mx-auto w-full max-w-5xl px-3 py-4 sm:px-6 sm:py-6">
          <ChatContainer />
        </Content>
      </Layout>
    </Layout>
  )
}

export default Home

