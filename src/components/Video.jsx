// A short narrated clip ("Watch it") at the top of a lesson part. Files live in public/videos/:
// <name>.mp4 and a <name>.jpg cover picture. Nothing loads until the learner presses play.
export default function Video({ src, title, minutes }) {
  const base = import.meta.env.BASE_URL + 'videos/';
  const cover = src.replace(/\.mp4$/, '.jpg');
  return (
    <figure className="watch">
      <figcaption>
        <span className="watch-tag">▶ Watch it</span>
        <span className="watch-title">{title}</span>
        {minutes && <span className="watch-len">{minutes}</span>}
      </figcaption>
      <video controls preload="none" playsInline poster={base + cover} src={base + src}>
        Your browser can't play this video.
      </video>
      <p className="watch-note">Captions are in the video. You can pause it any time.</p>
    </figure>
  );
}
