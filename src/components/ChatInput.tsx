import { Button, Input, Tooltip } from 'antd'
import { SendOutlined } from '@ant-design/icons'
import { useMemo, useState } from 'react'

type Props = {
  disabled: boolean
  loading: boolean
  placeholder: string
  onSend: (text: string) => Promise<void> | void
}

const ChatInput = ({ disabled, loading, placeholder, onSend }: Props) => {
  const [value, setValue] = useState('')

  const canSend = useMemo(() => {
    if (disabled) return false
    if (loading) return false
    if (!value.trim()) return false
    return true
  }, [disabled, loading, value])

  const handleSend = async () => {
    if (!canSend) return
    const text = value
    setValue('')
    await onSend(text)
  }

  return (
    <div className="flex items-end gap-2">
      <Input.TextArea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        autoSize={{ minRows: 1, maxRows: 5 }}
        aria-label="Message input"
        onKeyDown={async (e) => {
          if (e.key !== 'Enter') return
          if (e.shiftKey) return
          e.preventDefault()
          await handleSend()
        }}
        className="!rounded-2xl !leading-6"
      />

      <Tooltip title={canSend ? 'Send' : 'Upload a document to chat'}>
        <Button
          aria-label="Send message"
          type="primary"
          icon={<SendOutlined />}
          disabled={!canSend}
          loading={loading}
          onClick={handleSend}
          onKeyDown={(e) => {
            if (e.key !== 'Enter') return
            handleSend()
          }}
          tabIndex={0}
          className="!h-[42px] !rounded-2xl"
        />
      </Tooltip>
    </div>
  )
}

export default ChatInput

