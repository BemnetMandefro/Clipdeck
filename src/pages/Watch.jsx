import { useParams } from 'react-router'
import { videos } from '../data/videos'

function Watch() {
  const { id } = useParams()
  const video = videos.find((item) => item.id === id)

  if (!video) return <p>Video not found.</p>

  return (
    <article className="max-w-4xl">
      <img src={video.thumbnail} alt="" className="aspect-video w-full rounded-xl object-cover" />
      <h2 className="mt-3 text-xl font-bold">{video.title}</h2>
      <p className="text-gray-600">{video.channel} · {video.views}</p>
    </article>
  )
}

export default Watch