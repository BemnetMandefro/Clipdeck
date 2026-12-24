import Header from './components/Header'
import Sidebar from './components/Sidebar'
import VideoCard from './components/VideoCard'
import { videos } from './data/videos'

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <main className="grid flex-1 content-start gap-4 p-4 sm:grid-cols-2 lg:grid-cols-4">
          {videos.map((video) => (
            <VideoCard key={video.id} {...video} />
          ))}
        </main>
      </div>
    </div>
  )
}

export default App