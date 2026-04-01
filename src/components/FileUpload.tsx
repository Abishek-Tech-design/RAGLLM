import { Button, Card, Tooltip, Typography, Upload } from 'antd'
import { UploadOutlined, FileTextOutlined, DeleteOutlined } from '@ant-design/icons'
import type { UploadProps } from 'antd'
import clsx from 'clsx'
import dayjs from 'dayjs'
import type { UploadedFileInfo } from '@/types/chat'
import { useChatStore } from '@/store/useChatStore'

type Props = {
  disabled: boolean
  uploading: boolean
  uploadedFile: UploadedFileInfo | null
  onUpload: (file: File) => Promise<void>
}

const FileUpload = ({ disabled, uploading, uploadedFile, onUpload }: Props) => {
  const setUploadedFile = useChatStore((s) => s.setUploadedFile)
  const darkMode = useChatStore((s) => s.darkMode)
  const hasUploadedFile = Boolean(uploadedFile)

  const props: UploadProps = {
    accept: '.pdf,.doc,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/msword',
    showUploadList: false,
    disabled: disabled || uploading,
    beforeUpload: async (file) => {
      setUploadedFile({
        name: file.name,
        size: file.size,
        type: file.type,
        uploadedAt: Date.now(),
      })
      await onUpload(file as unknown as File)
      return false
    },
  }

  return (
    <Card
      variant="outlined"
      className={clsx(
        'rounded-3xl border shadow-sm backdrop-blur',
        darkMode ? 'border-white/10 bg-white/5' : 'border-sky-200/70 bg-white/80',
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Typography.Text
            className={clsx('block text-xs font-semibold', darkMode ? 'text-slate-200/90' : 'text-slate-700')}
          >
            Document
          </Typography.Text>
          <Typography.Text className={clsx('block text-xs', darkMode ? 'text-slate-300/70' : 'text-slate-600')}>
            PDF or DOCX upload (mock API)
          </Typography.Text>
        </div>

        <div className="flex items-center gap-2">
          <Upload {...props}>
            <Tooltip title="Upload a document">
              <Button
                aria-label="Upload document"
                icon={<UploadOutlined />}
                loading={uploading}
                disabled={disabled || uploading}
                className="!rounded-xl"
              >
                Upload
              </Button>
            </Tooltip>
          </Upload>

          <Tooltip title="Remove uploaded document">
            <Button
              aria-label="Remove uploaded document"
              icon={<DeleteOutlined />}
              disabled={!hasUploadedFile || uploading}
              onClick={() => setUploadedFile(null)}
              onKeyDown={(e) => {
                if (e.key !== 'Enter') return
                setUploadedFile(null)
              }}
              tabIndex={0}
              className="!rounded-xl"
            >
              Remove
            </Button>
          </Tooltip>
        </div>
      </div>

      <div
        className={clsx(
          'mt-4 rounded-2xl border p-3',
          darkMode ? 'border-white/10 bg-white/5' : 'border-sky-200/70 bg-white',
        )}
      >
        {uploadedFile ? (
          <div className="flex items-start gap-3">
            <div className="mt-0.5 rounded-xl bg-indigo-600 p-2 text-white dark:bg-indigo-300 dark:text-slate-900">
              <FileTextOutlined />
            </div>
            <div className="min-w-0">
              <Typography.Text
                className={clsx('block truncate text-sm font-semibold', darkMode ? 'text-white' : 'text-slate-900')}
              >
                {uploadedFile.name}
              </Typography.Text>
              <Typography.Text className={clsx('block text-xs', darkMode ? 'text-slate-300/70' : 'text-slate-600')}>
                {uploadedFile.serverFileId ? 'Ready for chat' : 'Uploading…'} •{' '}
                {dayjs(uploadedFile.uploadedAt).format('MMM D, HH:mm')}
              </Typography.Text>
            </div>
          </div>
        ) : (
          <Typography.Text className={clsx('block text-sm', darkMode ? 'text-slate-300/70' : 'text-slate-600')}>
            No file uploaded yet.
          </Typography.Text>
        )}
      </div>
    </Card>
  )
}

export default FileUpload

