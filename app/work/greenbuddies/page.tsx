import Image from "next/image";
import { Patrick_Hand, Inter } from "next/font/google";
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
  DecisionGrid,
  PrototypeEmbed,
} from "../../components/CaseStudy";

/* GreenBuddies' own type, same as the app's brand guide. */
const gbHand = Patrick_Hand({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-gb-hand",
});
const gbSans = Inter({
  subsets: ["latin"],
  variable: "--font-gb-sans",
});

const hand = "var(--font-gb-hand)";
const sans = "var(--font-gb-sans)";
const ink = "#22301A";
const leaf = "#3F6B22";
const cream = "#FEFAE0";
/* The three steps of the app, coloured the same way everywhere on this page. */
const find = "#A07A12";
const snap = "#4F7A28";
const learn = "#C2496A";

const sections = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "research", label: "Research" },
  { id: "define", label: "Define" },
  { id: "ideate", label: "Ideate" },
  { id: "design", label: "Design" },
  { id: "try", label: "Try it" },
  { id: "outcome", label: "Outcome" },
];

export default function GreenBuddiesPage() {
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
        className={`${gbHand.variable} ${gbSans.variable} mx-4 my-6 md:ml-[190px] md:mr-[6%] md:my-[4vh] md:mb-[8vh] md:h-[calc(100vh-12vh-26px)] lg:mr-[calc(2%+214px)]`}
      >
        <div
          data-cs-compact
          className={`${gbHand.variable} ${gbSans.variable} mx-auto max-w-[780px] px-6 py-6 md:px-0`}
          style={
            {
              "--cs-fill": cream,
              "--cs-line": "#D5DFB8",
              "--cs-accent": snap,
              "--cs-pill": "#E6EFCF",
              "--cs-heading": "var(--font-gb-hand)",
              "--cs-heading-weight": "400",
              "--cs-body": "var(--font-gb-sans)",
              "--cs-label": "var(--font-gb-sans)",
              "--cs-ink": ink,
              "--cs-ink-soft": "rgba(34,48,26,0.64)",
              color: ink,
            } as React.CSSProperties
          }
        >
          <div className="lg:hidden">
            <CaseStudyNav items={sections} font="var(--font-gb-sans)" />
          </div>

          {/* Overview */}
          <section id="overview" className="scroll-mt-20 pt-6">
            <div
              className="relative overflow-hidden rounded-[16px]"
              style={{
                border: "1px solid var(--cs-line)",
                aspectRatio: "1920 / 786",
              }}
            >
              <Image
                src="/projects/gb/cover.webp"
                alt="GreenBuddies screens"
                fill
                priority
                sizes="(max-width: 780px) 100vw, 780px"
                className="object-cover"
              />
            </div>

            <h1
              className="mt-8 text-[44px] leading-[0.95] md:text-[56px]"
              style={{ fontFamily: hand, color: leaf }}
            >
              GreenBuddies
            </h1>
            <p
              className="mt-2 text-[22px] leading-[1.25] md:text-[26px]"
              style={{ fontFamily: hand, color: ink }}
            >
              A scavenger hunt that gets kids learning outside.
            </p>

            <dl
              className="mt-8 grid grid-cols-2 gap-x-10 gap-y-6 text-left sm:grid-cols-4"
              style={{ fontFamily: sans, color: ink }}
            >
              <Meta label="My role">Prototype screens, research, pitch</Meta>
              <Meta label="Team">Afeefa Malik, Razan Mohamed, Mona Eletr</Meta>
              <Meta label="Timeline">One day, July 2025</Meta>
              <Meta label="Event">Flow UW/UX Designathon</Meta>
            </dl>

            {/* The problem, as a note off our whiteboard */}
            <div className="mt-10">
              <div
                className="px-6 pb-6 pt-5 shadow-sm"
                style={{ background: "#FFD6DC", transform: "rotate(-0.4deg)" }}
              >
                <p
                  className="text-[26px] leading-none"
                  style={{ fontFamily: hand, color: ink }}
                >
                  The problem
                </p>
                <p
                  className="mt-3 text-[15px] leading-[1.6]"
                  style={{ fontFamily: sans, color: ink }}
                >
                  Most kids in Canada barely play outside, and school asks them
                  to learn sitting still, mostly by reading. A lot of kids get
                  left out of that.
                </p>
              </div>
            </div>
          </section>

          <Section id="problem" ruled>
            <SectionHeader
              title="Who gets left out"
              intro="The brief asked us to remove barriers to learning for kids. We started with who a normal lesson doesn't work for."
            />

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Kid name="Zara" age="9" initial="Z" color="#FFD6DC">
                Zones out in long lessons. She learns by doing.
              </Kid>
              <Kid name="Linh" age="10" initial="L" color="#FFE993">
                Just moved from Vietnam. Reading-heavy work loses her.
              </Kid>
              <Kid name="Ayaan" age="8" initial="A" color="#DDEDB5">
                Autistic. A loud, crowded classroom is too much.
              </Kid>
            </div>
            <Body>
              Three different kids, and the same lesson leaves all of them out:
              a desk, a textbook and a noisy room.
            </Body>
          </Section>

          <Section id="research" ruled>
            <SectionHeader
              title="Research"
              intro="We looked for the barrier with the most evidence behind it. Outdoor play stood out."
            />

            <StatRow
              stats={[
                {
                  value: "37%",
                  label: "of Canadian kids play outside every day",
                },
                {
                  value: "33%",
                  label: "get the 60 to 120 minutes of activity they need",
                },
                {
                  value: "15 min",
                  label: "of outdoor play a day for kids in grades 6 to 10",
                },
              ]}
            />
            <Source>Source: Physical and Health Education Canada</Source>

            <Insight tight>
              All three of our kids would do better outside, moving around, with
              pictures instead of paragraphs.
            </Insight>
          </Section>

          <Section id="define" ruled>
            <SectionHeader
              title="Defining the problem"
              intro="We went with outdoor play and wrote our How Might We."
            />

            <div
              className="mt-8 rounded-[20px] p-6 md:p-7"
              style={{ background: cream, border: "1px solid var(--cs-line)" }}
            >
              <Pill bg="#FFE993">How might we</Pill>
              <p
                className="mt-3 text-[22px] leading-[1.3] md:text-[24px]"
                style={{ fontFamily: hand, color: ink }}
              >
                help kids connect with nature and each other through play, while
                keeping it safe and easy for every kid to use?
              </p>
            </div>

            <SubHead>Mentor feedback</SubHead>
            <Body>
              Halfway through the day, our mentor asked what happens to a
              kid&apos;s location. An outdoor app for 8 year olds that tracks
              where they are is a real risk, so we cut it.
            </Body>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Choice tag="Cut" tagBg="#FFD6DC" title="GPS tracking" muted>
                Quest zones, and a map of where the class is.
              </Choice>
              <Choice tag="Kept" tagBg="#DDEDB5" title="Image recognition">
                The photo proves the find. No location needed.
              </Choice>
            </div>
          </Section>

          <Section id="ideate" ruled>
            <SectionHeader
              title="Ideation"
              intro="Every idea on our board was another screen to stare at. Then someone wrote down that kids don't go outside."
            />

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[
                ["a quiz app", -1.2],
                ["a learning platform", 0.8],
                ["a game-based lesson tool", -0.5],
                ["something for overstimulation", 1],
                ["something for classroom anxiety", -0.8],
                ["a Minecraft world that prompts building", 0.6],
              ].map(([idea, tilt]) => (
                <Note key={idea} color="#EFEFE6" tilt={tilt as number} muted>
                  {idea}
                </Note>
              ))}
            </div>
            <div className="mt-4 flex justify-center">
              <Note color="#FFE993" tilt={-1.5} big>
                kids don&apos;t go outside
              </Note>
            </div>

            {/* What we made, once we had the idea */}
            <div className="mt-10 sm:ml-auto sm:max-w-[60%]">
              <div
                className="px-6 pb-6 pt-5 shadow-sm"
                style={{ background: "#DDEDB5", transform: "rotate(0.8deg)" }}
              >
                <p
                  className="text-[26px] leading-none"
                  style={{ fontFamily: hand, color: ink }}
                >
                  What we made
                </p>
                <p
                  className="mt-3 text-[15px] leading-[1.6]"
                  style={{ fontFamily: sans, color: ink }}
                >
                  A scavenger hunt where kids{" "}
                  <span style={{ color: find, fontWeight: 700 }}>find</span>{" "}
                  something in nature,{" "}
                  <span style={{ color: snap, fontWeight: 700 }}>snap</span> a
                  photo of it, and{" "}
                  <span style={{ color: learn, fontWeight: 700 }}>learn</span>{" "}
                  what it is right there.
                </p>
              </div>
            </div>

            <SubHead>What we looked at</SubHead>
            <div className="mt-4 flex flex-col gap-4 sm:flex-row">
              {(
                [
                  [
                    "inspo-plant-nanny",
                    620,
                    1100,
                    "plants as cute characters you collect",
                    "#FFD6DC",
                  ],
                  [
                    "inspo-camp",
                    952,
                    1100,
                    "outdoor colours that still feel calm",
                    "#DDEDB5",
                  ],
                  [
                    "inspo-claw",
                    826,
                    1100,
                    "a little reveal every time you find something",
                    "#C7E6E9",
                  ],
                ] as const
              ).map(([src, w, h, note, color]) => (
                <div key={src} style={{ flex: `${w / h} 1 0` }}>
                  <Image
                    src={`/projects/gb/${src}.webp`}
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

            <SubHead>Brand</SubHead>
            <figure className="mt-4">
              <Image
                src="/projects/gb/brand.webp"
                alt="GreenBuddies brand guide"
                width={1590}
                height={1250}
                sizes="(max-width: 780px) 100vw, 780px"
                className="mx-auto h-auto rounded-[12px]"
                style={{
                  border: "1px solid var(--cs-line)",
                  width: "min(100%, calc((88vh - 200px) * 1590 / 1250))",
                }}
              />
              <figcaption
                className="mt-3 text-[13px] leading-[1.5]"
                style={{ fontFamily: sans, color: "rgba(34,48,26,0.6)" }}
              >
                Patrick Hand so it feels hand drawn. Greens, sky blue and
                sunflower yellow from a day outside.
              </figcaption>
            </figure>
          </Section>

          <Section id="design" ruled>
            <SectionHeader
              title="The app"
              intro="Everything in GreenBuddies comes back to one loop."
            />

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {(
                [
                  ["Find", "Today's checklist", find],
                  ["Snap", "Take a photo", snap],
                  ["Learn", "Open the learning card", learn],
                ] as const
              ).map(([name, line, color]) => (
                <div
                  key={name}
                  className="rounded-[16px] p-5"
                  style={{ background: color, color: cream }}
                >
                  <p
                    className="text-[28px] leading-none"
                    style={{ fontFamily: hand }}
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

            <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-4">
              {(
                [
                  [
                    "screen-home",
                    "Today's quest",
                    "The teacher picks a topic. Home shows how far you've got.",
                  ],
                  [
                    "screen-checklist",
                    "Find",
                    "Short prompts. Tap the speaker to hear them.",
                  ],
                  [
                    "screen-camera",
                    "Snap",
                    "The app checks it's the right thing.",
                  ],
                  [
                    "screen-learning-card",
                    "Learn",
                    "What it is, a fun fact, and leave it be.",
                  ],
                  [
                    "screen-plantdex",
                    "PlantDex",
                    "Every find gets saved. 4 of 50 found.",
                  ],
                  [
                    "screen-feed",
                    "Class feed",
                    "Only your classroom can see it.",
                  ],
                  [
                    "screen-kit",
                    "Explorer Kit",
                    "A ruler, a journal and a safety card.",
                  ],
                  [
                    "screen-voice",
                    "Voice memos",
                    "Say what you noticed instead of typing.",
                  ],
                ] as const
              ).map(([src, title, line]) => (
                <figure key={src}>
                  <div
                    className="mx-auto rounded-[26px] p-[6px]"
                    style={{
                      background: "#1F2A16",
                      maxWidth: "calc((88vh - 230px) * 390 / 844)",
                    }}
                  >
                    <div className="relative aspect-[390/844] overflow-hidden rounded-[20px]">
                      <Image
                        src={`/projects/gb/${src}.webp`}
                        alt={title}
                        fill
                        sizes="200px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <figcaption className="mt-3 text-center">
                    <span
                      className="block text-[20px] leading-none"
                      style={{ fontFamily: hand, color: ink }}
                    >
                      {title}
                    </span>
                    <span
                      className="mt-1 block text-[13px] leading-[1.45]"
                      style={{ fontFamily: sans, color: "rgba(34,48,26,0.65)" }}
                    >
                      {line}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>

            <SubHead>Key decisions</SubHead>
            <DecisionGrid
              items={[
                {
                  title: "No location data",
                  text: "We gave up quest zones and a class map. Keeping kids safe mattered more.",
                },
                {
                  title: "The photo does the checking",
                  text: "Recognition confirms the find and filters what reaches the feed. A teacher looks over it after.",
                },
                {
                  title: "Icons and voice first",
                  text: "Linh and Ayaan shouldn't have to read to get around. The tab bar is icons, and prompts can be read aloud.",
                },
                {
                  title: "One class only",
                  text: "Sharing stays inside the classroom. The catch is it only works if a teacher sets it up.",
                },
              ]}
            />
          </Section>

          <Section id="try" ruled>
            <SectionHeader
              title="Try it yourself"
              intro="This is our Figma prototype. Tap around and see what you find."
            />
            {/* The live prototype in a plain frame, like the Failure Museum one */}
            <div className="mt-6">
              <PrototypeEmbed
                space="200px"
                openHref="https://www.figma.com/proto/rqPCFXp9qIlILAgHZOyypw/GREENBUDDIES?node-id=2010-53&starting-point-node-id=2010%3A53&page-id=0%3A1&scaling=contain&content-scaling=fixed"
                poster="/projects/gb/proto-frame.webp"
                alt="GreenBuddies prototype"
              />
            </div>
          </Section>

          <Section id="outcome" ruled>
            <SectionHeader title="Outcome" />
            <Body>
              We pitched GreenBuddies at the end of the day. I presented the
              onboarding and the Explorer Kit.
            </Body>

            <SubHead>What I learned</SubHead>
            <Body>
              Designing for kids made us think about safety from the start. Our
              mentor&apos;s question about location led us to image recognition,
              and that became the most fun part of the app.
            </Body>

            <SubHead>If we&apos;d had more time</SubHead>
            <Body>
              I&apos;d design the teacher side: setting the day&apos;s quest,
              splitting the class into groups, and looking over the photos kids
              send in.
            </Body>
          </Section>

          <div className="h-16" />
        </div>
      </DesktopWindow>

      <div
        className={`${gbSans.variable} fixed z-20 hidden w-[190px] lg:block`}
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
            font="var(--font-gb-sans)"
            items={sections}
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
      <dt className="text-[13px] font-semibold" style={{ color: leaf }}>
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
      style={{ fontFamily: sans, color: "rgba(34,48,26,0.6)" }}
    >
      {children}
    </p>
  );
}

function SubHead({ children }: { children: React.ReactNode }) {
  return (
    <h3
      className="mt-12 text-[24px] leading-[1.2]"
      style={{ fontFamily: hand, color: "var(--cs-ink, #22301A)" }}
    >
      {children}
    </h3>
  );
}

/* Small rounded tag, like the "New find" and "+20 XP" pills in the app. */
function Pill({ bg, children }: { bg: string; children: React.ReactNode }) {
  return (
    <span
      className="inline-block rounded-full px-3 py-1 text-[12px] font-semibold"
      style={{ background: bg, fontFamily: sans, color: ink }}
    >
      {children}
    </span>
  );
}

/* One of our three kids, styled like a card in the class feed. */
function Kid({
  name,
  age,
  initial,
  color,
  children,
}: {
  name: string;
  age: string;
  initial: string;
  color: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="rounded-[20px] p-5"
      style={{ background: "#FFFFFF", border: "1px solid var(--cs-line)" }}
    >
      <div className="flex items-center gap-3">
        <span
          className="flex h-11 w-11 items-center justify-center rounded-full text-[22px]"
          style={{ background: color, fontFamily: hand, color: ink }}
        >
          {initial}
        </span>
        <p className="text-[24px] leading-none" style={{ fontFamily: hand }}>
          {name}
          <span
            className="ml-2 text-[13px]"
            style={{ fontFamily: sans, color: "rgba(34,48,26,0.55)" }}
          >
            {age}
          </span>
        </p>
      </div>
      <p
        className="mt-4 text-[15px] leading-[1.55]"
        style={{ fontFamily: sans, color: ink }}
      >
        {children}
      </p>
    </div>
  );
}

/* What we cut and what we kept, styled like the app's learning card. */
function Choice({
  tag,
  tagBg,
  title,
  muted = false,
  children,
}: {
  tag: string;
  tagBg: string;
  title: string;
  muted?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className="rounded-[20px] p-6"
      style={{
        background: cream,
        border: "1px solid var(--cs-line)",
        opacity: muted ? 0.7 : 1,
      }}
    >
      <Pill bg={tagBg}>{tag}</Pill>
      <p
        className="mt-3 text-[26px] leading-[1.1]"
        style={{
          fontFamily: hand,
          color: ink,
          textDecoration: muted ? "line-through" : "none",
          textDecorationColor: "rgba(34,48,26,0.4)",
        }}
      >
        {title}
      </p>
      <p
        className="mt-2 text-[15px] leading-[1.6]"
        style={{ fontFamily: sans, color: ink }}
      >
        {children}
      </p>
    </div>
  );
}

/* Sticky notes, like the ones on our whiteboard. */
function Note({
  children,
  color,
  tilt = 0,
  small = false,
  big = false,
  muted = false,
}: {
  children: React.ReactNode;
  color: string;
  tilt?: number;
  small?: boolean;
  big?: boolean;
  muted?: boolean;
}) {
  return (
    <p
      className={`${small ? "mt-3 px-3 py-2 text-[13px]" : big ? "px-8 py-5 text-[26px]" : "px-4 py-3 text-[18px]"} leading-[1.3] shadow-sm`}
      style={{
        background: color,
        transform: `rotate(${tilt}deg)`,
        fontFamily: small ? sans : hand,
        color: muted ? "rgba(34,48,26,0.55)" : "#000000",
      }}
    >
      {children}
    </p>
  );
}