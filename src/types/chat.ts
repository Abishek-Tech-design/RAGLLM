export type ChatRole = 'user' | 'assistant'

export type UploadedFileInfo = {
  name: string
  type: string
  size: number
  uploadedAt: number
  serverFileId?: string
}

export type ChatMessage = {
  id: string
  role: ChatRole
  content: string
  createdAt: number
}

