const links = ['Home', 'Trending', 'Music', 'Gaming', 'Liked videos']

function Sidebar() {
  return (
    <aside className="hidden w-52 shrink-0 border-r border-gray-200 p-3 md:block">
      <nav>
        <ul>
          {links.map((link) => (
            <li key={link}>
              <button className="w-full rounded-lg px-3 py-2 text-left hover:bg-gray-100">
                {link}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}

export default Sidebar