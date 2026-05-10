import VideoPlayer from '../VideoPlayer/VideoPlayer';
import EmbedPlayer from '../EmbedPlayer/EmbedPlayer';
import LottiePlayer from '../LottiePlayer/LottiePlayer';
import styles from './MediaBlock.module.css';

// Routes to the correct media component based on media.type
export default function MediaBlock({ media }) {
  if (!media || !media.src) return null;

  const { type, src, alt, caption, poster, loop, autoplay, speed } = media;

  switch (type) {
    case 'image':
      return (
        <figure className={styles.imageWrap}>
          <img
            className={styles.image}
            src={src}
            alt={alt || ''}
            loading="lazy"
          />
          {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
        </figure>
      );

    case 'video':
      return <VideoPlayer src={src} poster={poster} caption={caption} />;

    case 'youtube':
    case 'vimeo':
      return <EmbedPlayer src={src} type={type} caption={caption} />;

    case 'lottie':
      return (
        <LottiePlayer
          src={src}
          mode="inline"
          loop={loop !== false}
          autoplay={autoplay !== false}
          speed={speed || 1}
        />
      );

    default:
      return null;
  }
}
