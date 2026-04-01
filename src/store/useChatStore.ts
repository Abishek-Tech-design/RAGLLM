import { create } from 'zustand'
import type { ChatMessage, UploadedFileInfo } from '@/types/chat'

type ChatState = {
  messages: ChatMessage[]
  loading: boolean
  uploadedFile: UploadedFileInfo | null
  darkMode: boolean

  addMessage: (message: ChatMessage) => void
  setLoading: (loading: boolean) => void
  setUploadedFile: (file: UploadedFileInfo | null) => void
  setUploadedFileServerId: (serverFileId: string) => void
  toggleDarkMode: () => void
  clearChat: () => void
}

export const useChatStore = create<ChatState>((set, get) => ({
  messages: [
    {
      id: 'welcome',
      role: 'assistant',
      content:
        "Upload a document (PDF/DOCX) and ask a question. I’ll respond with a RAG-style answer (mocked for now).",
      createdAt: Date.now(),
    },
  ],
  loading: false,
  uploadedFile: null,
  darkMode: false,

  addMessage: (message) => set((s) => ({ messages: [...s.messages, message] })),
  setLoading: (loading) => set({ loading }),
  setUploadedFile: (file) => set({ uploadedFile: file }),
  setUploadedFileServerId: (serverFileId) => {
    const current = get().uploadedFile
    if (!current) return
    set({ uploadedFile: { ...current, serverFileId } })
  },
  toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),
  clearChat: () =>
    set({
      messages: [
        {
          id: 'welcome',
          role: 'assistant',
          content:
            "Upload a document (PDF/DOCX) and ask a question. I’ll respond with a RAG-style answer (mocked for now).",
          createdAt: Date.now(),
        },
      ],
      loading: false,
    }),
}))

