import VideoCard from '../components/VideoCard'
import { videos } from '../data/videos'

function Home() {
  return (
    <div className="grid content-start gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {videos.map((video) => (
        <VideoCard key={video.id} {...video} />
      ))}
    </div>
  )
}

export default Home