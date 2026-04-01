import { Button, Card, Tooltip, Typography, message as antdMessage } from 'antd'
import { CopyOutlined } from '@ant-design/icons'
import dayjs from 'dayjs'
import clsx from 'clsx'
import type { ChatMessage as ChatMessageType } from '@/types/chat'

type Props =
  | {
      message: ChatMessageType
      isTyping?: false
    }
  | {
      isTyping: true
      message?: never
    }

const ChatMessage = (props: Props) => {
  const [toast, contextHolder] = antdMessage.useMessage()

  if ('isTyping' in props && props.isTyping) {
    return (
      <>
        {contextHolder}
        <div className="flex w-full justify-start">
          <div className="max-w-[92%] sm:max-w-[78%]">
            <Card
              variant="outlined"
              className="rounded-3xl border border-slate-200/60 bg-white shadow-sm dark:border-white/10 dark:bg-white/5"
            >
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400/80 [animation-delay:-0.2s] dark:bg-slate-300/70" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400/80 [animation-delay:-0.1s] dark:bg-slate-300/70" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400/80 dark:bg-slate-300/70" />
                </div>
                <Typography.Text className="text-xs text-slate-500 dark:text-slate-300/70">
                  Assistant is typing…
                </Typography.Text>
              </div>
            </Card>
          </div>
        </div>
      </>
    )
  }

  const { message } = props
  const isUser = message.role === 'user'
  const align = isUser ? 'justify-end' : 'justify-start'
  const bubble = isUser
    ? 'border-transparent bg-slate-900 text-white dark:bg-white dark:text-slate-900'
    : 'border-slate-200/60 bg-white text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-white'

  const handleCopy = async () => {
    if (isUser) return
    try {
      await navigator.clipboard.writeText(message.content)
      toast.success('Copied')
    } catch {
      toast.error('Copy failed')
    }
  }

  return (
    <>
      {contextHolder}
      <div className={clsx('flex w-full', align)}>
        <div className="max-w-[92%] sm:max-w-[78%]">
          <Card variant="outlined" className={clsx('rounded-3xl shadow-sm', bubble)}>
            <div className="flex items-start justify-between gap-3">
              <Typography.Paragraph className={clsx('!m-0 whitespace-pre-wrap', isUser && '!text-white')}>
                {message.content}
              </Typography.Paragraph>

              {!isUser ? (
                <Tooltip title="Copy">
                  <Button
                    aria-label="Copy response"
                    size="small"
                    type="text"
                    icon={<CopyOutlined />}
                    onClick={handleCopy}
                    onKeyDown={(e) => {
                      if (e.key !== 'Enter') return
                      handleCopy()
                    }}
                    tabIndex={0}
                    className="!rounded-lg text-slate-500 hover:!text-slate-900 dark:text-slate-300/80 dark:hover:!text-white"
                  />
                </Tooltip>
              ) : null}
            </div>

            <div className={clsx('mt-2 flex items-center justify-end text-[11px]', isUser ? 'text-white/70' : 'text-slate-500 dark:text-slate-300/70')}>
              {dayjs(message.createdAt).format('HH:mm')}
            </div>
          </Card>
        </div>
      </div>
    </>
  )
}

export default ChatMessage

