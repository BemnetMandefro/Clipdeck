import Header from './components/Header'
import Sidebar from './components/Sidebar'

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-4">Videos will go here</main>
      </div>
    </div>
  )
}

export default App