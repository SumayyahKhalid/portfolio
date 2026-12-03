import Image from "next/image";
import { Instrument_Serif, Instrument_Sans } from "next/font/google";
import { ArrowLeft } from "lucide-react";
import DesktopChrome from "../../components/DesktopChrome";
import DesktopWindow from "../../components/DesktopWindow";
import CaseStudyNav from "../../components/CaseStudyNav";
import SoundLink from "../../components/SoundLink";
import {
  Section,
  SectionHeader,
  Body,
  Insight,
  StatRow,
  Shot,
  ScreenToggle,
  DecisionGrid,
  PrototypeEmbed,
} from "../../components/CaseStudy";

/* The Failure Museum's own type, same as the product. */
const fmSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-fm-serif",
});
const fmSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-fm-sans",
});

const serif = "var(--font-fm-serif)";
const sans = "var(--font-fm-sans)";
const mono = sans;
const ink = "#231C17";
/* The three parts of every exhibit, coloured the same way as in the product. */
const misconception = "#7A2E3B";
const realization = "#8A6B22";
const reflection = "#485A70";
const fit = "calc(88vh - 200px)";

export default function FailureMuseumPage() {
  return (
    <DesktopChrome>
      <DesktopWindow
        title={
          <SoundLink href="/work" className="flex items-center gap-3">
            <ArrowLeft size={22} strokeWidth={2.5} />
            <span style={{ fontFamily: sans, fontWeight: 600 }}>Back</span>
          </SoundLink>
        }
        fullHeight
        className={`${fmSerif.variable} ${fmSans.variable} mx-4 my-6 md:ml-[190px] md:mr-[6%] md:my-[4vh] md:mb-[8vh] md:h-[calc(100vh-12vh-26px)] lg:mr-[calc(2%+214px)]`}
      >
        <div
          data-cs-compact
          className={`${fmSerif.variable} ${fmSans.variable} mx-auto max-w-[780px] px-6 py-6 md:px-0`}
          style={
            {
              "--cs-fill": "#E3D8C7",
              "--cs-line": "#CDBFA6",
              "--cs-accent": "#A6783B",
              "--cs-pill": "#E3D8C7",
              "--cs-heading": "var(--font-fm-serif)",
              "--cs-heading-weight": "400",
              "--cs-body": "var(--font-fm-sans)",
              "--cs-label": "var(--font-fm-sans)",
              "--cs-ink": ink,
              "--cs-ink-soft": "rgba(35,28,23,0.62)",
              color: ink,
            } as React.CSSProperties
          }
        >
          <div className="lg:hidden">
            <CaseStudyNav
              font="var(--font-fm-sans)"
              items={[
                { id: "overview", label: "Overview" },
                { id: "problem", label: "Problem" },
                { id: "research", label: "Research" },
                { id: "define", label: "Define" },
                { id: "ideate", label: "Ideate" },
                { id: "design", label: "Design" },
                { id: "try", label: "Try it" },
                { id: "outcome", label: "Outcome" },
              ]}
            />
          </div>

          {/* Overview */}
          <section id="overview" className="scroll-mt-20 pt-6">
            <div
              className="relative h-[280px] overflow-hidden rounded-[16px] sm:h-auto sm:aspect-[2.6/1]"
              style={{ border: "1px solid var(--cs-line)" }}
            >
              <Image
                src="/projects/fm/banner.webp"
                alt=""
                fill
                priority
                sizes="(max-width: 780px) 100vw, 780px"
                className="object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(35,28,23,0.88) 0%, rgba(35,28,23,0.6) 45%, rgba(35,28,23,0.05) 100%)",
                }}
              />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <h1
                  className="text-[36px] leading-[1.05] md:text-[46px]"
                  style={{ fontFamily: serif, color: "#F4EFE7" }}
                >
                  The Failure Museum
                </h1>
                <p
                  className="mt-2 max-w-[34ch] text-[16px] italic leading-[1.4] md:text-[18px]"
                  style={{ fontFamily: serif, color: "#E3C48E" }}
                >
                  A place where students share the mistakes behind what they
                  learned.
                </p>
              </div>
            </div>

            <dl
              className="mt-10 grid grid-cols-2 gap-x-15 gap-y-6 pl-4 text-left sm:grid-cols-4"
              style={{ fontFamily: mono, color: "#000000" }}
            >
              <Meta label="My role">
                Prototyping, branding, survey research
              </Meta>
              <Meta label="Team">
                Sumayyah Khalid, Amrit Nannar, Afeefa Malik, Victoria Leliveld
              </Meta>
              <Meta label="Timeline">48 hours, March 2026</Meta>
              <Meta label="Result">3rd place, UXL Designathon</Meta>
            </dl>

            <div
              className="relative mx-auto mt-10 aspect-[1440/1024] w-full overflow-hidden rounded-[14px]"
              style={{
                border: "1px solid var(--cs-line)",
                maxWidth: "min(100%, calc((88vh - 170px) * 1440 / 1024))",
              }}
            >
              <Image
                src="/projects/fm/final-gallery.webp"
                alt="The Failure Museum gallery"
                fill
                priority
                sizes="(max-width: 780px) 100vw, 780px"
                className="object-cover"
              />
            </div>

            <p
              className="mt-8 max-w-[62ch] text-[16px] leading-[1.7]"
              style={{ fontFamily: sans, color: ink }}
            >
              Students are opening AI before they&apos;ve tried anything on
              their own. In 48 hours, the four of us designed a place where
              students share the mistakes behind what they learned. Each exhibit
              shows{" "}
              <span style={{ color: misconception, fontWeight: 600 }}>
                what someone believed
              </span>
              ,{" "}
              <span style={{ color: realization, fontWeight: 600 }}>
                what changed
              </span>
              , and{" "}
              <span style={{ color: reflection, fontWeight: 600 }}>
                what they know now
              </span>
              .
            </p>
          </section>

          <Section id="problem" ruled>
            <SectionHeader
              title="The problem"
              intro="Imagine an essay due in 30 minutes. Before AI, you'd scramble and figure it out. Now you can skip straight to the answer, and skip the learning with it."
            />

            <Shot
              src="/projects/fm-christina.svg"
              width={2254}
              height={998}
              alt="Christina, 2nd year CS student"
            />
          </Section>

          <Section id="research" ruled>
            <SectionHeader
              title="Research"
              intro="KPMG's 2025 student survey gave us the big picture. Then we surveyed 30+ students ourselves."
            />

            <StatRow
              stats={[
                {
                  value: "48%",
                  label:
                    "say their critical thinking has gotten worse since using AI",
                },
                {
                  value: "73%",
                  label: "of Canadian students rely on AI for schoolwork",
                },
                {
                  value: "45%",
                  label: "say AI is their first instinct on a new assignment",
                },
              ]}
            />
            <Source>Source: KPMG in Canada, October 2025</Source>

            <StatRow
              stats={[
                {
                  value: "68%",
                  label: "care more about the right answer than the process",
                },
                {
                  value: "43%",
                  label: "check the answer after a mistake, then move on",
                },
                {
                  value: "60%",
                  label: "measure progress by grades only",
                },
              ]}
            />
            <Source>Source: our survey of 30+ university students</Source>

            <Insight tight>
              The one that stuck with us: 43% of students look at the right
              answer after a mistake and just move on.
            </Insight>
          </Section>

          <Section id="define" ruled>
            <SectionHeader
              title="Defining the problem"
              intro="We mapped one assignment from start to finish, before and after the Failure Museum."
            />

            <Figure
              src="/projects/fm/journey-today.webp"
              alt="Christina's journey today"
              width={1800}
              height={1392}
            />
            <Figure
              src="/projects/fm/journey-after.webp"
              alt="Christina's journey with The Failure Museum"
              width={1800}
              height={1382}
              caption="The worst part is the first 10 minutes, so that's where we focused."
            />

            <SubHead>Getting specific</SubHead>
            <Body>
              We had to keep asking ourselves who exactly this was for, so we narrowed it
              down step by step.
            </Body>
            <div
              className="mt-4 flex flex-wrap items-center gap-2 text-[14px]"
              style={{ fontFamily: sans }}
            >
              {[
                "students",
                "university students",
                "Gen Z university students who use AI",
                "Gen Z university students who default to AI when starting an assignment",
              ].map((a, i, arr) => (
                <span key={a} className="flex items-center gap-2">
                  <span
                    className="rounded-[8px] px-3 py-1.5"
                    style={{
                      border: "1px solid var(--cs-line)",
                      background:
                        i === arr.length - 1 ? "var(--cs-pill)" : "transparent",
                      fontWeight: i === arr.length - 1 ? 700 : 400,
                    }}
                  >
                    {a}
                  </span>
                  {i < arr.length - 1 && <span aria-hidden>→</span>}
                </span>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Placard tag="Retired" title="First draft" muted>
                Gen Z university students experience reduced confidence and
                eroded critical thinking skills when over relying on AI tools to
                complete independent academic work.
              </Placard>
              <Placard tag="On display" title="After mentor feedback">
                Gen Z university students often default to AI tools when
                starting independent assignments, which reduces their confidence
                in their own thinking and weakens their problem-solving skills.
              </Placard>
            </div>
            <Body>
              He also told us not to let it turn into “AI, but better.” So we
              built something that has nothing to do with AI.
            </Body>
          </Section>

          <Section id="ideate" ruled>
            <SectionHeader
              title="Ideation"
              intro="User stories first, then the brand. I owned the logo and colours."
            />

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Note color="#FFE08A" tilt={-1.2}>
                As a student starting an assignment, I want to see how others
                got stuck on the same topic, so I try it myself before opening
                an AI tool.
              </Note>
              <Note color="#C9E4FF" tilt={0.8}>
                As a student who got something wrong, I want to write down what
                I believed and what changed, so the mistake actually sticks.
              </Note>
              <Note color="#CFEFC4" tilt={-0.6}>
                As a student in a hard course, I want to browse mistakes by
                subject, so I find the ones that apply to me.
              </Note>
            </div>

            <SubHead>Logo</SubHead>
            <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3">
              {[
                [
                  "logo-1",
                  "just the name. too plain, could be a law firm",
                  "#FFE08A",
                ],
                [
                  "logo-2",
                  "columns = museum, but every museum logo does this",
                  "#FFC9D9",
                ],
                [
                  "logo-3",
                  "cracked frame for “failure”. felt too negative",
                  "#C9E4FF",
                ],
                [
                  "logo-4",
                  "arches like museum halls. getting closer",
                  "#CFEFC4",
                ],
                ["logo-5", "F + arched M. went with this", "#FFD3A8"],
              ].map(([src, note, color], i) => (
                <div key={src}>
                  <Image
                    src={`/projects/fm/${src}.webp`}
                    alt={`Logo draft ${i + 1}`}
                    width={864}
                    height={624}
                    sizes="260px"
                    className="w-full rounded-[10px]"
                    style={
                      i === 4
                        ? {
                            outline: "2px solid var(--cs-accent)",
                            outlineOffset: 2,
                          }
                        : undefined
                    }
                  />
                  <Note color={color} tilt={i % 2 ? 1 : -1} small>
                    {note}
                  </Note>
                </div>
              ))}
            </div>

            <SubHead>Colour</SubHead>
            <div className="mt-4 flex flex-col gap-4 sm:flex-row">
              {(
                [
                  [
                    "colour-first",
                    730,
                    1250,
                    "our first version. friendly, but it looked like a wellness app",
                    "#FFC9D9",
                  ],
                  [
                    "colour-library",
                    730,
                    1100,
                    "colours pulled from an old library photo",
                    "#FFE08A",
                  ],
                  [
                    "colour-museum-app",
                    1090,
                    1100,
                    "museum apps: serif titles and placards",
                    "#C9E4FF",
                  ],
                ] as const
              ).map(([src, w, h, note, color]) => (
                <div key={src} style={{ flex: `${w / h} 1 0` }}>
                  <Image
                    src={`/projects/fm/${src}.webp`}
                    alt=""
                    width={w}
                    height={h}
                    sizes="260px"
                    className="w-full rounded-[10px]"
                  />
                  <Note color={color} tilt={-0.8} small>
                    {note}
                  </Note>
                </div>
              ))}
            </div>

            <Figure
              src="/projects/fm/colour-final.webp"
              alt="Final colour palette"
              width={1200}
              height={520}
              caption="Where we landed. Misconception, realization and reflection each got their own colour."
            />
          </Section>

          <section
            id="design"
            className="mt-16 scroll-mt-20 rounded-[20px] px-6 py-10 xl:-mx-10 md:px-10 md:py-12"
            style={
              {
                background: ink,
                color: "#F4EFE7",
                "--cs-ink": "#F4EFE7",
                "--cs-ink-soft": "rgba(244,239,231,0.7)",
                "--cs-line": "rgba(244,239,231,0.2)",
                "--cs-pill": "rgba(244,239,231,0.12)",
              } as React.CSSProperties
            }
          >
            <SectionHeader
              title="From wireframes to final screens"
              intro="Every exhibit has the same three parts. Switch between the wireframe and the final design for each screen."
            />

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {(
                [
                  ["I", "Misconception", "What I believed", misconception],
                  ["II", "Realization", "The turning point", realization],
                  ["III", "Reflection", "What I know now", reflection],
                ] as const
              ).map(([n, name, line, color]) => (
                <div
                  key={name}
                  className="rounded-[12px] p-5"
                  style={{ background: color, color: "#F4EFE7" }}
                >
                  <p
                    className="text-[13px] opacity-80"
                    style={{ fontFamily: serif }}
                  >
                    {n}
                  </p>
                  <p
                    className="mt-1 text-[20px] leading-none"
                    style={{ fontFamily: serif }}
                  >
                    {name}
                  </p>
                  <p
                    className="mt-2 text-[14px] opacity-90"
                    style={{ fontFamily: sans }}
                  >
                    {line}
                  </p>
                </div>
              ))}
            </div>

            <ScreenToggle
              screens={[
                {
                  label: "Welcome",
                  title: "Land on the platform",
                  text: "The side of learning no one shows.",
                  final: "/projects/fm/final-welcome.webp",
                  wire: "/projects/fm/wire-welcome.webp",
                },
                {
                  label: "Set up",
                  title: "Pick your school and major",
                  text: "Opens the wings of the museum that match what you study.",
                  final: "/projects/fm/final-setup.webp",
                  wire: "/projects/fm/wire-setup.webp",
                },
                {
                  label: "Gallery",
                  title: "Browse the gallery",
                  text: "Seeing other students' confusion is what makes yours feel normal.",
                  final: "/projects/fm/final-gallery.webp",
                  wire: "/projects/fm/wire-gallery.webp",
                },
                {
                  label: "Exhibit",
                  title: "Open an exhibit",
                  text: "Always three parts: what they believed, what changed, what they know now.",
                  final: "/projects/fm/final-exhibit.webp",
                  wire: "/projects/fm/wire-exhibit.webp",
                },
                {
                  label: "Add exhibit",
                  title: "Add your own",
                  text: "Guided prompts instead of a blank box.",
                  final: "/projects/fm/final-add.webp",
                  wire: "/projects/fm/wire-add.webp",
                },
                {
                  label: "Profile",
                  title: "Your museum",
                  text: "Everything you've put on display. No grades, no scores.",
                  final: "/projects/fm/final-profile.webp",
                  wire: "/projects/fm/wire-profile.webp",
                },
              ]}
            />

            <SubHead>Key decisions</SubHead>
            <DecisionGrid
              items={[
                {
                  title: "Three boxes, not a blank one",
                  text: "43% of students don't reflect after a mistake. Three specific questions are easier to start than an empty box.",
                },
                {
                  title: "Public, not private",
                  text: "Struggle feels shameful because it stays hidden. The risk is people only sharing the flattering failures.",
                },
                {
                  title: "We called it a museum",
                  text: "A museum means curation and display. A mistakes log means shame. Most other decisions followed from this one.",
                },
                {
                  title: "Why it looks old",
                  text: "Every AI tool looks white and futuristic. We went beige, serif and archival so it feels slower on purpose.",
                },
              ]}
            />
          </section>

          <Section id="try" ruled>
            <SectionHeader
              title="Try it yourself"
              intro="This is our Figma prototype. Click around and see what you find."
            />
            <PrototypeEmbed
              src="https://embed.figma.com/proto/RllWpP6UGbTiCvNHiEH70h/THE-FAILURE-MUSEUM?node-id=4418-169&starting-point-node-id=4418%3A169&page-id=0%3A1&scaling=contain&content-scaling=fixed&hide-ui=1&hotspot-hints=1&embed-host=share"
              openHref="https://www.figma.com/proto/RllWpP6UGbTiCvNHiEH70h/THE-FAILURE-MUSEUM?node-id=4418-169&starting-point-node-id=4418%3A169&page-id=0%3A1&scaling=contain&content-scaling=fixed"
              poster="/projects/fm/final-welcome.webp"
              alt="The Failure Museum prototype"
            />
          </Section>

          <Section id="outcome" ruled>
            <SectionHeader title="Outcome" />
            <Body>
              We placed 3rd at the UXL Designathon. One of the judges said he
              liked that we were redefining what failure means.
            </Body>

            <SubHead>What I learned</SubHead>
            <Body>
              Calling posts “exhibits” ended up shaping a lot, from the tone of
              the copy to the logo. Getting the name right made the rest of the
              decisions easier.
            </Body>

            <SubHead>Next steps</SubHead>
            <Body>
              I&apos;d test the add exhibit flow with real students, and try a
              private option to see if people write more honestly.
            </Body>
          </Section>

          <div className="h-16" />
        </div>
      </DesktopWindow>

      <div
        className={`${fmSans.variable} fixed z-20 hidden w-[190px] lg:block`}
        style={{ top: "calc(26px + 4vh)", right: "2%" }}
      >
        <DesktopWindow
          title={
            <span style={{ fontFamily: sans, fontWeight: 600 }}>Sections</span>
          }
          titleSize="sm"
        >
          <CaseStudyNav
            variant="list"
            font="var(--font-fm-sans)"
            items={[
              { id: "overview", label: "Overview" },
              { id: "problem", label: "Problem" },
              { id: "research", label: "Research" },
              { id: "define", label: "Define" },
              { id: "ideate", label: "Ideate" },
              { id: "design", label: "Design" },
              { id: "try", label: "Try it" },
              { id: "outcome", label: "Outcome" },
            ]}
          />
        </DesktopWindow>
      </div>
    </DesktopChrome>
  );
}

function Meta({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <dt className="text-[13px] font-semibold" style={{ color: "#A6783B" }}>
        {label}
      </dt>
      <dd className="mt-1 text-[14px] leading-[1.5]">{children}</dd>
    </div>
  );
}

function Source({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="mt-4 text-[12px]"
      style={{ fontFamily: sans, color: "rgba(35,28,23,0.6)" }}
    >
      {children}
    </p>
  );
}

function SubHead({ children }: { children: React.ReactNode }) {
  return (
    <h3
      className="mt-12 text-[20px] leading-[1.2]"
      style={{ fontFamily: serif, color: "var(--cs-ink, #231C17)" }}
    >
      {children}
    </h3>
  );
}

/* Sticky notes, same colours as the FigJam boards. */
function Note({
  children,
  color,
  tilt = 0,
  small = false,
}: {
  children: React.ReactNode;
  color: string;
  tilt?: number;
  small?: boolean;
}) {
  return (
    <p
      className={`${small ? "mt-3 px-3 py-2 text-[13px]" : "px-4 py-3 text-[14px]"} leading-[1.45] shadow-sm`}
      style={{
        background: color,
        transform: `rotate(${tilt}deg)`,
        fontFamily: sans,
        color: "#000000",
      }}
    >
      {children}
    </p>
  );
}

function Figure({
  src,
  alt,
  width,
  height,
  caption,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}) {
  return (
    <figure className="mt-10">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(max-width: 780px) 100vw, 780px"
        className="mx-auto h-auto rounded-[12px]"
        style={{
          border: "1px solid var(--cs-line)",
          aspectRatio: `${width} / ${height}`,
          width: `min(100%, calc(${fit} * ${width} / ${height}))`,
        }}
      />
      {caption && (
        <figcaption
          className="mt-3 text-[13px] leading-[1.5]"
          style={{ fontFamily: sans, color: "rgba(35,28,23,0.6)" }}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/* Museum placard, like the "Now on display" card on the welcome screen. */
function Placard({
  tag,
  title,
  muted = false,
  children,
}: {
  tag: string;
  title: string;
  muted?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className="rounded-[4px] p-6 shadow-sm"
      style={{
        background: "#FFFDF9",
        border: "1px solid var(--cs-line)",
        opacity: muted ? 0.75 : 1,
      }}
    >
      <p
        className="text-[11px] font-semibold uppercase tracking-[0.08em]"
        style={{
          fontFamily: sans,
          color: muted ? "rgba(35,28,23,0.5)" : "#A6783B",
        }}
      >
        {tag}
      </p>
      <p
        className="mt-2 text-[20px] leading-[1.15]"
        style={{ fontFamily: serif, color: ink }}
      >
        {title}
      </p>
      <p
        className="mt-3 text-[15px] leading-[1.6]"
        style={{
          fontFamily: sans,
          color: ink,
          textDecoration: muted ? "line-through" : "none",
          textDecorationColor: "rgba(35,28,23,0.35)",
        }}
      >
        {children}
      </p>
    </div>
  );
}
