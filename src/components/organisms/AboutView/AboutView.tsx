import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import type { AboutContent } from '../../../types/About.types'
import { CareerLog } from '../../molecules/CareerLog'
import { ResumeDownload } from '../../atoms/ResumeDownload'
import { BrandIcon } from '../../atoms/BrandIcon'

export interface AboutViewProps {
  /** About page content */
  content: AboutContent
}

/**
 * AboutView
 * The about page as a terminal session: whoami, bio, career as git log, contact, resume
 */
function Cmd({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="text-sm font-normal text-terminal-text mb-2">
      <span className="font-bold text-terminal-accent-secondary">$</span> {children}
    </h2>
  )
}

export function AboutView({ content }: AboutViewProps) {
  return (
    <div className="max-w-4xl mx-auto py-6 px-4 space-y-7" data-testid="about-view">
      <section aria-labelledby="about-whoami">
        <Cmd id="about-whoami">whoami</Cmd>
        <p className="pl-5">
          <span className="text-2xl font-bold text-terminal-accent">giri</span>{' '}
          <span className="text-terminal-text-secondary">— {content.tagline}</span>
        </p>
      </section>

      <section aria-labelledby="about-bio">
        <Cmd id="about-bio">cat about.md</Cmd>
        <div className="pl-5">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              p: ({ children }) => (
                <p className="text-terminal-text-secondary mb-3 leading-relaxed">{children}</p>
              ),
              strong: ({ children }) => (
                <strong className="text-terminal-accent font-semibold">{children}</strong>
              ),
              a: ({ href, children }) => {
                const external = /^https?:/.test(href ?? '')
                return (
                  <a
                    href={href}
                    className="text-terminal-accent underline hover:no-underline"
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                  >
                    {children}
                  </a>
                )
              },
            }}
          >
            {content.blurb}
          </ReactMarkdown>
        </div>
      </section>

      <section aria-labelledby="career-section">
        <Cmd id="career-section">git log --career</Cmd>
        <CareerLog layers={content.careerLayers} />
      </section>

      {content.contactLinks && content.contactLinks.length > 0 && (
        <section aria-labelledby="contact-section">
          <Cmd id="contact-section">ls ~/contact</Cmd>
          <div className="pl-5">
            <div className="flex flex-wrap gap-3">
              {content.contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target={link.url.startsWith('mailto:') ? undefined : '_blank'}
                  rel={link.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  className="flex items-center gap-2 px-3 py-1.5 text-sm border border-terminal-border rounded hover:bg-terminal-muted/20 transition-colors text-terminal-text hover:text-terminal-accent"
                >
                  <BrandIcon name={link.label} className="w-5 h-5" />
                  <span>{link.label}</span>
                  {!link.url.startsWith('mailto:') && (
                    <svg
                      className="w-3 h-3 text-terminal-muted"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  )}
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="resume-section">
        <Cmd id="resume-section">open resume.pdf</Cmd>
        <div className="pl-5">
          <ResumeDownload url={content.resumeUrl} />
        </div>
      </section>
    </div>
  )
}
