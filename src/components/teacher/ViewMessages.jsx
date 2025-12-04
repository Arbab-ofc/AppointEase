import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'react-toastify'
import { listMessagesForUser, listMessagesBySenderReceiver, markMessageRead, sendMessage } from '../../services/messageService'
import { PAGE_VARIANTS } from '../../utils/constants'
import { useAuth } from '../../hooks/useAuth'

const ViewMessages = () => {
  const { currentUser } = useAuth()
  const [messages, setMessages] = useState([])
  const [selected, setSelected] = useState(null)
  const [reply, setReply] = useState('')
  const [sending, setSending] = useState(false)

  useEffect(() => {
    const load = async () => {
      if (!currentUser) return
      try {
        const inbox = await listMessagesForUser(currentUser.uid)
        const sent = await listMessagesBySenderReceiver(currentUser.uid)
        setMessages([...(inbox || []), ...(sent || [])])
      } catch (error) {
        toast.error(error.message)
      }
    }
    load()
  }, [currentUser])

  const markRead = async (id) => {
    try {
      await markMessageRead(id)
      setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, isRead: true } : m)))
    } catch (error) {
      toast.error(error.message)
    }
  }

  const handleSelect = (msg) => {
    setSelected(msg)
    if (!msg.isRead) {
      markRead(msg.id)
    }
  }

  const handleReply = async (e) => {
    e.preventDefault()
    if (!selected) return
    setSending(true)
    try {
      await sendMessage({
        senderId: currentUser.uid,
        senderName: currentUser.displayName,
        senderEmail: currentUser.email,
        senderRole: 'teacher',
        receiverId: selected.senderId,
        receiverName: selected.senderName,
        subject: `Re: ${selected.subject}`,
        content: reply,
        appointmentId: selected.appointmentId || '',
      })
      toast.success('Reply sent')
      setReply('')
    } catch (error) {
      toast.error(error.message)
    } finally {
      setSending(false)
    }
  }

  return (
    <motion.div variants={PAGE_VARIANTS} initial="initial" animate="animate" exit="exit" className="space-y-4">
      <h2 className="text-xl font-semibold">Messages</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-3">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`card-surface p-4 cursor-pointer ${selected?.id === msg.id ? 'border border-[var(--color-accent)]/40' : ''} ${
                msg.isRead ? 'opacity-80' : ''
              }`}
              onClick={() => handleSelect(msg)}
            >
              <p className="font-semibold">{msg.subject}</p>
              <p className="text-sm text-[var(--color-text-secondary)]">From {msg.senderName}</p>
              <p className="mt-2 text-sm line-clamp-2">{msg.content}</p>
            </div>
          ))}
          {messages.length === 0 && (
            <p className="text-sm text-[var(--color-text-secondary)]">No messages yet.</p>
          )}
        </div>
        <div className="card-surface p-4 space-y-3">
          <h3 className="text-lg font-semibold">Reply</h3>
          {selected ? (
            <form onSubmit={handleReply} className="space-y-3">
              <div className="text-sm text-[var(--color-text-secondary)]">
                <p className="font-semibold text-[var(--color-text)]">{selected.subject}</p>
                <p>To: {selected.senderName}</p>
              </div>
              <textarea
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                required
                className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2 min-h-[120px]"
                placeholder="Write your reply"
              />
              <button
                type="submit"
                disabled={sending}
                className="w-full rounded-lg bg-[var(--color-highlight)] text-white py-2 text-sm disabled:opacity-60"
              >
                {sending ? 'Sending...' : 'Send Reply'}
              </button>
            </form>
          ) : (
            <p className="text-sm text-[var(--color-text-secondary)]">Select a message to reply.</p>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default ViewMessages
