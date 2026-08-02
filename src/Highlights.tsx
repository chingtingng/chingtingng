import { useEffect, useState } from 'react'
import { featuredVod, tiktokVideos, twitchClips } from './media'

function useEmbedParent() {
  const [parent, setParent] = useState('localhost')

  useEffect(() => {
    setParent(window.location.hostname || 'localhost')
  }, [])

  return parent
}

export function Highlights() {
  const parent = useEmbedParent()

  return (
    <section className="media" aria-labelledby="media-heading">
      <h2 id="media-heading" className="section-title">
        Highlights
      </h2>
      <p className="media-intro">
        A few moments from Twitch and TikTok — clips, a recent VOD, and short
        videos.
      </p>

      <div className="media-block">
        <div className="media-block-head">
          <h3>Twitch clips</h3>
          <a
            href="https://www.twitch.tv/cassiejt/clips"
            target="_blank"
            rel="noreferrer noopener"
          >
            More clips →
          </a>
        </div>
        <div className="clip-grid">
          {twitchClips.map((clip) => (
            <figure key={clip.slug} className="embed-frame embed-clip">
              <iframe
                title={`Twitch clip: ${clip.title}`}
                src={`https://clips.twitch.tv/embed?clip=${clip.slug}&parent=${encodeURIComponent(parent)}&autoplay=false`}
                allowFullScreen
                loading="lazy"
              />
              <figcaption>
                <a href={clip.href} target="_blank" rel="noreferrer noopener">
                  {clip.title}
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="media-block">
        <div className="media-block-head">
          <h3>Recent VOD</h3>
          <a
            href="https://www.twitch.tv/cassiejt/videos"
            target="_blank"
            rel="noreferrer noopener"
          >
            All VODs →
          </a>
        </div>
        <figure className="embed-frame embed-vod">
          <iframe
            title={`Twitch VOD: ${featuredVod.title}`}
            src={`https://player.twitch.tv/?video=${featuredVod.id}&parent=${encodeURIComponent(parent)}&autoplay=false`}
            allowFullScreen
            loading="lazy"
          />
          <figcaption>
            <a href={featuredVod.href} target="_blank" rel="noreferrer noopener">
              {featuredVod.title}
            </a>
          </figcaption>
        </figure>
      </div>

      <div className="media-block">
        <div className="media-block-head">
          <h3>TikTok</h3>
          <a
            href="https://www.tiktok.com/@cassiejt.ttv"
            target="_blank"
            rel="noreferrer noopener"
          >
            More on TikTok →
          </a>
        </div>
        <div className="tiktok-grid">
          {tiktokVideos.map((video) => (
            <figure key={video.id} className="embed-frame embed-tiktok">
              <iframe
                title={`TikTok: ${video.title}`}
                src={`https://www.tiktok.com/player/v1/${video.id}?music_info=0&description=0&autoplay=0&loop=0&rel=0`}
                allow="encrypted-media; fullscreen; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
              <figcaption>
                <a href={video.href} target="_blank" rel="noreferrer noopener">
                  {video.title}
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
