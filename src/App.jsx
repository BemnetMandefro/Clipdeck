import Header from './components/Header'
import Sidebar from './components/Sidebar'
import { Routes, Route } from 'react-router'
import Home from './pages/Home'
import Watch from './pages/Watch'
import Search from './pages/Search'

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-4">
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/watch/:id" element={<Watch />} />
    <Route path="/search" element={<Search />} />
  </Routes>
</main>
      </div>
    </div>
  )
}

export default App