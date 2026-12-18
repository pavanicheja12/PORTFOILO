import { Check, Copy, ExternalLink, Mail, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { creatorProfile } from '../data/caseStudies';

export function ConnectionPoint() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [topic, setTopic] = useState('Internship / Collaboration');
  const [message, setMessage] = useState('');
  const [formFeedback, setFormFeedback] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(creatorProfile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setFormFeedback(
        `Please copy the email address directly: ${creatorProfile.email}`,
      );
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !message.trim()) {
      setFormFeedback(
        'Please enter your name and a brief message before composing.',
      );
      return;
    }

    const subject = encodeURIComponent(
      `[THE DIGITAL ARCHIVE] ${topic} — ${senderName.trim()}`,
    );
    const bodyLines = [
      `Name: ${senderName.trim()}`,
      senderEmail.trim() ? `Reply-To: ${senderEmail.trim()}` : null,
      `Topic: ${topic}`,
      '',
      message.trim(),
    ]
      .filter((line): line is string => line !== null)
      .join('\n');

    const mailtoHref = `mailto:${creatorProfile.email}?subject=${subject}&body=${encodeURIComponent(
      bodyLines,
    )}`;
    window.location.href = mailtoHref;
    setFormFeedback(
      'Opening your email client with the pre-filled inquiry. You can also copy the email address directly.',
    );
  };

  return (
    <>
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="relative z-10 mx-auto max-w-[1360px] border-t hairline-silver px-5 py-20 sm:px-8 lg:py-28"
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Final Scene Closing Statement & Direct Channels */}
          <div className="lg:col-span-5">
            <p className="font-mono-tech text-xs tracking-[0.2em] text-[#C52C3B] uppercase">
              08. The Final Scene
            </p>
            <h2
              id="contact-heading"
              className="mt-3 font-display text-3xl font-bold tracking-tight text-[#F6F4EF] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1]"
            >
              Every memorable product starts with one conversation.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#E8E8E8]/80 sm:text-base">
              Looking for someone who can think visually, learn quickly, and
              build carefully? I&apos;m currently open to UI/UX design, frontend
              engineering, and creative technology internships, freelance
              collaborations, and hackathons.
            </p>

            <div className="mt-8 space-y-4">
              {/* Email Card */}
              <div className="smoked-glass rounded-sm p-5">
                <p className="font-mono-tech text-xs text-[#E8E8E8]/55 uppercase">
                  Direct Email
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${creatorProfile.email}`}
                    className="inline-flex items-center gap-2 font-mono-tech text-sm font-medium text-[#F6F4EF] hover:text-[#C52C3B]"
                  >
                    <Mail className="h-4 w-4 text-[#C52C3B]" aria-hidden="true" />
                    <span>{creatorProfile.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-sm border hairline-silver bg-[#101114]/80 px-3 py-1.5 text-xs text-[#E8E8E8] transition-colors hover:border-[#E8E8E8]/45 whitespace-nowrap shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-[#C52C3B]"
                          aria-hidden="true"
                        />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Verified Social Channels */}
              <div className="grid gap-4 sm:grid-cols-3">
                <a
                  href={creatorProfile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="smoked-glass group flex items-center justify-between rounded-sm p-4 transition-colors hover:border-[#E8E8E8]/35"
                >
                  <div>
                    <p className="font-mono-tech text-[11px] text-[#E8E8E8]/55 uppercase">
                      GitHub
                    </p>
                    <p className="mt-1 font-display text-xs font-semibold text-[#F6F4EF]">
                      @pavanicheja12
                    </p>
                  </div>
                  <ExternalLink
                    className="h-3.5 w-3.5 text-[#E8E8E8]/55 transition-colors group-hover:text-[#C52C3B]"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={creatorProfile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="smoked-glass group flex items-center justify-between rounded-sm p-4 transition-colors hover:border-[#E8E8E8]/35"
                >
                  <div>
                    <p className="font-mono-tech text-[11px] text-[#E8E8E8]/55 uppercase">
                      LinkedIn
                    </p>
                    <p className="mt-1 font-display text-xs font-semibold text-[#F6F4EF]">
                      Pavani Cheja
                    </p>
                  </div>
                  <ExternalLink
                    className="h-3.5 w-3.5 text-[#E8E8E8]/55 transition-colors group-hover:text-[#C52C3B]"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={creatorProfile.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="smoked-glass group flex items-center justify-between rounded-sm p-4 transition-colors hover:border-[#E8E8E8]/35"
                >
                  <div>
                    <p className="font-mono-tech text-[11px] text-[#E8E8E8]/55 uppercase">
                      Instagram
                    </p>
                    <p className="mt-1 font-display text-xs font-semibold text-[#F6F4EF]">
                      {creatorProfile.instagramHandle}
                    </p>
                  </div>
                  <ExternalLink
                    className="h-3.5 w-3.5 text-[#E8E8E8]/55 transition-colors group-hover:text-[#C52C3B]"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Functional Mailto Inquiry Composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="smoked-glass rounded-sm p-6 sm:p-8"
              noValidate
            >
              <div className="flex items-center justify-between border-b hairline-silver pb-4">
                <h3 className="font-display text-lg font-semibold text-[#F6F4EF]">
                  Start a Conversation
                </h3>
                <span className="font-mono-tech text-xs text-[#E8E8E8]/55">
                  Opens Mail Client
                </span>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-[#E8E8E8]/75"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="mt-2 w-full rounded-sm border hairline-silver bg-[#101114]/90 px-3.5 py-2.5 text-sm text-[#F6F4EF] placeholder:text-[#E8E8E8]/35 focus:border-[#C52C3B] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#E8E8E8]/75"
                  >
                    Your Email (optional)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="alex@studio.com"
                    className="mt-2 w-full rounded-sm border hairline-silver bg-[#101114]/90 px-3.5 py-2.5 text-sm text-[#F6F4EF] placeholder:text-[#E8E8E8]/35 focus:border-[#C52C3B] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-topic"
                  className="block text-xs font-medium text-[#E8E8E8]/75"
                >
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="mt-2 w-full rounded-sm border hairline-silver bg-[#101114]/90 px-3.5 py-2.5 text-sm text-[#F6F4EF] focus:border-[#C52C3B] focus:outline-none"
                >
                  <option value="Internship / Collaboration">
                    Internship / Collaboration
                  </option>
                  <option value="UI/UX Design Inquiry">
                    UI/UX Design Inquiry
                  </option>
                  <option value="Frontend Engineering Project">
                    Frontend Engineering Project
                  </option>
                  <option value="Freelance & Creative Direction">
                    Freelance &amp; Creative Direction
                  </option>
                </select>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#E8E8E8]/75"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share context about the opportunity, project, or idea..."
                  className="mt-2 w-full rounded-sm border hairline-silver bg-[#101114]/90 px-3.5 py-2.5 text-sm text-[#F6F4EF] placeholder:text-[#E8E8E8]/35 focus:border-[#C52C3B] focus:outline-none"
                />
              </div>

              {formFeedback && (
                <p
                  role="status"
                  className="mt-4 text-xs leading-relaxed text-[#E8E8E8]/85"
                >
                  {formFeedback}
                </p>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#C52C3B] px-6 py-2.5 text-xs font-semibold tracking-[0.12em] text-[#F6F4EF] uppercase transition-colors hover:bg-[#d63848] whitespace-nowrap shrink-0"
                >
                  <span>Compose Email</span>
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <span className="font-mono-tech text-[11px] text-[#E8E8E8]/50">
                  Direct to {creatorProfile.email}
                </span>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Closing Credits Footer */}
      <footer className="relative z-10 border-t hairline-silver bg-[#101114]/95">
        <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-4 px-5 py-8 text-xs text-[#E8E8E8]/60 sm:flex-row sm:items-center sm:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display font-semibold tracking-wider text-[#F6F4EF]">
              THE DIGITAL ARCHIVE
            </span>
            <span aria-hidden="true">·</span>
            <span>{creatorProfile.fullName}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tech">DESIGN. DEVELOP. DISCOVER.</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={creatorProfile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#F6F4EF]"
            >
              GitHub
            </a>
            <a
              href={creatorProfile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#F6F4EF]"
            >
              LinkedIn
            </a>
            <a
              href={creatorProfile.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#F6F4EF]"
            >
              Instagram
            </a>
            <a
              href={`mailto:${creatorProfile.email}`}
              className="hover:text-[#F6F4EF]"
            >
              Email
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
