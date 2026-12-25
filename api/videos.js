export default async function handler(req, res) {
  const params = new URLSearchParams({
    part: 'snippet,statistics',
    chart: 'mostPopular',
    maxResults: '12',
    key: process.env.YOUTUBE_API_KEY,
  })

  try {
    const response = await fetch(`https://www.googleapis.com/youtube/v3/videos?${params}`)
    const data = await response.json()

    if (!response.ok) {
      console.error(data.error?.message)
      return res.status(response.status).json({ error: 'Could not load videos' })
    }

    const format = new Intl.NumberFormat('en', { notation: 'compact' })
    const videos = data.items.map((item) => ({
      id: item.id,
      title: item.snippet.title,
      channel: item.snippet.channelTitle,
      description: item.snippet.description,
      thumbnail: item.snippet.thumbnails.medium.url,
      views: `${format.format(item.statistics.viewCount ?? 0)} views`,
    }))

    res.setHeader('Cache-Control', 's-maxage=3600')
    res.status(200).json(videos)
  } catch {
    res.status(500).json({ error: 'Something went wrong' })
  }
}