import { useState } from 'react';
import type { FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Loader2, Mail, Send } from 'lucide-react';
import FadeIn from '../components/FadeIn';

/* ────────────────────────────────────────────────────────────────
   Contact – works with NO back-end of your own.

   The form POSTs to Formspree, which emails every message to you.
   SETUP (2 minutes):
     1. Go to https://formspree.io  → sign up → "New form"
     2. Enter YOUR email, create it, copy the form id from the URL
        (https://formspree.io/f/abcdwxyz  →  "abcdwxyz")
     3. Paste it into FORM_ID below and put your email in MY_EMAIL.
   Until FORM_ID is set, the form falls back to opening the visitor's
   mail app (mailto:) so it is never completely dead.
   ──────────────────────────────────────────────────────────────── */

const FORM_ID = 'maeozzrd'; // your Formspree form id
const MY_EMAIL = 'mhidusti@gmail.com';
const TELEGRAM = 'Moadse'; // Telegram username (without @)

const STYLE = `
.ct-glow{background:
  radial-gradient(620px 420px at 85% 15%, rgba(138,61,255,.22), transparent 70%),
  radial-gradient(560px 400px at 5% 85%, rgba(255,42,61,.13), transparent 70%);}
.ct-glass{background:rgba(255,255,255,.05);backdrop-filter:blur(22px) saturate(1.3);
  -webkit-backdrop-filter:blur(22px) saturate(1.3);border:1px solid rgba(255,255,255,.12);
  box-shadow:0 30px 80px -30px rgba(0,0,0,.85), inset 0 1px 0 rgba(255,255,255,.1);}
.ct-grad{background:linear-gradient(100deg,#8a3dff,#ff2a3d);-webkit-background-clip:text;background-clip:text;color:transparent;}
.ct-field{width:100%;background:transparent;color:#fff;border:0;border-bottom:1px solid rgba(255,255,255,.2);
  padding:1.1rem 0 .7rem;font-size:1rem;outline:none;transition:border-color .4s;border-radius:0;}
.ct-field::placeholder{color:transparent}
.ct-field:focus{border-color:#8a3dff}
.ct-field:-webkit-autofill{-webkit-text-fill-color:#fff;transition:background-color 9999s}
.ct-label{position:absolute;left:0;top:1.1rem;font-size:1rem;color:rgba(255,255,255,.5);pointer-events:none;
  transition:all .3s cubic-bezier(.2,.8,.2,1);transform-origin:left top;}
.ct-field:focus ~ .ct-label,.ct-field:not(:placeholder-shown) ~ .ct-label{
  transform:translateY(-1.15rem) scale(.78);color:rgba(255,255,255,.7);letter-spacing:.08em;text-transform:uppercase}
.ct-chip{cursor:pointer;border:1px solid rgba(255,255,255,.18);border-radius:9999px;padding:.5rem 1rem;
  font-size:.78rem;color:rgba(255,255,255,.7);transition:all .3s;user-select:none}
.ct-chip:hover{border-color:rgba(255,255,255,.45)}
input.ct-radio:checked + .ct-chip{background:#fff;color:#0C0C0C;border-color:#fff}
input.ct-radio:focus-visible + .ct-chip{outline:2px solid #8a3dff;outline-offset:2px}
`;

const TOPICS = ['Website', 'Web app', 'API / Back-end', 'Full-stack product', 'Something else'];

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function ContactSection() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [topic, setTopic] = useState(TOPICS[3]);

  const configured = FORM_ID && FORM_ID !== 'YOUR_FORMSPREE_ID';

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    /* honeypot: bots fill this hidden field, humans never see it */
    if (data.get('_gotcha')) return;

    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();

    if (name.length < 2) return fail('Please tell me your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail('That email address does not look right.');
    if (message.length < 10) return fail('Write a few words about your project (at least 10 characters).');

    /* no Formspree id yet → open the visitor's mail app so nothing is lost */
    if (!configured) {
      const body = `${message}\n\n— ${name} (${email})\nTopic: ${topic}`;
      window.location.href = `mailto:${MY_EMAIL}?subject=${encodeURIComponent(`[${topic}] from ${name}`)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus('sending');
    setError('');
    data.set('topic', topic);
    data.set('_subject', `New message from ${name} — ${topic}`);

    try {
      const res = await fetch(`https://formspree.io/f/${FORM_ID}`, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error();
      setStatus('sent');
      form.reset();
    } catch {
      fail('Something went wrong. Please try again, or email me directly.');
    }
  }

  function fail(msg: string) {
    setError(msg);
    setStatus('error');
  }

  return (
    <section
      id="contact"
      className="relative z-10 -mt-10 overflow-hidden rounded-t-[40px] bg-[#050507] px-5 pb-20 pt-20 text-white sm:-mt-12 sm:rounded-t-[50px] sm:px-8 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pb-28 md:pt-28"
    >
      <style>{STYLE}</style>
      <div aria-hidden className="ct-glow pointer-events-none absolute inset-0" />

      <div className="relative mx-auto grid max-w-[1400px] gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        {/* ───────── left: big statement ───────── */}
        <FadeIn y={40} className="flex flex-col justify-between gap-12">
          <div>
            <p className="mb-6 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-white/60">
              <span className="h-px w-10 bg-white/40" />
              04 — Contact
              <span
                aria-hidden
                className="h-1.5 w-1.5 rounded-full bg-[#ff2a3d] shadow-[0_0_12px_#ff2a3d]"
              />
            </p>
            <h2
              className="font-display font-black uppercase leading-[.88] tracking-tight"
              style={{ fontSize: 'clamp(3.2rem, 9.5vw, 9rem)' }}
            >
              Let&apos;s
              <br />
              build <span className="ct-grad">it.</span>
            </h2>
            <p className="mt-8 max-w-md text-base font-light leading-relaxed text-white/65 sm:text-lg">
              Tell me about your idea. Anyone can write here and your message lands straight in my inbox. I usually
              answer within a day.
            </p>
          </div>

          <div className="flex flex-col gap-5">
            <a
              href={`mailto:${MY_EMAIL}`}
              data-cursor
              className="group inline-flex w-fit items-center gap-3 text-lg text-white/85 transition-colors hover:text-white sm:text-2xl"
            >
              <span className="ct-glass flex h-12 w-12 items-center justify-center rounded-full">
                <Mail size={18} />
              </span>
              <span className="break-all border-b border-white/30 pb-0.5 transition-colors group-hover:border-white">{MY_EMAIL}</span>
              <ArrowUpRight
                size={18}
                className="shrink-0 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
            <a
              href={`https://t.me/${TELEGRAM}`}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor
              className="group inline-flex w-fit items-center gap-3 text-lg text-white/85 transition-colors hover:text-white sm:text-2xl"
            >
              <span className="ct-glass flex h-12 w-12 items-center justify-center rounded-full">
                <Send size={18} />
              </span>
              <span className="border-b border-white/30 pb-0.5 transition-colors group-hover:border-white">@{TELEGRAM}</span>
              <ArrowUpRight
                size={18}
                className="shrink-0 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </FadeIn>

        {/* ───────── right: the form ───────── */}
        <FadeIn y={50} delay={0.1}>
          <div className="ct-glass relative overflow-hidden rounded-[2rem] p-6 sm:rounded-[2.5rem] sm:p-10 lg:p-12">
            <AnimatePresence mode="wait">
              {status === 'sent' ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="flex min-h-[460px] flex-col items-center justify-center gap-5 text-center"
                >
                  <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-[#0C0C0C] shadow-[0_0_60px_rgba(138,61,255,.6)]">
                    <Check size={36} />
                  </span>
                  <h3 className="font-display text-3xl font-bold sm:text-4xl">Message sent!</h3>
                  <p className="max-w-sm text-white/65">
                    Thank you. I got your message and will reply to your email soon.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="mt-2 rounded-full border border-white/25 px-6 py-3 text-sm transition-colors hover:bg-white/10"
                  >
                    Send another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={onSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8"
                >
                  {/* honeypot */}
                  <input
                    type="text"
                    name="_gotcha"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden
                    className="absolute -left-[9999px] h-0 w-0 opacity-0"
                  />

                  <div className="grid gap-8 sm:grid-cols-2">
                    <div className="relative">
                      <input id="ct-name" name="name" type="text" placeholder=" " autoComplete="name" required className="ct-field" />
                      <label htmlFor="ct-name" className="ct-label">Your name</label>
                    </div>
                    <div className="relative">
                      <input id="ct-email" name="email" type="email" placeholder=" " autoComplete="email" required className="ct-field" />
                      <label htmlFor="ct-email" className="ct-label">Your email</label>
                    </div>
                  </div>

                  <fieldset>
                    <legend className="mb-3 text-[11px] uppercase tracking-[0.25em] text-white/50">
                      I need help with
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {TOPICS.map((t) => (
                        <label key={t}>
                          <input
                            type="radio"
                            name="topic_choice"
                            value={t}
                            checked={topic === t}
                            onChange={() => setTopic(t)}
                            className="ct-radio sr-only"
                          />
                          <span className="ct-chip inline-block">{t}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="relative">
                    <textarea
                      id="ct-msg"
                      name="message"
                      rows={5}
                      placeholder=" "
                      required
                      className="ct-field resize-none"
                    />
                    <label htmlFor="ct-msg" className="ct-label">Tell me about your project</label>
                  </div>

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      data-cursor
                      disabled={status === 'sending'}
                      className="group inline-flex items-center justify-center gap-3 rounded-full bg-white px-9 py-4 text-sm font-medium uppercase tracking-widest text-[#0C0C0C] transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_18px_50px_-12px_rgba(138,61,255,.7)] disabled:opacity-70"
                    >
                      {status === 'sending' ? (
                        <>
                          Sending <Loader2 size={16} className="animate-spin" />
                        </>
                      ) : (
                        <>
                          Send message
                          <Send
                            size={16}
                            className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-1"
                          />
                        </>
                      )}
                    </button>

                    <p role="alert" aria-live="polite" className="min-h-[1.25rem] text-sm text-[#ff6b7a]">
                      {status === 'error' ? error : ''}
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </FadeIn>
      </div>

      <p className="relative mx-auto mt-20 max-w-[1400px] border-t border-white/10 pt-6 text-center text-xs text-white/40">
        © {new Date().getFullYear()} Mohadese Doosti · Full stack developer
      </p>
    </section>
  );
}
