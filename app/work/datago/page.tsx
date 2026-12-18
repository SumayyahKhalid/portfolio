import Image from "next/image";
import { Cormorant_Garamond, EB_Garamond } from "next/font/google";
import { ArrowLeft } from "lucide-react";
import DesktopChrome from "../../components/DesktopChrome";
import DesktopWindow from "../../components/DesktopWindow";
import CaseStudyNav from "../../components/CaseStudyNav";
import SoundLink from "../../components/SoundLink";
import {
  Section,
  SectionHeader,
  Body,
  ScreenToggle,
  PrototypeEmbed,
} from "../../components/CaseStudy";

/* Cormorant for headings, EB Garamond for reading. Only the DataGo title is italic.
   The boards and diagrams in Figma use the same two. */
const dgTitle = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  variable: "--font-dg-title",
});
const dgText = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dg-text",
});

const text = "var(--font-dg-text)";
const titleFont = "var(--font-dg-title)";
const navy = "#17324D";
const ink = "#252423";
const blue = "#0F5FB8";
const img = "/projects/datago";

/* Sizes for the shared case study parts. Garamond runs small, so most go up a bit. */
const type = [
  "[&_.cs-h2]:text-[38px]! [&_.cs-h2]:leading-[1.1]! [&_.cs-h2]:text-[#17324D]!",
  "[&_.cs-h3]:text-[26px]! [&_.cs-h3]:text-[#17324D]!",
  "[&_.cs-intro]:text-[19px]! [&_.cs-intro]:leading-[1.5]!",
  "[&_.cs-h3+p]:text-[18px]!",
  "[&_[role=tab]]:text-[15px]! [&_[aria-pressed]]:text-[15px]! [&_[data-proto]+div]:text-[15px]!",
].join(" ");
const fit = "calc(88vh - 180px)";

const sections = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "audit", label: "Fixing the data" },
  { id: "people", label: "Who it's for" },
  { id: "design", label: "Design" },
  { id: "impact", label: "Impact" },
  { id: "early", label: "Starting early" },
];

export default function DataGoPage() {
  return (
    <DesktopChrome>
      <DesktopWindow
        title={
          <SoundLink href="/work" className="flex items-center gap-3">
            <ArrowLeft size={22} strokeWidth={2.5} />
            <span style={{ fontFamily: "var(--font-inter)", fontWeight: 600 }}>Back</span>
          </SoundLink>
        }
        fullHeight
        className={`${dgText.variable} mx-4 my-6 md:ml-[190px] md:mr-[6%] md:my-[4vh] md:mb-[8vh] md:h-[calc(100vh-12vh-26px)] lg:mr-[calc(2%+214px)]`}
      >
        <div
          data-cs-compact
          className={`${dgText.variable} ${dgTitle.variable} ${type} mx-auto max-w-[780px] px-6 py-6 md:px-0`}
          style={
            {
              "--cs-radius": "16px",
              "--cs-body-size": "18px",
              "--cs-fill": "#E4EEF9",
              "--cs-line": "#D3CCA4",
              "--cs-accent": blue,
              "--cs-pill": "#E9E2BB",
              "--cs-heading": titleFont,
              "--cs-heading-weight": "700",
              "--cs-body": text,
              "--cs-label": text,
              "--cs-ink": ink,
              "--cs-ink-soft": "rgba(37,36,35,0.66)",
              color: ink,
            } as React.CSSProperties
          }
        >
          <div className="lg:hidden">
            <CaseStudyNav items={sections} />
          </div>

          {/* Overview */}
          <section id="overview" className="scroll-mt-20 pt-6">
            <div className="relative overflow-hidden rounded-[16px]">
              <Image
                src={`${img}/meadow.webp`}
                alt=""
                fill
                priority
                sizes="(max-width: 780px) 100vw, 780px"
                className="object-cover"
                style={{ objectPosition: "60% 100%", transform: "scaleX(-1)" }}
              />
              <div
                className="relative px-[5%] pb-[3%] pt-[2%]"
                style={
                  {
                    "--cs-ink-soft": "#FFFFFF",
                    textShadow: "0 1px 4px rgba(8,28,52,0.7)",
                  } as React.CSSProperties
                }
              >
                <PrototypeEmbed
                  desktop
                  width={1280}
                  height={720}
                  space="330px"
                  openHref="https://www.figma.com/proto/TmABtCXEqqYUTHXw1y3eEN/DataGo?node-id=4-332&starting-point-node-id=4%3A332&page-id=0%3A1&scaling=contain&content-scaling=fixed"
                  poster={`${img}/dash-organization.webp`}
                  alt="DataGo prototype, organization dashboard"
                />
              </div>

              {/* Title in a see-through white box, beside Totoro */}
              <div className="relative px-[5%] pb-[4%]">
                <div
                  className="w-full rounded-[16px] px-5 py-4 backdrop-blur-[6px] sm:w-[400px]"
                  style={{
                    background: "rgba(255,255,255,0.82)",
                    border: "1px solid rgba(255,255,255,0.95)",
                  }}
                >
                  <h1
                    className="text-[48px] font-semibold italic leading-none md:text-[60px]"
                    style={{ fontFamily: titleFont, color: navy }}
                  >
                    DataGo
                  </h1>
                  <p
                    className="mt-2 text-[18px] leading-[1.35]"
                    style={{ fontFamily: text, color: ink }}
                  >
                    Five years of program stats from a nonprofit, turned into
                    three dashboards people can read.
                  </p>
                </div>
              </div>
            </div>
            <Caption>
              Indus&apos;s real data is private, so I rebuilt everything on
              this page in Figma with sample numbers.
            </Caption>

            <dl
              className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4"
              style={{ fontFamily: text }}
            >
              <Meta label="My role">
                Design Intern (dashboard design and data cleanup)
              </Meta>
              <Meta label="Worked with">
                An external consultant and the technical director
              </Meta>
              <Meta label="When">Summer 2026</Meta>
              <Meta label="Tools">Power BI, Excel, Figma</Meta>
            </dl>

            <p
              className="mt-10 max-w-[66ch] text-[18px] leading-[1.65]"
              style={{ fontFamily: text }}
            >
              Indus Community Services is a nonprofit, and its Family Services
              department alone runs 52+ programs. All of them report their stats
              every month. DataGo was a brand new project to finally bring five
              years of those reports together. I worked on it from the messy
              Excel files all the way to the dashboard designs.
            </p>
          </section>

          {/* Problem */}
          <Section id="problem" ruled>
            <SectionHeader
              title="Everything was stuck in Excel"
              intro="There was a separate file for every month, going back five years, and they didn't all track the same things."
            />
            <Figure
              src="three-reports"
              alt="Three monthly report spreadsheets that use different names for clients"
              width={2016}
              height={1036}
            />

            <div className="mt-12 grid grid-cols-1 items-center gap-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] sm:gap-12">
              <div>
                <Body>
                  Leadership wanted to see how programs were growing. Funders
                  wanted to see where their money was going. Neither of them
                  could get that from a folder of spreadsheets.
                </Body>
              </div>
              <Board
                src="the-problem"
                alt="Sticky notes about the problem: 60 months of reports, 52+ programs, separate files, no single view"
                width={879}
                height={1207}
              />
            </div>

            <div className="mt-12">
              <Body>
                I also couldn&apos;t just stack the files on top of each other.
                Programs and KPIs had been added and dropped the whole time.
              </Body>
            </div>
            <Figure
              src="five-years"
              alt="Timeline of programs being added and ending between 2021 and 2026"
              width={2016}
              height={924}
            />
          </Section>

          {/* Audit */}
          <Section id="audit" ruled>
            <SectionHeader
              title="Then the numbers didn't match"
              intro="While I was building the master sheet, I noticed programs weren't counting the same way. Some counted every visit as a client. Others only counted new sign-ups."
            />
            <Figure
              src="one-person"
              alt="One client visits 3 times. Program A counts every visit and reports 3 clients served. Program B counts only new people and reports 1."
              width={2016}
              height={1140}
              caption="This is the one I remember best. Both programs used the same words, so nobody noticed until the totals didn't add up."
            />

            <div className="mt-14 grid grid-cols-1 items-center gap-8 sm:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] sm:gap-12">
              <Board
                src="steps-v2"
                alt="The steps I repeated for each department, from pulling the numbers to locking the definition"
                width={1170}
                height={1080}
              />
              <div>
                <SubHead>So I went and asked</SubHead>
                <Body>
                  We only met with our consultant once a week, so instead of
                  waiting, I went to the departments myself, like healthcare and
                  newcomer services, to ask what each KPI was measuring.
                </Body>
                <Body>
                  Most of the people I talked to weren&apos;t technical. Once I
                  changed how I asked my questions, they were a lot easier to
                  answer, and I could turn those answers into the right numbers.
                </Body>
              </div>
            </div>

            <SubHead>One sheet for all of it</SubHead>
            <Body>
              I corrected the KPIs, sorted out which programs had been added or
              removed, and put all 60 months in one place. The consultant and
              the technical director approved it, and all three dashboards run
              on it.
            </Body>
            <Figure
              src="one-sheet"
              alt="The master sheet, with one row per program, month and KPI"
              width={2016}
              height={980}
            />
          </Section>

          {/* Who it's for */}
          <Section id="people" ruled>
            <SectionHeader
              title="Four groups, one set of data"
              intro="A program worker and a funder don't open a dashboard for the same reason. I sorted out what each group needed to know, and that decided what went on each screen."
            />
            <Figure
              src="audiences-v2"
              alt="Questions from program staff, department leads, leadership and funders, matched to a dashboard"
              width={1794}
              height={1825}
              caption="Funders didn't need a fourth dashboard. The program and organization ones already answered their questions."
            />
          </Section>

          {/* Design */}
          <Section id="design" ruled>
            <SectionHeader
              title="Designing the dashboards"
              intro="All three have the same layout, so once you can read one you can read the others."
            />
            <ScreenToggle
              width={1920}
              height={1080}
              screens={[
                {
                  label: "Program",
                  title: "For program staff",
                  text: "One program at a time. Are we hitting our targets, and who's coming back?",
                  final: `${img}/dash-program.webp`,
                  wire: `${img}/wire-program.webp`,
                },
                {
                  label: "Department",
                  title: "For department leads",
                  text: "Every program in the department side by side, with the ones falling behind pulled out.",
                  final: `${img}/dash-department.webp`,
                  wire: `${img}/wire-department.webp`,
                },
                {
                  label: "Organization",
                  title: "For leadership and funders",
                  text: "The whole org on one screen, including how it's grown over five years.",
                  final: `${img}/dash-organization.webp`,
                  wire: `${img}/wire-organization.webp`,
                },
              ]}
            />

            <SubHead>A closer look</SubHead>
            <div className="mt-6">
              <Closeup
                src="crop-numbers"
                alt="Four big numbers at the top of the program dashboard"
                width={1600}
                height={196}
              >
                The big numbers come first, and each one is compared to last
                year. If you only have ten seconds, this row is enough.
              </Closeup>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2">
              <Closeup
                src="crop-attention"
                alt="Needs attention list showing two programs below target"
                width={1074}
                height={528}
              >
                A department lead shouldn&apos;t have to check 52 programs, so
                this only lists the ones below target.
              </Closeup>
              <Closeup
                src="crop-target"
                alt="Progress bars comparing actual numbers to targets"
                width={1074}
                height={528}
              >
                Staff and funders both ask about targets, so the actual number
                sits right beside the goal.
              </Closeup>
              <Closeup
                src="crop-growth"
                alt="Bar chart of clients served over five years"
                width={1074}
                height={528}
              >
                Five years of reports in five bars. This year is darker so
                it&apos;s easy to pick out.
              </Closeup>
              <Closeup
                src="crop-areas"
                alt="Clients served by service area"
                width={1312}
                height={645}
              >
                I used plain bars here because the names are long and people
                need to compare them.
              </Closeup>
            </div>
          </Section>

          {/* Impact */}
          <Section id="impact" ruled>
            <SectionHeader title="What changed" />
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
              <Count n="60 months">of reports in one approved sheet</Count>
              <Count n="52+ programs">you can look up and compare</Count>
              <Count n="3 dashboards">
                for a program, a department or the whole org
              </Count>
            </div>
            <Figure
              src="pipeline-v2"
              alt="How it all connects: monthly reports, KPI audit, master sheet, three dashboards"
              width={2004}
              height={918}
            />
            <div className="mt-10">
              <Body>
                At the end of the summer, the consultant and I presented our
                work to the CEO and the technical and strategy teams. They
                really liked the progress and told us to keep going.
              </Body>
              <Body>
                My internship ended before the dashboards were fully finished,
                so I can&apos;t tell you how they&apos;re being used yet. What I
                left behind is five years of numbers that were checked with the
                departments, which matters a lot when funders use them to decide
                how much to give.
              </Body>
            </div>
          </Section>

          {/* Early */}
          <Section id="early" ruled>
            <SectionHeader title="Being there at the start" />
            <Body>
              DataGo was really new when I joined, and that turned into my
              favourite part. There was no old version to copy. We were still
              figuring out what counted as a client, never mind what the screens
              should look like, so the things I found ended up shaping the
              project.
            </Body>
            <Body>
              It was slow, detailed work, and I was also helping other
              departments with IT issues, so I had to get good at deciding what
              came first. I didn&apos;t get to see the finished version, but
              knowing I helped it get to the next step was really encouraging.
            </Body>

            <SubHead>What I&apos;d do next</SubHead>
            <Body>
              I never got to test these with the people they&apos;re for.
              I&apos;d sit down with someone from a program and a funder, give
              them each a question, and watch where they look first.
            </Body>
          </Section>

          <div className="h-16" />
        </div>
      </DesktopWindow>

      <div
        className={`${dgText.variable} fixed z-20 hidden w-[190px] lg:block`}
        style={{ top: "calc(26px + 4vh)", right: "2%" }}
      >
        <DesktopWindow
          title={
            <span style={{ fontFamily: "var(--font-inter)", fontWeight: 600 }}>Sections</span>
          }
          titleSize="sm"
        >
          <CaseStudyNav variant="list" items={sections} />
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
      <dt
        className="text-[20px] font-bold leading-[1.2]"
        style={{ fontFamily: titleFont, color: blue }}
      >
        {label}
      </dt>
      <dd className="mt-1 text-[17px] leading-[1.4]">{children}</dd>
    </div>
  );
}

function SubHead({ children }: { children: React.ReactNode }) {
  return (
    <h3
      className="mt-12 text-[28px] font-bold leading-[1.2]"
      style={{ fontFamily: titleFont, color: navy }}
    >
      {children}
    </h3>
  );
}

function Caption({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="mt-3 max-w-[88ch] text-[16px] leading-[1.45]"
      style={{ fontFamily: text, color: "rgba(37,36,35,0.7)" }}
    >
      {children}
    </p>
  );
}

function Count({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <div>
      <p
        className="text-[38px] font-semibold leading-[1.1]"
        style={{ fontFamily: text, color: blue }}
      >
        {n}
      </p>
      <p className="mt-1 text-[17px] leading-[1.4]" style={{ fontFamily: text }}>
        {children}
      </p>
    </div>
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
    <figure className="mt-8">
      <Image
        src={`${img}/${src}.webp`}
        alt={alt}
        width={width}
        height={height}
        sizes="(max-width: 780px) 100vw, 780px"
        className="mx-auto h-auto rounded-[16px]"
        style={{
          border: "1px solid var(--cs-line)",
          aspectRatio: `${width} / ${height}`,
          width: `min(100%, calc(${fit} * ${width} / ${height}))`,
        }}
      />
      {caption && <Caption>{caption}</Caption>}
    </figure>
  );
}

/* Smaller board that sits beside text. */
function Board({
  src,
  alt,
  width,
  height,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  return (
    <Image
      src={`${img}/${src}.webp`}
      alt={alt}
      width={width}
      height={height}
      sizes="(max-width: 640px) 100vw, 400px"
      className="mx-auto h-auto w-full max-w-[400px] rounded-[16px]"
      style={{ border: "1px solid var(--cs-line)" }}
    />
  );
}

/* A piece of a dashboard with a note about why it's there. */
function Closeup({
  src,
  alt,
  width,
  height,
  children,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  children: React.ReactNode;
}) {
  return (
    <figure>
      <Image
        src={`${img}/${src}.webp`}
        alt={alt}
        width={width}
        height={height}
        sizes="(max-width: 640px) 100vw, 780px"
        className="h-auto w-full rounded-[16px]"
        style={{ border: "1px solid var(--cs-line)" }}
      />
      <figcaption
        className="mt-3 text-[17px] leading-[1.45]"
        style={{ fontFamily: text }}
      >
        {children}
      </figcaption>
    </figure>
  );
}
