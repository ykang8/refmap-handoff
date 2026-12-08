import type { CSSProperties } from 'react';
import { Link } from 'wouter';
import { ArrowRight, FileText, Headphones, ListMusic, MessageSquareText, SlidersHorizontal, Upload } from 'lucide-react';
import { categoryColors, type Category } from '@/lib/categories';

const repoUrl = 'https://github.com/ykang8/refmap-handoff';

// A static picture of the player, drawn from the demo project's 廻廻奇譚 markers.
const previewBars = Array.from({ length: 72 }, (_, i) => 0.25 + 0.75 * Math.abs(Math.sin(i * 0.37) * Math.cos(i * 0.11 + 1)));
const previewPins: { at: number; category: Category }[] = [{ at: 0.02, category: 'Guitar' }, { at: 0.21, category: 'Drums' }, { at: 0.57, category: 'Mix' }];
const previewMarkers: { time: string; category: Category; like: string; use: string }[] = [
  { time: '0:04', category: 'Guitar', like: 'The guitars hit hard and fast straight away.', use: 'Use a short, punchy guitar figure as the hook.' },
  { time: '0:47', category: 'Drums', like: 'Busy drums that push the vocal forward.', use: 'Program fills between vocal phrases, never on top.' },
];

const features = [
  { icon: Upload, color: categoryColors.Arrangement, title: 'Collect references', body: 'Paste a YouTube link or drop in your own mix. Every reference for a song lives in one project.' },
  { icon: Headphones, color: categoryColors.Vocal, title: 'Mark the exact moment', body: 'Play the track and press M. Tag the moment — Vocal, Drums, Mix… — and write what you like and how you’ll use it.' },
  { icon: SlidersHorizontal, color: categoryColors.Instruments, title: 'See the whole map', body: 'Review every moment by track or by instrument, and jump straight back to the second you meant.' },
  { icon: FileText, color: categoryColors.Drums, title: 'Share a brief', body: 'Turn your markers into a clean creative brief and send it to your producer or engineer.' },
];

const steps = [
  { title: 'Create a project', body: 'One project per song or record.' },
  { title: 'Add references', body: 'YouTube links or audio files.' },
  { title: 'Listen and mark', body: 'Space to play, M to drop a marker.' },
  { title: 'Share the brief', body: 'Copy or share it in one click.' },
];

const audiences = [
  { title: 'Artists & songwriters', body: 'Explain the sound in your head with the exact moments that inspired it.' },
  { title: 'Producers & arrangers', body: 'Get requests grouped by instrument, and check your rough mixes against the references.' },
  { title: 'Mix engineers', body: 'Catch what the composer and producer intend for each part faster, and get it into the first mix.' },
];

export function Landing() {
  const scrollToHow = () => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  return (
    <div className="landing">
      <section className="landing-hero">
        <p className="landing-eyebrow">Reference tracks → creative direction</p>
        <h1>Point to the moment.<br /><span className="landing-gradient">Say what you mean.</span></h1>
        <p className="landing-lead">RefMap turns the songs you reference into direction your producer and mix engineer can act on. Mark the exact second, say what you like and how to use it, and share it as a brief.</p>
        <div className="landing-ctas">
          <Link href="/projects" className="button button-primary button-large" data-testid="link-get-started">Get started <ArrowRight size={16} /></Link>
          <button type="button" className="button button-large" onClick={scrollToHow} data-testid="button-how-it-works">How it works</button>
        </div>
        <p className="landing-note">Free · No account · Your projects stay in your browser</p>
      </section>

      <section className="landing-preview" aria-label="Preview of the RefMap player">
        <div className="preview-window">
          <div className="preview-head"><span className="preview-dots" aria-hidden="true"><i /><i /><i /></span><span>Night Transit › 廻廻奇譚 — Eve</span></div>
          <div className="preview-wave" aria-hidden="true">
            {previewBars.map((height, index) => <i key={index} className={index < 26 ? 'played' : ''} style={{ height: `${height * 100}%` }} />)}
            <span className="preview-playhead" style={{ left: '36%' }} />
          </div>
          <div className="preview-pins" aria-hidden="true">{previewPins.map((pin) => <i key={pin.at} style={{ left: `${pin.at * 100}%`, background: categoryColors[pin.category] }} />)}</div>
          <div className="preview-markers">
            {previewMarkers.map((marker) => (
              <div className="preview-marker" key={marker.time} style={{ '--c': categoryColors[marker.category] } as CSSProperties}>
                <strong>{marker.time}</strong>
                <span className="chip"><i aria-hidden="true" />{marker.category}</span>
                <span className="preview-text"><span>{marker.like}</span><span className="muted">→ {marker.use}</span></span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="landing-section landing-compare">
        <h2>From “this vibe” to direction</h2>
        <div className="compare-grid">
          <div className="compare-card compare-before">
            <span className="compare-label"><MessageSquareText size={14} /> Usually</span>
            <p className="bubble">make the chorus feel like this 🔥<br /><span className="fake-link">youtube.com/watch?v=…</span></p>
            <p className="muted">Which part? Which sound? What should change?</p>
          </div>
          <div className="compare-card compare-after">
            <span className="compare-label"><ListMusic size={14} /> With RefMap</span>
            <div className="brief-line" style={{ '--c': categoryColors.Drums } as CSSProperties}>
              <strong>0:47</strong><span className="chip"><i aria-hidden="true" />Drums</span>
              <span>Busy drums that push the vocal forward. <span className="muted">→ Program fills between vocal phrases.</span></span>
            </div>
            <p className="muted">The exact second, the instrument, and what to do with it.</p>
          </div>
        </div>
      </section>

      <section className="landing-section">
        <h2>Everything a reference needs</h2>
        <div className="feature-grid">
          {features.map(({ icon: Icon, color, title, body }) => (
            <article className="feature-card" key={title} style={{ '--c': color } as CSSProperties}>
              <span className="feature-bar" aria-hidden="true" />
              <Icon size={20} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="landing-section" id="how-it-works">
        <h2>How it works</h2>
        <ol className="steps-row">
          {steps.map((step, index) => (
            <li key={step.title}><span className="step-num">{index + 1}</span><strong>{step.title}</strong><span className="muted">{step.body}</span></li>
          ))}
        </ol>
      </section>

      <section className="landing-section">
        <h2>Who it’s for</h2>
        <div className="audience-grid">
          {audiences.map((audience) => <article className="audience-card" key={audience.title}><h3>{audience.title}</h3><p>{audience.body}</p></article>)}
        </div>
      </section>

      <section className="landing-final">
        <h2>Try it with the demo project</h2>
        <p className="muted">Three references with markers are ready to explore. Nothing to install, no sign-up.</p>
        <div className="landing-ctas">
          <Link href="/projects/night-transit" className="button button-primary button-large" data-testid="link-open-demo">Open the demo <ArrowRight size={16} /></Link>
          <Link href="/projects" className="button button-large" data-testid="link-start-project">Start your own project</Link>
        </div>
      </section>

      <footer className="landing-footer">
        <span>RefMap</span>
        <a href={repoUrl} target="_blank" rel="noreferrer">Code on GitHub</a>
      </footer>
    </div>
  );
}
