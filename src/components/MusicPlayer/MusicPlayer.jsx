import { useRef, useState } from "react";
import "./MusicPlayer.css";

function MusicPlayer() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    audio.volume = 0.25; 
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setUnavailable(true));
  };

  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setIsMuted(audio.muted);
  };

  return (
    <div className="music" role="group" aria-label="Background music controls">
    
      <audio
        ref={audioRef}
        src="/src/assets/audio/ambient-theme.mp3"
        loop
        preload="none"
        onError={() => setUnavailable(true)}
      />

      <button
        className="music__btn"
        onClick={togglePlay}
        disabled={unavailable}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? "Pause background music" : "Play background music"}
        title={unavailable ? "Add ambient-theme.mp3 to assets/audio to enable music" : undefined}
      >
        <span className="music__icon" aria-hidden="true">
          {isPlaying ? "❚❚" : "▶"}
        </span>
      </button>

      <button
        className="music__btn music__btn--mute"
        onClick={toggleMute}
        disabled={unavailable || !isPlaying}
        aria-pressed={isMuted}
        aria-label={isMuted ? "Unmute background music" : "Mute background music"}
      >
        <span className="music__icon" aria-hidden="true">
          {isMuted ? "🔇" : "🔊"}
        </span>
      </button>
    </div>
  );
}

export default MusicPlayer;
