import axios from 'axios'

export const api = axios.create({
  baseURL: 'http://localhost:8000',
})

type UploadResponse = {
  fileId: string
  fileName: string
}

type ChatResponse = {
  answer: string
}

const sleep = async (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms)
  })

const createId = () => {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID()
  return `id_${Date.now()}_${Math.random().toString(16).slice(2)}`
}

const USE_MOCK_API = true

export const uploadDocument = async (file: File): Promise<UploadResponse> => {
  if (USE_MOCK_API) {
    await sleep(900 + Math.round(Math.random() * 600))
    return { fileId: createId(), fileName: file.name }
  }

  const formData = new FormData()
  formData.append('file', file)

  const { data } = await api.post<UploadResponse>('/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

export const sendChatMessage = async (payload: {
  question: string
  fileId?: string
}): Promise<ChatResponse> => {
  if (USE_MOCK_API) {
    await sleep(1100 + Math.round(Math.random() * 900))
    return {
      answer:
        'This is a sample answer based on your document. (Mock response — replace with real RAG backend later.)',
    }
  }

  const { data } = await api.post<ChatResponse>('/chat', payload)
  return data
}

