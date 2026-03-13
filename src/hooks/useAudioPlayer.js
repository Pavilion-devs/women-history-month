import { useState, useRef, useEffect, useCallback } from 'react'

export function useAudioPlayer(tracks = []) {
  const audioRef = useRef(null)
  const [currentIndex, setCurrentIndex] = useState(-1)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.8)
  const [isLoading, setIsLoading] = useState(false)

  const currentTrack = currentIndex >= 0 && currentIndex < tracks.length
    ? tracks[currentIndex]
    : null

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio()
      audioRef.current.volume = volume
    }

    const audio = audioRef.current

    const onTimeUpdate = () => setProgress(audio.currentTime)
    const onDurationChange = () => setDuration(audio.duration || 0)
    const onEnded = () => {
      if (currentIndex < tracks.length - 1) {
        setCurrentIndex(prev => prev + 1)
      } else {
        setIsPlaying(false)
        setProgress(0)
      }
    }
    const onPlay = () => setIsPlaying(true)
    const onPause = () => setIsPlaying(false)
    const onWaiting = () => setIsLoading(true)
    const onCanPlay = () => setIsLoading(false)
    const onError = () => {
      setIsLoading(false)
      setIsPlaying(false)
    }

    audio.addEventListener('timeupdate', onTimeUpdate)
    audio.addEventListener('durationchange', onDurationChange)
    audio.addEventListener('ended', onEnded)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('waiting', onWaiting)
    audio.addEventListener('canplay', onCanPlay)
    audio.addEventListener('error', onError)

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate)
      audio.removeEventListener('durationchange', onDurationChange)
      audio.removeEventListener('ended', onEnded)
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('waiting', onWaiting)
      audio.removeEventListener('canplay', onCanPlay)
      audio.removeEventListener('error', onError)
    }
  }, [currentIndex, tracks.length, volume])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !currentTrack) return

    audio.src = currentTrack.streamUrl
    audio.load()
    audio.play().catch(() => {})
    setProgress(0)
    setDuration(currentTrack.duration || 0)
  }, [currentIndex, currentTrack?.id])

  const play = useCallback((index) => {
    if (index !== undefined && index !== currentIndex) {
      setCurrentIndex(index)
    } else if (audioRef.current && currentTrack) {
      audioRef.current.play().catch(() => {})
    }
  }, [currentIndex, currentTrack])

  const pause = useCallback(() => {
    audioRef.current?.pause()
  }, [])

  const togglePlay = useCallback((index) => {
    if (index !== undefined && index !== currentIndex) {
      play(index)
    } else if (isPlaying) {
      pause()
    } else if (currentTrack) {
      audioRef.current?.play().catch(() => {})
    } else if (tracks.length > 0) {
      setCurrentIndex(0)
    }
  }, [currentIndex, isPlaying, currentTrack, tracks.length, play, pause])

  const seek = useCallback((time) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time
      setProgress(time)
    }
  }, [])

  const setVol = useCallback((v) => {
    const clamped = Math.max(0, Math.min(1, v))
    setVolume(clamped)
    if (audioRef.current) audioRef.current.volume = clamped
  }, [])

  const next = useCallback(() => {
    if (currentIndex < tracks.length - 1) {
      setCurrentIndex(prev => prev + 1)
    }
  }, [currentIndex, tracks.length])

  const prev = useCallback(() => {
    if (audioRef.current && audioRef.current.currentTime > 3) {
      audioRef.current.currentTime = 0
      setProgress(0)
    } else if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1)
    }
  }, [currentIndex])

  return {
    currentTrack,
    currentIndex,
    isPlaying,
    isLoading,
    progress,
    duration,
    volume,
    play,
    pause,
    togglePlay,
    seek,
    setVolume: setVol,
    next,
    prev,
    hasNext: currentIndex < tracks.length - 1,
    hasPrev: currentIndex > 0,
  }
}
