import { useState } from 'react'
import { Link, useNavigate } from 'react-router'

function Header() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  function handleSubmit(event) {
    event.preventDefault()
    if (!query.trim()) return
    navigate(`/search?q=${encodeURIComponent(query.trim())}`)
  }

  return (
    <header className="flex items-center justify-between gap-4 border-b border-gray-200 px-4 py-3">
      <Link to="/" className="text-xl font-bold">Clipdeck</Link>
      <form onSubmit={handleSubmit} className="w-full max-w-md">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search"
          aria-label="Search videos"
          className="w-full rounded-full border border-gray-300 px-4 py-2"
        />
      </form>
    </header>
  )
}

export default Header