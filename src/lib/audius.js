const AUDIUS_API_BASE = 'https://api.audius.co/v1'
const PLAYLIST_ID = 'dp2Vo4m'

export async function fetchPlaylist() {
  const res = await fetch(`${AUDIUS_API_BASE}/playlists/${PLAYLIST_ID}`)
  if (!res.ok) throw new Error(`Failed to fetch playlist: ${res.status}`)
  const json = await res.json()
  const playlist = json.data[0]

  const seen = new Set()
  const uniqueTracks = playlist.tracks.filter(t => {
    const key = `${t.title}-${t.user?.name}`
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })

  const artistMap = new Map()
  uniqueTracks.forEach(t => {
    if (t.user && !artistMap.has(t.user.id || t.user.user_id)) {
      artistMap.set(t.user.id || t.user.user_id, t.user)
    }
  })

  return {
    playlist: {
      name: playlist.playlist_name,
      description: playlist.description,
      artwork: playlist.artwork,
      totalPlays: playlist.total_play_count,
      favorites: playlist.favorite_count,
      reposts: playlist.repost_count,
      trackCount: uniqueTracks.length,
      slug: playlist.slug,
      id: playlist.id,
      owner: mapArtist(playlist.user),
    },
    tracks: uniqueTracks.map(mapTrack),
    artists: Array.from(artistMap.values()).map(mapArtist),
    genres: [...new Set(uniqueTracks.map(t => t.genre).filter(Boolean))],
    moods: [...new Set(uniqueTracks.map(t => t.mood).filter(Boolean))],
  }
}

function mapTrack(t) {
  return {
    id: t.id,
    title: t.title,
    genre: t.genre,
    mood: t.mood,
    duration: t.duration,
    playCount: t.play_count,
    favoriteCount: t.favorite_count,
    repostCount: t.repost_count,
    artwork: t.artwork,
    description: t.description,
    slug: t.slug,
    streamUrl: `${AUDIUS_API_BASE}/tracks/${t.id}/stream`,
    artist: t.user ? mapArtist(t.user) : null,
  }
}

function mapArtist(u) {
  if (!u) return null
  return {
    id: u.id || u.user_id,
    name: u.name,
    handle: u.handle,
    bio: u.bio,
    profilePicture: u.profile_picture,
    coverPhoto: u.cover_photo,
    followerCount: u.follower_count,
    trackCount: u.track_count,
    isVerified: u.is_verified,
    instagram: u.instagram_handle,
    twitter: u.twitter_handle,
    tiktok: u.tiktok_handle,
  }
}

export function formatDuration(seconds) {
  if (!seconds) return '0:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

export function formatNumber(num) {
  if (!num) return '0'
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K'
  return num.toString()
}

export function getAudiusTrackUrl(track) {
  if (!track?.artist?.handle || !track?.slug) return '#'
  return `https://audius.co/${track.artist.handle}/${track.slug}`
}

export function getAudiusProfileUrl(artist) {
  if (!artist?.handle) return '#'
  return `https://audius.co/${artist.handle}`
}

export function getPlaylistUrl() {
  return `https://audius.co/Audius/playlist/womens-history-month`
}
