import { useSearchParams } from 'react-router'
import VideoCard from '../components/VideoCard'
import { videos } from '../data/videos'

function Search() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') ?? ''
  const results = videos.filter((video) =>
    video.title.toLowerCase().includes(query.toLowerCase())
  )

  if (results.length === 0) return <p>No results for “{query}”.</p>

  return (
    <div className="grid content-start gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {results.map((video) => (
        <VideoCard key={video.id} {...video} />
      ))}
    </div>
  )
}

export default Search