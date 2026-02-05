import ReactAudioPlayer from 'react-audio-player';

export function CustomAudioPlayer({ src, setNowPlaying }) {
  return (
    <div className="w-full max-w-[600px]">
      <ReactAudioPlayer
        src={src}
        controls
        onPlay={() => {setNowPlaying(true)}}
        onPause={() => {setNowPlaying(false)}}
        className="w-full [&>audio]:w-full [&>audio]:rounded-md"
      />
    </div>
  );
}