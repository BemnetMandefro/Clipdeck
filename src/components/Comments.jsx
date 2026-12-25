import { useState } from 'react'

function Comments({ videoId }) {
  const storageKey = `comments-${videoId}`
  const [comments, setComments] = useState(() =>
    JSON.parse(localStorage.getItem(storageKey) ?? '[]')
  )
  const [text, setText] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    if (!text.trim()) return

    const updated = [{ id: crypto.randomUUID(), text: text.trim() }, ...comments]
    setComments(updated)
    localStorage.setItem(storageKey, JSON.stringify(updated))
    setText('')
  }

  return (
    <section className="mt-6">
      <h3 className="font-bold">Comments ({comments.length})</h3>

      <form onSubmit={handleSubmit} className="mt-2 flex gap-2">
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Add a comment"
          aria-label="Add a comment"
          className="flex-1 border-b border-gray-300 py-2"
        />
        <button type="submit" className="rounded-full bg-black px-4 py-2 text-white">
          Post
        </button>
      </form>

      <ul className="mt-4 space-y-3">
        {comments.map((comment) => (
          <li key={comment.id} className="rounded-lg bg-gray-100 p-3">
            {comment.text}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Comments