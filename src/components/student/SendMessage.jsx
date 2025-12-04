import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { toast } from 'react-toastify'
import { sendMessage, listMessagesForUser, listMessagesBySenderReceiver } from '../../services/messageService'
import { listTeachers } from '../../services/teacherService'
import { PAGE_VARIANTS } from '../../utils/constants'
import { useAuth } from '../../hooks/useAuth'

const SendMessage = () => {
  const { currentUser } = useAuth()
  const [teachers, setTeachers] = useState([])
  const [form, setForm] = useState({ receiverId: '', subject: '', content: '' })
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState([])
  const [selected, setSelected] = useState(null)
  const [reply, setReply] = useState('')
  const [sendingReply, setSendingReply] = useState(false)

  useEffect(() => {
    const load = async () => {
      try {
        const data = await listTeachers()
        setTeachers(data)
      } catch (error) {
        toast.error(error.message)
      }
    }
    load()
  }, [])

  useEffect(() => {
    const loadMessages = async () => {
      if (!currentUser) return
      try {
        const inbox = await listMessagesForUser(currentUser.uid)
        const sent = await listMessagesBySenderReceiver(currentUser.uid)
        setMessages([...(inbox || []), ...(sent || [])])
      } catch (error) {
        toast.error(error.message)
      }
    }
    loadMessages()
  }, [currentUser])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const teacher = teachers.find((t) => t.id === form.receiverId)
      await sendMessage({
        ...form,
        senderId: currentUser?.uid,
        senderName: currentUser?.displayName,
        senderEmail: currentUser?.email,
        senderRole: 'student',
        receiverName: teacher?.name,
      })
      toast.success('Message sent')
      setForm({ receiverId: '', subject: '', content: '' })
    } catch (error) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleReply = async (e) => {
    e.preventDefault()
    if (!selected) return
    setSendingReply(true)
    try {
      await sendMessage({
        senderId: currentUser?.uid,
        senderName: currentUser?.displayName,
        senderEmail: currentUser?.email,
        senderRole: 'student',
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
      setSendingReply(false)
    }
  }

  const sortedMessages = useMemo(
    () =>
      messages.sort((a, b) => {
        const da = a.createdAt?.toDate ? a.createdAt.toDate() : new Date(a.createdAt || 0)
        const db = b.createdAt?.toDate ? b.createdAt.toDate() : new Date(b.createdAt || 0)
        return db - da
      }),
    [messages],
  )

  return (
    <motion.div variants={PAGE_VARIANTS} initial="initial" animate="animate" exit="exit" className="space-y-4">
      <h2 className="text-xl font-semibold">Messages</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4">
          <form onSubmit={handleSubmit} className="card-surface p-4 space-y-3">
            <h3 className="text-lg font-semibold">Message a Teacher</h3>
            <select
              name="receiverId"
              value={form.receiverId}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2 text-[var(--color-text)]"
            >
              <option value="" disabled className="text-[var(--color-text)] bg-[var(--color-surface)]">
                Select teacher
              </option>
              {teachers.map((teacher) => (
                <option
                  key={teacher.id}
                  value={teacher.id}
                  className="text-[var(--color-text)] bg-[var(--color-surface)]"
                >
                  {teacher.name}
                </option>
              ))}
            </select>
            <input
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Subject"
              required
              className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2"
            />
            <textarea
              name="content"
              value={form.content}
              onChange={handleChange}
              placeholder="Your message"
              required
              className="w-full rounded-lg border border-white/10 bg-transparent px-3 py-2"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 rounded-lg bg-[var(--color-highlight)] text-white disabled:opacity-50"
            >
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>

          <div className="card-surface p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Inbox & Replies</h3>
              <span className="text-xs text-[var(--color-text-secondary)]">Newest first</span>
            </div>
            {sortedMessages.map((msg) => (
              <div
                key={msg.id}
                className={`border border-white/10 rounded-lg px-3 py-2 cursor-pointer ${
                  selected?.id === msg.id ? 'border-[var(--color-accent)]/50' : ''
                }`}
                onClick={() => setSelected(msg)}
              >
                <p className="font-semibold">{msg.subject}</p>
                <p className="text-sm text-[var(--color-text-secondary)]">
                  {msg.senderRole === 'teacher' ? 'From' : 'To'} {msg.senderName || msg.receiverName}
                </p>
                <p className="text-sm mt-1 line-clamp-2">{msg.content}</p>
              </div>
            ))}
            {sortedMessages.length === 0 && (
              <p className="text-sm text-[var(--color-text-secondary)]">No messages yet.</p>
            )}
          </div>
        </div>
        <div className="card-surface p-4 space-y-3">
          <h3 className="text-lg font-semibold">Reply</h3>
          {selected ? (
            <form onSubmit={handleReply} className="space-y-3">
              <div className="text-sm text-[var(--color-text-secondary)]">
                <p className="font-semibold text-[var(--color-text)]">{selected.subject}</p>
                <p>{selected.senderRole === 'teacher' ? `To: ${selected.senderName}` : `To: ${selected.receiverName}`}</p>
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
                disabled={sendingReply}
                className="w-full rounded-lg bg-[var(--color-highlight)] text-white py-2 text-sm disabled:opacity-60"
              >
                {sendingReply ? 'Sending...' : 'Send Reply'}
              </button>
            </form>
          ) : (
            <p className="text-sm text-[var(--color-text-secondary)]">Select a conversation to reply.</p>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default SendMessage
