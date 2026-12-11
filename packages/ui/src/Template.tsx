"use client";
import { routeHref } from "./shared";
import { useState } from "react";
import {
  Shell,
  Header,
  Footer,
  Story,
  Reveal,
  Icon,
  Dialog,
  PageTitle,
  Tag,
  ContactForm,
  useRoute,
  useSaved,
} from "./shared";
import "./styles.css";
const links = [
  { title: "Product", route: "product" },
  { title: "Pricing", route: "pricing" },
  { title: "Integrations", route: "integrations" },
  { title: "Changelog", route: "changelog" },
];
const features = [
  {
    name: "Plan",
    title: "A clear path from here to shipped.",
    copy: "Bring your roadmap, priorities, and the next small step into one shared view.",
    icon: "grid",
  },
  {
    name: "Focus",
    title: "Less noise. More forward.",
    copy: "A calm space for the work in front of you. See what matters and let the rest wait.",
    icon: "sun",
  },
  {
    name: "Connect",
    title: "Good work happens together.",
    copy: "Keep decisions close to the work. Share context, unblock your team, and keep moving.",
    icon: "users",
  },
];
const faqs = [
  [
    "Is this a real project management service?",
    "Orbit is an illustrative frontend template by Uivaro. The interactive demo stores changes in your browser. Connect your own authentication and backend to launch a real product.",
  ],
  [
    "Can I customise the interface?",
    "Yes. Every layout, colour, component, and interaction is included as editable source. The public template code is MIT licensed.",
  ],
  [
    "What happens when I create a workspace?",
    "A demo workspace is saved locally in this browser. No account, subscription, or remote workspace is created.",
  ],
  [
    "Does the interface support reduced motion?",
    "Yes. Spatial motion and long sticky scenes are disabled when your system requests reduced motion.",
  ],
];
export function Board({ mode = 0 }: { mode?: number }) {
  const [done, setDone] = useState<string[]>([]);
  const tasks = [
    ["Design", "Refine the onboarding flow", "Mia", "purple"],
    ["Engineering", "Build the workspace settings", "Leo", "blue"],
    ["Research", "Talk to our first customers", "Alex", "green"],
    ["Product", "Prepare the launch checklist", "Sam", "orange"],
  ];
  return (
    <div className="la-board">
      <aside>
        <strong>
          <span>◒</span> orbit
        </strong>
        <p>Your workspace</p>
        <span>
          <Icon name="grid" size={15} />
          Overview
        </span>
        <span>
          <Icon name="chart" size={15} />
          Roadmap
        </span>
        <span>
          <Icon name="users" size={15} />
          Team
        </span>
        <div className="la-board-project">
          <small>Projects</small>
          <span className="selected">● Website launch</span>
          <span>● Mobile experience</span>
          <span>● Customer insights</span>
        </div>
      </aside>
      <div className="la-board-main">
        <div className="la-board-top">
          <span>Projects / Website launch</span>
          <span>AM &nbsp; LS &nbsp; +2</span>
        </div>
        <div className="la-board-title">
          <div>
            <p>Make something people love.</p>
            <h3>
              {
                [
                  "Website launch",
                  "Your focus for today",
                  "Team conversations",
                ][mode]
              }
            </h3>
          </div>
          <Tag>In progress</Tag>
        </div>
        <div className="la-board-tabs">
          <span>Overview</span>
          <span>Board</span>
          <span>Timeline</span>
          <span>Files</span>
        </div>
        <div className="la-board-stats">
          <div>
            <small>Project health</small>
            <strong>
              On track <Icon name="check" size={15} />
            </strong>
          </div>
          <div>
            <small>Tasks completed</small>
            <strong>
              {12 + done.length} <em>/ 24</em>
            </strong>
          </div>
          <div>
            <small>Time to launch</small>
            <strong>14 days</strong>
          </div>
        </div>
        <h4>
          {mode === 1
            ? "Your priorities"
            : mode === 2
              ? "Work worth talking about"
              : "This week’s priorities"}
        </h4>
        <div className="la-tasks">
          {tasks.map(([tag, name, person, color]) => (
            <button
              className={`la-task ${done.includes(name) ? "done" : ""}`}
              key={name}
              onClick={() =>
                setDone((old) =>
                  old.includes(name)
                    ? old.filter((x) => x !== name)
                    : [...old, name],
                )
              }
              aria-pressed={done.includes(name)}
            >
              <span className="la-checkbox">
                {done.includes(name) && <Icon name="check" size={12} />}
              </span>
              <span>
                {name}
                <small>{tag}</small>
              </span>
              <span className={`la-person ${color}`}>{person[0]}</span>
              <span className="la-due">Tomorrow</span>
            </button>
          ))}
        </div>
        <div className="la-board-bottom">
          <span>Everything has a place.</span>
          <span>And a little room to grow.</span>
        </div>
      </div>
    </div>
  );
}
export default function Launch() {
  const route = useRoute();
  const [feature, setFeature] = useState(0);
  const [yearly, setYearly] = useState(true);
  const [signup, setSignup] = useState(false);
  const [integration, setIntegration] = useState("");
  const [workspace, setWorkspace] = useSaved<string>(
    "uivaro-launch-workspace",
    "",
  );
  const [search, setSearch] = useState("");
  const pricing = (
    <div className="la-price-grid">
      {[
        ["Personal", "0", "A little space for your own ideas."],
        ["Team", yearly ? "12" : "15", "Find your rhythm, together."],
        ["Scale", yearly ? "24" : "30", "Room for bigger possibilities."],
      ].map(([name, price, copy], i) => (
        <article className={`la-price ${i === 1 ? "featured" : ""}`} key={name}>
          {i === 1 && <span className="la-popular">A good place to grow</span>}
          <h3>{name}</h3>
          <p>{copy}</p>
          <strong>
            ${price}
            <span>/ person / month</span>
          </strong>
          <small>
            {name === "Personal"
              ? "Free demo plan"
              : yearly
                ? "Billed yearly in this pricing example"
                : "Billed monthly in this pricing example"}
          </small>
          <button className="uv-btn" onClick={() => setSignup(true)}>
            Try {name.toLowerCase()}
          </button>
          <ul>
            {[
              "Unlimited ideas and projects",
              i === 0 ? "Your personal workspace" : "Shared team workspace",
              "Views that work for you",
              i === 2 ? "Advanced permissions" : "Comments and context",
              "Thoughtful, quiet notifications",
            ].map((x) => (
              <li key={x}>
                <Icon name="check" size={16} />
                {x}
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
  return (
    <Shell theme="launch">
      <Header
        brand="◒ orbit"
        links={links}
        action={workspace ? "Open demo" : "Get started"}
        onAction={() =>
          workspace ? (location.hash = "/workspace") : setSignup(true)
        }
      />
      <main id="main">
        {route === "home" && (
          <>
            <section className="la-hero">
              <a className="la-release" href={routeHref("changelog")}>
                <span>New</span>A little more clarity. Meet Orbit 2.
              </a>
              <h1>
                Big ideas.
                <br />A little more orbit.
              </h1>
              <p>
                The calm, connected workspace for teams
                <br />
                turning their next big idea into something real.
              </p>
              <div className="la-hero-actions">
                <button className="uv-btn" onClick={() => setSignup(true)}>
                  Find your workspace
                </button>
                <a href={routeHref("product")} className="uv-btn uv-outline">
                  Explore the product
                </a>
              </div>
              <small>No credit card. Just a little curiosity.</small>
              <div className="la-hero-orbits" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
            </section>
            <Story className="la-product-scene">
              <div className="la-scene-glow" />
              <Board />
            </Story>
            <section className="la-intro">
              <p>A place for the whole picture.</p>
              <h2>
                Less scattered.
                <br />
                More connected.
              </h2>
              <div>
                <p>
                  Your plans shouldn’t live in one place, your work in another,
                  and your conversations somewhere else. Bring it all into
                  orbit.
                </p>
                <a href={routeHref("product")}>See how it fits together</a>
              </div>
            </section>
            <section className="la-features">
              <div className="la-feature-copy">
                <div className="uv-pill-row">
                  {features.map((f, i) => (
                    <button
                      key={f.name}
                      className={`uv-pill ${feature === i ? "active" : ""}`}
                      onClick={() => setFeature(i)}
                    >
                      {f.name}
                    </button>
                  ))}
                </div>
                <h2>{features[feature].title}</h2>
                <p>{features[feature].copy}</p>
                <a className="uv-btn uv-outline" href={routeHref("product")}>
                  Get the whole picture
                </a>
              </div>
              <div className="la-mini-board">
                <Board mode={feature} />
              </div>
            </section>
            <section className="la-pricing-section">
              <div className="la-centered">
                <h2>
                  A little room.
                  <br />A lot of possibility.
                </h2>
                <p>Simple example plans for every stage.</p>
                <button
                  className="la-billing-toggle"
                  aria-pressed={yearly}
                  onClick={() => setYearly(!yearly)}
                >
                  <span className={!yearly ? "selected" : ""}>Monthly</span>
                  <span className={yearly ? "selected" : ""}>
                    Yearly · save 20%
                  </span>
                </button>
              </div>
              {pricing}
            </section>
          </>
        )}
        {route === "product" && (
          <>
            <PageTitle
              title="Everything in its right place."
              text="A connected home for plans, projects, and the people making them happen."
            />
            {features.map((f, i) => (
              <section className="la-product-row" key={f.name}>
                <div>
                  <Tag>{f.name}</Tag>
                  <h2>{f.title}</h2>
                  <p>{f.copy}</p>
                  <button className="uv-btn" onClick={() => setSignup(true)}>
                    Try the demo
                  </button>
                </div>
                <Board mode={i} />
              </section>
            ))}
          </>
        )}
        {route === "pricing" && (
          <section className="la-pricing-section">
            <PageTitle
              title="Start small. Think big."
              text="Illustrative pricing for a product that grows with you. No payments are processed."
            />
            <div className="la-centered">
              <button
                className="la-billing-toggle"
                aria-pressed={yearly}
                onClick={() => setYearly(!yearly)}
              >
                <span className={!yearly ? "selected" : ""}>Monthly</span>
                <span className={yearly ? "selected" : ""}>
                  Yearly · save 20%
                </span>
              </button>
            </div>
            {pricing}
          </section>
        )}
        {route === "integrations" && (
          <>
            <PageTitle
              title="Good company for your tools."
              text="Example integration cards, ready to connect to your own services."
            />
            <section className="la-integrations">
              <label className="la-search">
                <Icon name="search" />
                <input
                  aria-label="Search integrations"
                  placeholder="Find your tool…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </label>
              <div className="uv-grid">
                {[
                  "GitHub",
                  "Figma",
                  "Slack",
                  "Notion",
                  "Google Drive",
                  "Linear",
                ]
                  .filter((x) => x.toLowerCase().includes(search.toLowerCase()))
                  .map((name, i) => (
                    <button
                      key={name}
                      className="la-integration"
                      onClick={() => setIntegration(name)}
                    >
                      <span className={`la-integration-icon icon-${i}`}>
                        <Icon
                          name={
                            [
                              "grid",
                              "spark",
                              "users",
                              "card",
                              "globe",
                              "chart",
                            ][i]
                          }
                          size={30}
                        />
                      </span>
                      <h2>{name}</h2>
                      <p>Keep your {name} work connected.</p>
                      <small>View integration</small>
                    </button>
                  ))}
              </div>
              {![
                "GitHub",
                "Figma",
                "Slack",
                "Notion",
                "Google Drive",
                "Linear",
              ].some((x) => x.toLowerCase().includes(search.toLowerCase())) && (
                <div className="uv-empty">
                  No integrations match your search.
                </div>
              )}
            </section>
          </>
        )}
        {route === "changelog" && (
          <>
            <PageTitle
              title="A little better, every day."
              text="An illustrative release journal for your product."
            />
            <section className="la-changelog">
              {[
                [
                  "December 2026",
                  "A clearer view of your work",
                  "A refreshed project overview, quieter notifications, and more room for the context that matters.",
                ],
                [
                  "November 2026",
                  "Make space for your team",
                  "Shared views bring your team’s priorities together. Keep the details close and the big picture in sight.",
                ],
                [
                  "October 2026",
                  "Hello, Orbit",
                  "A small beginning: a connected workspace for plans, projects, and people.",
                ],
              ].map(([date, title, copy]) => (
                <article key={date}>
                  <Tag>{date}</Tag>
                  <h2>{title}</h2>
                  <p>{copy}</p>
                </article>
              ))}
            </section>
          </>
        )}
        {route === "workspace" && (
          <section className="la-demo-workspace">
            <PageTitle
              title={
                workspace
                  ? `${workspace}, in orbit.`
                  : "Your next idea starts here."
              }
              text="Interactive frontend demo. Task changes are temporary; your workspace name is saved in this browser."
            />
            <Board />
            <button
              className="uv-btn uv-outline"
              onClick={() => setSignup(true)}
            >
              Rename demo workspace
            </button>
          </section>
        )}
        {route === "contact" && (
          <section className="la-contact">
            <PageTitle title="Let’s find a little clarity." />
            <ContactForm />
          </section>
        )}
        {![
          "home",
          "product",
          "pricing",
          "integrations",
          "changelog",
          "workspace",
          "contact",
        ].includes(route) && (
          <PageTitle
            title="Outside our orbit."
            text="This page doesn’t exist. Explore the product from the navigation."
          />
        )}
        {["home", "pricing"].includes(route) && (
          <section className="la-faq">
            <h2>A few good questions.</h2>
            <div>
              {faqs.map(([q, a]) => (
                <details key={q}>
                  <summary>
                    {q}
                    <Icon name="plus" size={18} />
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </section>
        )}
        {route !== "workspace" && (
          <section className="la-cta">
            <span>◒</span>
            <h2>
              Your next chapter
              <br />
              has a home.
            </h2>
            <button className="uv-btn" onClick={() => setSignup(true)}>
              Bring it into orbit
            </button>
            <p>A frontend concept by Uivaro.</p>
          </section>
        )}
      </main>
      <Footer
        brand="◒ orbit"
        links={[...links, { title: "Contact", route: "contact" }]}
      />
      {signup && (
        <Dialog title="Make a little space." onClose={() => setSignup(false)}>
          <form
            className="uv-form"
            onSubmit={(e) => {
              e.preventDefault();
              setWorkspace(
                String(new FormData(e.currentTarget).get("workspace")).trim(),
              );
              setSignup(false);
              location.hash = "/workspace";
            }}
          >
            <label>
              Workspace name
              <input
                required
                minLength={2}
                maxLength={50}
                name="workspace"
                defaultValue={workspace}
                placeholder="Your next big idea"
              />
            </label>
            <button className="uv-btn">Open demo workspace</button>
            <small>
              This creates a browser-local demo, not an account or subscription.
            </small>
          </form>
        </Dialog>
      )}
      {integration && (
        <Dialog
          title={`${integration} + Orbit`}
          onClose={() => setIntegration("")}
        >
          <p>
            This is an integration preview. Connect your own {integration} OAuth
            flow and backend before enabling it for customers.
          </p>
          <button
            className="uv-btn"
            style={{ marginTop: 24 }}
            onClick={() => setIntegration("")}
          >
            Got it
          </button>
        </Dialog>
      )}
    </Shell>
  );
}
