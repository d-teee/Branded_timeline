import styles from './EmbedPlayer.module.css';

function toEmbedUrl(src, type) {
  if (type === 'youtube') {
    // Handle youtu.be short links and full watch URLs
    const match =
      src.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|v\/))([a-zA-Z0-9_-]{11})/) ||
      [];
    const id = match[1];
    return id ? `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1` : src;
  }
  if (type === 'vimeo') {
    const match = src.match(/vimeo\.com\/(\d+)/);
    const id = match?.[1];
    return id ? `https://player.vimeo.com/video/${id}?dnt=1` : src;
  }
  return src;
}

export default function EmbedPlayer({ src, type, caption }) {
  const embedUrl = toEmbedUrl(src, type);
  const title    = type === 'youtube' ? 'YouTube video player' : 'Vimeo video player';

  return (
    <figure className={styles.wrap}>
      <div className={styles.ratio}>
        <iframe
          className={styles.iframe}
          src={embedUrl}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      </div>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}
