import VideoCard from './VideoCard'
import { videos } from '../data/videos'

function RelatedVideos({ currentId }) {
  const related = videos.filter((video) => video.id !== currentId)

  return (
    <aside className="w-full lg:w-72 lg:shrink-0">
      <h3 className="mb-3 font-bold">Related videos</h3>
      <div className="space-y-4">
        {related.map((video) => (
          <VideoCard key={video.id} {...video} />
        ))}
      </div>
    </aside>
  )
}

export default RelatedVideos