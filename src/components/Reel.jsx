import { useState, useRef, useEffect } from 'react';
import './Reel.css';

function Reel({ reel }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [following, setFollowing] = useState(false);
  const [showHeart, setShowHeart] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [captionExpanded, setCaptionExpanded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateProgress = () => {
      if (video.duration) {
        setProgress((video.currentTime / video.duration) * 100);
      }
    };

    video.addEventListener('timeupdate', updateProgress);
    return () => video.removeEventListener('timeupdate', updateProgress);
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleDoubleClick = () => {
    if (!liked) {
      setLiked(true);
    }
    setShowHeart(true);
    setTimeout(() => setShowHeart(false), 800);
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(!isMuted);
  };

  const formatCount = (num) => {
    if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + 'M';
    if (num >= 1_000) return (num / 1_000).toFixed(1) + 'K';
    return num.toString();
  };

  return (
    <div className="reel">
      {/* Video */}
      <video
        ref={videoRef}
        className="reel-video"
        src={reel.videoUrl}
        loop
        muted={isMuted}
        autoPlay
        playsInline
        onClick={togglePlay}
        onDoubleClick={handleDoubleClick}
      />

      {/* Play/Pause overlay */}
      {!isPlaying && (
        <div className="play-overlay" onClick={togglePlay}>
          <svg viewBox="0 0 24 24" width="80" height="80" fill="white">
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
      )}

      {/* Double-tap heart animation */}
      {showHeart && (
        <div className="heart-animation">
          <svg viewBox="0 0 24 24" width="100" height="100" fill="#ff3040">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
      )}

      {/* Progress bar */}
      <div className="reel-progress">
        <div className="reel-progress-bar" style={{ width: `${progress}%` }} />
      </div>

      {/* Top bar */}
      <div className="reel-top-bar">
        <span className="reels-label">Reels</span>
        <button className="icon-btn" onClick={toggleMute}>
          {isMuted ? (
            <svg viewBox="0 0 24 24" width="24" height="24" fill="white">
              <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="24" height="24" fill="white">
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
            </svg>
          )}
        </button>
      </div>

      {/* Right sidebar actions */}
      <div className="reel-actions">
        {/* Like */}
        <button className="action-btn" onClick={() => setLiked(!liked)}>
          {liked ? (
            <svg viewBox="0 0 24 24" width="28" height="28" fill="#ff3040">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="28" height="28" fill="white">
              <path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55l-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z" />
            </svg>
          )}
          <span className="action-count">{formatCount(liked ? reel.likes + 1 : reel.likes)}</span>
        </button>

        {/* Comment */}
        <button className="action-btn">
          <svg viewBox="0 0 24 24" width="28" height="28" fill="white">
            <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4V4c0-1.1-.9-2-2-2zm0 15.17L18.83 16H4V4h16v13.17z" />
          </svg>
          <span className="action-count">{formatCount(reel.comments)}</span>
        </button>

        {/* Share */}
        <button className="action-btn">
          <svg viewBox="0 0 24 24" width="28" height="28" fill="white">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
          </svg>
          <span className="action-count">{formatCount(reel.shares)}</span>
        </button>

        {/* Save */}
        <button className="action-btn" onClick={() => setSaved(!saved)}>
          {saved ? (
            <svg viewBox="0 0 24 24" width="28" height="28" fill="white">
              <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="28" height="28" fill="white">
              <path d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2zm0 15l-5-2.18L7 18V5h10v13z" />
            </svg>
          )}
        </button>

        {/* More */}
        <button className="action-btn">
          <svg viewBox="0 0 24 24" width="28" height="28" fill="white">
            <circle cx="12" cy="5" r="2" />
            <circle cx="12" cy="12" r="2" />
            <circle cx="12" cy="19" r="2" />
          </svg>
        </button>

        {/* Music disc */}
        <div className="music-disc">
          <img src={reel.user.avatar} alt="Music" className="music-disc-img" />
        </div>
      </div>

      {/* Bottom overlay: user info + caption + music */}
      <div className="reel-bottom">
        <div className="reel-user-info">
          <img src={reel.user.avatar} alt={reel.user.username} className="reel-avatar" />
          <span className="reel-username">{reel.user.username}</span>
          {!following && (
            <button className="follow-btn" onClick={() => setFollowing(true)}>
              Follow
            </button>
          )}
          {following && (
            <button className="following-btn" onClick={() => setFollowing(false)}>
              Following
            </button>
          )}
        </div>

        <div className={`reel-caption ${captionExpanded ? 'expanded' : ''}`}>
          <p>
            {captionExpanded ? reel.caption : reel.caption.slice(0, 80)}
            {reel.caption.length > 80 && (
              <span
                className="caption-toggle"
                onClick={() => setCaptionExpanded(!captionExpanded)}
              >
                {captionExpanded ? ' less' : '... more'}
              </span>
            )}
          </p>
        </div>

        <div className="reel-music">
          <svg viewBox="0 0 24 24" width="12" height="12" fill="white" className="music-icon">
            <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
          </svg>
          <div className="music-marquee">
            <span>{reel.music}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reel;
