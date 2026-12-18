import { useEffect, useState } from 'react'

// Last.fm account that Spotify scrobbles to, and a Last.fm API key
// (create one at https://www.last.fm/api/account/create). The key is
// read-only and meant to be used in the browser, so it's fine to commit.
const LASTFM_USER = ''
const LASTFM_API_KEY = ''

const REFRESH_MS = 30_000
// Last.fm returns this grey star image when a track has no album art.
const PLACEHOLDER_ART = '2a96cbd8b46e442fc41c2b86b821562f'

async function fetchLatestTrack() {
  const params = new URLSearchParams({
    method: 'user.getrecenttracks',
    user: LASTFM_USER,
    api_key: LASTFM_API_KEY,
    format: 'json',
    limit: '1',
  })
  const response = await fetch(`https://ws.audioscrobbler.com/2.0/?${params}`)
  if (!response.ok) throw new Error(`Last.fm responded ${response.status}`)

  const data = await response.json()
  const track = [data.recenttracks?.track].flat()[0]
  if (!track) return null

  const art = track.image?.find((image) => image.size === 'large')?.['#text'] || ''
  const title = track.name
  const artist = track.artist?.['#text'] || ''

  return {
    title,
    artist,
    art: art.includes(PLACEHOLDER_ART) ? '' : art,
    nowPlaying: track['@attr']?.nowplaying === 'true',
    link: `https://open.spotify.com/search/${encodeURIComponent(`${title} ${artist}`)}`,
  }
}

function NowPlaying({ fallback = null }) {
  const [track, setTrack] = useState(null)
  const configured = Boolean(LASTFM_USER && LASTFM_API_KEY)

  useEffect(() => {
    if (!configured) return undefined

    let cancelled = false
    const load = () => {
      if (document.hidden) return
      fetchLatestTrack()
        .then((latest) => { if (!cancelled && latest) setTrack(latest) })
        .catch(() => {})
    }

    load()
    const timer = setInterval(load, REFRESH_MS)
    document.addEventListener('visibilitychange', load)
    return () => {
      cancelled = true
      clearInterval(timer)
      document.removeEventListener('visibilitychange', load)
    }
  }, [configured])

  if (!track) return fallback

  return (
    <a
      className={`now-playing${track.nowPlaying ? ' is-playing' : ''}`}
      href={track.link}
      target="_blank"
      rel="noreferrer"
      aria-label={`${track.nowPlaying ? 'Now playing' : 'Last played'}: ${track.title} by ${track.artist}. Open in Spotify`}
    >
      <span className="now-playing-art" aria-hidden="true">
        {track.art ? <img src={track.art} alt="" /> : <span>♪</span>}
      </span>
      <span className="now-playing-text">
        <span className="now-playing-label">{track.nowPlaying ? 'Now playing' : 'Last played'}</span>
        <span className="now-playing-track">
          {track.title}
          <span className="now-playing-artist"> · {track.artist}</span>
        </span>
      </span>
      <span className="now-playing-bars" aria-hidden="true">
        <span /><span /><span /><span />
      </span>
    </a>
  )
}

export default NowPlaying
