import { Card, Spin, Typography, message as antdMessage } from 'antd'
import clsx from 'clsx'
import { useEffect, useMemo, useRef } from 'react'
import { useMutation } from '@tanstack/react-query'
import ChatMessage from '@/components/ChatMessage'
import ChatInput from '@/components/ChatInput'
import FileUpload from '@/components/FileUpload'
import { uploadDocument, sendChatMessage } from '@/services/api'
import { useChatStore } from '@/store/useChatStore'
import type { ChatMessage as ChatMessageType } from '@/types/chat'

const createId = () => {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID()
  return `id_${Date.now()}_${Math.random().toString(16).slice(2)}`
}

const ChatContainer = () => {
  const [toast, contextHolder] = antdMessage.useMessage()

  const messages = useChatStore((s) => s.messages)
  const loading = useChatStore((s) => s.loading)
  const uploadedFile = useChatStore((s) => s.uploadedFile)
  const darkMode = useChatStore((s) => s.darkMode)
  const addMessage = useChatStore((s) => s.addMessage)
  const setLoading = useChatStore((s) => s.setLoading)
  const setUploadedFileServerId = useChatStore((s) => s.setUploadedFileServerId)

  const bottomRef = useRef<HTMLDivElement | null>(null)

  const uploadMutation = useMutation({
    mutationFn: uploadDocument,
    onSuccess: (data) => {
      setUploadedFileServerId(data.fileId)
      toast.success(`Uploaded: ${data.fileName}`)
    },
    onError: () => {
      toast.error('Upload failed. Please try again.')
    },
  })

  const chatMutation = useMutation({
    mutationFn: sendChatMessage,
    onSuccess: (data) => {
      const botMessage: ChatMessageType = {
        id: createId(),
        role: 'assistant',
        content: data.answer,
        createdAt: Date.now(),
      }
      addMessage(botMessage)
    },
    onError: () => {
      toast.error('Message failed. Please try again.')
    },
    onSettled: () => {
      setLoading(false)
    },
  })

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages.length, loading])

  const canChat = useMemo(() => {
    if (loading) return false
    if (!uploadedFile) return false
    if (!uploadedFile.serverFileId) return false
    return true
  }, [loading, uploadedFile])

  const handleUpload = async (file: File) => {
    await uploadMutation.mutateAsync(file)
  }

  const handleSend = async (text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return

    const userMessage: ChatMessageType = {
      id: createId(),
      role: 'user',
      content: trimmed,
      createdAt: Date.now(),
    }

    addMessage(userMessage)
    setLoading(true)

    await chatMutation.mutateAsync({
      question: trimmed,
      fileId: uploadedFile?.serverFileId,
    })
  }

  return (
    <>
      {contextHolder}
      <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <div className="min-w-0">
          <Card
            variant="outlined"
            className={clsx(
              'overflow-hidden rounded-3xl border shadow-sm backdrop-blur',
              darkMode ? 'border-white/10 bg-white/5' : 'border-sky-200/70 bg-white/80',
            )}
          >
            <div
              className={clsx(
                'flex items-center justify-between gap-3 border-b px-4 py-3 sm:px-6',
                darkMode ? 'border-white/10' : 'border-sky-200/70',
              )}
            >
              <div className="min-w-0">
                <Typography.Text
                  className={clsx(
                    'block truncate text-sm font-semibold',
                    darkMode ? 'text-white' : 'text-slate-900',
                  )}
                >
                  Chat
                </Typography.Text>
                <Typography.Text
                  className={clsx('block truncate text-xs', darkMode ? 'text-slate-300/70' : 'text-slate-600')}
                >
                  Ask questions grounded in your uploaded document
                </Typography.Text>
              </div>
              {loading ? (
                <div className={clsx('flex items-center gap-2 text-xs', darkMode ? 'text-slate-300/70' : 'text-slate-600')}>
                  <Spin size="small" />
                  <span>Thinking</span>
                </div>
              ) : null}
            </div>

            <div className="max-h-[64svh] min-h-[50svh] overflow-y-auto px-3 py-4 sm:px-6">
              <div className="flex flex-col gap-3">
                {messages.map((m) => (
                  <ChatMessage key={m.id} message={m} />
                ))}
                {loading ? <ChatMessage isTyping /> : null}
                <div ref={bottomRef} />
              </div>
            </div>

            <div className={clsx('border-t p-3 sm:p-4', darkMode ? 'border-white/10' : 'border-sky-200/70')}>
              <ChatInput
                disabled={!canChat}
                loading={loading}
                placeholder={
                  uploadedFile?.serverFileId
                    ? 'Ask something about your document…'
                    : 'Upload a document to start chatting…'
                }
                onSend={handleSend}
              />
            </div>
          </Card>
        </div>

        <div className="min-w-0">
          <div className="sticky top-[76px] grid gap-4 lg:top-6">
            <FileUpload
              disabled={loading || uploadMutation.isPending}
              uploading={uploadMutation.isPending}
              uploadedFile={uploadedFile}
              onUpload={handleUpload}
            />

            <Card
              variant="outlined"
              className={clsx(
                'rounded-3xl border shadow-sm backdrop-blur',
                darkMode ? 'border-white/10 bg-white/5' : 'border-sky-200/70 bg-white/80',
              )}
            >
              <Typography.Text
                className={clsx('block text-xs font-semibold', darkMode ? 'text-slate-200/90' : 'text-slate-700')}
              >
                Status
              </Typography.Text>
              <div className={clsx('mt-2 grid gap-1 text-sm', darkMode ? 'text-slate-200/90' : 'text-slate-700')}>
                <div className="flex items-center justify-between gap-3">
                  <span className={clsx(darkMode ? 'text-slate-300/70' : 'text-slate-500')}>Backend</span>
                  <span className="font-medium">Mocked</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className={clsx(darkMode ? 'text-slate-300/70' : 'text-slate-500')}>Upload</span>
                  <span className="font-medium">
                    {uploadedFile?.serverFileId ? 'Ready' : 'Required'}
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </>
  )
}

export default ChatContainer

