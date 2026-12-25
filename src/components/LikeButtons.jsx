import { useState } from 'react'

function LikeButtons({ videoId }) {
  const storageKey = `reaction-${videoId}`
  const [reaction, setReaction] = useState(() => localStorage.getItem(storageKey))

  function toggle(value) {
    const next = reaction === value ? null : value
    setReaction(next)

    if (next) localStorage.setItem(storageKey, next)
    else localStorage.removeItem(storageKey)
  }

  function buttonStyle(value) {
    const colors = reaction === value ? 'bg-black text-white' : 'bg-gray-100'
    return `rounded-full px-4 py-2 ${colors}`
  }

  return (
    <div className="mt-3 flex gap-2">
      <button type="button" aria-pressed={reaction === 'like'} onClick={() => toggle('like')} className={buttonStyle('like')}>
        👍 Like
      </button>
      <button type="button" aria-pressed={reaction === 'dislike'} onClick={() => toggle('dislike')} className={buttonStyle('dislike')}>
        👎 Dislike
      </button>
    </div>
  )
}

export default LikeButtons