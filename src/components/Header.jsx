function Header() {
  return (
    <header className="flex items-center justify-between gap-4 border-b border-gray-200 px-4 py-3">
      <h1 className="text-xl font-bold">Clipdeck</h1>
      <input
        type="search"
        placeholder="Search"
        aria-label="Search videos"
        className="w-full max-w-md rounded-full border border-gray-300 px-4 py-2"
      />
    </header>
  )
}

export default Header