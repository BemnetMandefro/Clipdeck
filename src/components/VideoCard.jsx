function VideoCard({ title, channel, views, thumbnail }) {
  return (
    <article>
      <img src={thumbnail} alt="" className="aspect-video w-full rounded-xl object-cover" />
      <h2 className="mt-2 font-semibold">{title}</h2>
      <p className="text-sm text-gray-600">{channel}</p>
      <p className="text-sm text-gray-600">{views}</p>
    </article>
  )
}

export default VideoCard