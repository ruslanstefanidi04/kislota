import type { Track } from "@/shared/data/catalog";
import { thumb, watchUrl } from "@/shared/data/catalog";

function fmt(duration: number | null) {
  if (!duration || duration <= 0) return "";
  const m = Math.floor(duration / 60);
  const s = Math.floor(duration % 60)
    .toString()
    .padStart(2, "0");
  return `${m}:${s}`;
}

export function TrackGrid({ tracks }: { tracks: Track[] }) {
  if (!tracks.length) return null;
  return (
    <div className="acid-grid">
      {tracks.map((track, i) => {
        const time = fmt(track.duration);
        return (
          <a
            key={track.id}
            className="acid-card"
            href={watchUrl(track.id)}
            target="_blank"
            rel="noreferrer"
            style={{ ["--card-i" as string]: Math.min(i, 28) }}
          >
            <img src={thumb(track.id)} alt={track.title} loading="lazy" />
            {time ? <div className="meta">{time}</div> : null}
            <h3>{track.title}</h3>
          </a>
        );
      })}
    </div>
  );
}

export function TrackList({ tracks }: { tracks: Track[] }) {
  if (!tracks.length) return null;
  return (
    <div className="acid-list">
      {tracks.map((track, i) => {
        const time = fmt(track.duration);
        return (
          <a
            key={track.id}
            href={watchUrl(track.id)}
            target="_blank"
            rel="noreferrer"
            style={{ ["--card-i" as string]: Math.min(i, 28) }}
          >
            <img src={thumb(track.id)} alt="" aria-hidden loading="lazy" />
            <div>
              {time ? <div className="meta">{time}</div> : null}
              <strong>{track.title}</strong>
            </div>
          </a>
        );
      })}
    </div>
  );
}
