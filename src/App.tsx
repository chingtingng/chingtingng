import './App.css'
import { Highlights } from './Highlights'

const socials = [
  {
    name: 'Twitch',
    handle: 'cassiejt',
    href: 'https://www.twitch.tv/cassiejt',
    label: 'Watch live',
  },
  {
    name: 'YouTube',
    handle: '@cassiejt_ttv',
    href: 'https://www.youtube.com/@cassiejt_ttv',
    label: 'VODs & videos',
  },
  {
    name: 'TikTok',
    handle: '@cassiejt.ttv',
    href: 'https://www.tiktok.com/@cassiejt.ttv',
    label: 'Short clips',
  },
  {
    name: 'Instagram',
    handle: '@chingtingjt',
    href: 'https://www.instagram.com/chingtingjt',
    label: 'Behind the scenes',
  },
] as const

const highlights = [
  {
    title: 'Live streaming',
    copy: 'Games, chat, and hangouts on Twitch — the main stage for hanging out in real time.',
  },
  {
    title: 'Longer content',
    copy: 'Highlights, VODs, and fuller videos living on YouTube for whenever you want to catch up.',
  },
  {
    title: 'Short-form & socials',
    copy: 'Quick clips on TikTok and everyday moments on Instagram.',
  },
] as const

function App() {
  return (
    <div className="page">
      <div className="atmosphere" aria-hidden="true">
        <span className="blob blob-blue" />
        <span className="blob blob-pink" />
        <span className="grain" />
      </div>

      <main className="shell">
        <header className="hero">
          <p className="kicker">Streamer · Content creator</p>
          <h1 className="brand">CassieJT</h1>
          <p className="lede">
            A clean little home for my streams, videos, and socials — think mini
            resume for what I make online.
          </p>
        </header>

        <section className="about" aria-labelledby="about-heading">
          <h2 id="about-heading" className="section-title">
            About
          </h2>
          <p className="about-copy">
            Hi, I&apos;m Cassie. I stream on Twitch, post videos on YouTube, and
            share clips and moments across TikTok and Instagram. This page is a
            simple place to find me and see what I&apos;m creating.
          </p>
        </section>

        <section className="resume" aria-labelledby="resume-heading">
          <h2 id="resume-heading" className="section-title">
            What I do
          </h2>
          <ul className="resume-list">
            {highlights.map((item) => (
              <li key={item.title} className="resume-item">
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </li>
            ))}
          </ul>
        </section>

        <Highlights />

        <section className="links" aria-labelledby="links-heading">
          <h2 id="links-heading" className="section-title">
            Find me
          </h2>
          <ul className="link-list">
            {socials.map((social) => (
              <li key={social.name}>
                <a
                  className="link-row"
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <span className="link-main">
                    <span className="link-name">{social.name}</span>
                    <span className="link-handle">{social.handle}</span>
                  </span>
                  <span className="link-meta">
                    <span className="link-label">{social.label}</span>
                    <span className="link-arrow" aria-hidden="true">
                      →
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <footer className="footer">
          <p>Thanks for stopping by ♡</p>
        </footer>
      </main>
    </div>
  )
}

export default App
