// Generates the static Stryon Labs site (a fictional agency used as the demo audit target).
// Usage: node build.js .
//
// The site is deliberately decent but not perfect, so Growth Audit AI has something real to find:
// no customer proof or testimonials, no social profiles, and only a small blog.
const fs = require("fs");
const path = require("path");
const out = process.argv[2] || ".";

const MAIL = "mailto:hello@stryonlabs.example"; // .example can never receive mail
const LOGO = `<svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#0f1220"/><path d="M22 9.5H12.5a3.25 3.25 0 0 0 0 6.5h7a3.25 3.25 0 0 1 0 6.5H10" fill="none" stroke="#b9c2fb" stroke-width="3" stroke-linecap="round"/><circle cx="22" cy="9.5" r="2" fill="#3a55f0"/></svg>`;
const LOGO_DARK = LOGO.replace('fill="#0f1220"', 'fill="#23283f"');

const NAV = [
  ["/services/", "Services"],
  ["/pricing/", "Packages"],
  ["/about/", "About"],
  ["/blog/", "Blog"],
];

const svg = (d, size = 22) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICONS = {
  agent: '<rect x="5" y="7" width="14" height="11" rx="3"/><path d="M12 7V4M9 12h.01M15 12h.01M9.5 15.5h5"/>',
  flow: '<rect x="3" y="4" width="6" height="5" rx="1.5"/><rect x="15" y="15" width="6" height="5" rx="1.5"/><path d="M6 9v4a2 2 0 0 0 2 2h7"/>',
  data: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  form: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/>',
  crm: '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0M16 11h5M18.5 8.5v5"/>',
  bell: '<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15zM10 20a2 2 0 0 0 4 0"/>',
  map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  pen: '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/>',
  code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M13 6l-2 12"/>',
  loop: '<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8M20 4v4h-4M20 12a8 8 0 0 1-13.7 5.6L4 16M4 20v-4h4"/>',
  clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
  device: '<rect x="2" y="4" width="14" height="11" rx="2"/><rect x="16" y="8" width="6" height="12" rx="1.5"/><path d="M6 19h6"/>',
  media: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m10 9 5 3-5 3z"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
};
const glyph = (name) => `<span class="glyph">${svg(ICONS[name])}</span>`;
const arrow = svg(ICONS.arrow, 18);
const book = (cls = "btn", label = "Book a call") => `<a class="${cls}" href="${MAIL}">${label} ${arrow}</a>`;

function page({ file, title, description, current, body }) {
  const nav = NAV.map(([href, label]) => `<a href="${href}"${current === href ? ' aria-current="page"' : ""}>${label}</a>`).join("");
  const footerNav = [...NAV, ["/case-studies/fabrikam-lead-research/", "Case study"]].map(([href, label]) => `<a href="${href}">${label}</a>`).join("");
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="robots" content="noindex, nofollow">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/styles.css">
</head>
<body>
<header class="site-header">
  <div class="wrap">
    <a class="brand" href="/">${LOGO}Stryon Labs</a>
    <nav class="nav" aria-label="Main">${nav}${book("btn")}</nav>
  </div>
</header>
<main>
${body}
</main>
<footer class="site-footer">
  <div class="wrap">
    <div>
      <a class="brand" href="/">${LOGO_DARK}Stryon Labs</a>
      AI automation &amp; digital systems for growing teams.
    </div>
    <nav aria-label="Footer">${footerNav}<a href="${MAIL}">Contact</a></nav>
    <p class="demo-note">Stryon Labs is a fictional company. This website is a demo, made by Marc Cantacuzene to show what
      <a href="https://growth-audit-ai.vercel.app">Growth Audit AI</a> does. It does not offer real services. Its clients (Contoso, Fabrikam, Northwind Traders),
      reviews, case study, articles and prices are all made up.
      <a href="https://growth-audit-ai.vercel.app/legal-notice">Legal notice</a> ·
      <a href="https://growth-audit-ai.vercel.app/privacy">Privacy policy</a></p>
  </div>
</footer>
</body>
</html>
`;
  const target = path.join(out, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html);
}

// Reviews and the case study use Microsoft's well-known fictional sample companies; the footer on every page says they are made up.
const REVIEWS = [
  { quote: "Our reps used to spend the first hour of every day on research. Now the brief is waiting in HubSpot before they open their laptop.", name: "Priya Raman", role: "Head of Sales", company: "Fabrikam" },
  { quote: "Stryon mapped our onboarding in a week and automated the boring half of it. New clients get a smoother start and my team gets their Mondays back.", name: "Tom Becker", role: "Operations Lead", company: "Contoso" },
  { quote: "The weekly report used to take me half a day. Now it arrives in Slack every Monday at 8, written and checked.", name: "Lucía Ortega", role: "Marketing Manager", company: "Northwind Traders" },
];

const CTA = (title = "Find the work your team shouldn't be doing.", text = "A 30-minute call, a list of automation ideas, no obligation.") => `<section>
  <div class="wrap">
    <div class="cta-band">
      <div>
        <h2>${title}</h2>
        <p>${text}</p>
      </div>
      ${book("btn btn-light", "Book a free call")}
    </div>
  </div>
</section>`;

const FLOW_CARD = `<div class="flow-card" aria-label="Example: an automated lead intake workflow">
  <div class="flow-head"><strong>Lead intake</strong><span class="live">Running</span></div>
  <ol class="flow-steps">
    <li><span class="ic">${svg(ICONS.form, 20)}</span><span><span class="t">New form submission</span><br><span class="m">Website contact form</span></span><span class="ok">Done</span></li>
    <li><span class="ic">${svg(ICONS.search, 20)}</span><span><span class="t">Research the company</span><br><span class="m">AI agent reads their website</span></span><span class="ok">Done</span></li>
    <li><span class="ic">${svg(ICONS.crm, 20)}</span><span><span class="t">Create deal in HubSpot</span><br><span class="m">With size, industry and fit score</span></span><span class="ok">Done</span></li>
    <li><span class="ic">${svg(ICONS.bell, 20)}</span><span><span class="t">Alert the right rep</span><br><span class="m">Slack, with a suggested reply</span></span><span class="run">Running</span></li>
  </ol>
  <div class="flow-foot"><span></span><span>Avg. run: 41 s</span></div>
</div>`;

// Homepage
page({
  file: "index.html",
  title: "Stryon Labs | AI Automation & Digital Systems Agency",
  description: "AI agents, automation, web and app development and content creation that take repetitive work off your team. By Stryon Labs.",
  current: "/",
  body: `<section class="hero">
  <div class="wrap hero-grid">
    <div>
      <span class="pill"><b>New</b> Agentic workflows for sales teams</span>
      <h1>Your busiest work, <span>running on its own.</span></h1>
      <p>Stryon Labs designs and builds the AI agents, automations and data systems that take repetitive work off your team, so people can focus on customers.</p>
      <div class="actions">${book("btn")}<a class="btn btn-ghost" href="/services/">See what we build</a></div>
    </div>
    ${FLOW_CARD}
  </div>
</section>

<section class="dark">
  <div class="wrap">
    <span class="kicker">What we build</span>
    <h2>From manual busywork to systems that run themselves.</h2>
    <p class="lead">We work with operations, sales and marketing teams to find the work that repeats, and hand it to software that's reliable, documented and yours.</p>
    <div class="grid grid-3">
      <div class="card">${glyph("agent")}<h3>AI agents</h3><p>Agents that research leads, sort inboxes and draft replies, with a human check where it matters.</p></div>
      <div class="card">${glyph("flow")}<h3>Workflow automation</h3><p>CRM, forms, email, billing and project tools working as one, instead of copy and paste.</p></div>
      <div class="card">${glyph("data")}<h3>Data pipelines</h3><p>Clean data flowing from every tool into one place, ready for reporting and AI.</p></div>
      <div class="card">${glyph("chart")}<h3>Reporting systems</h3><p>Dashboards and weekly summaries that update themselves and land in Slack.</p></div>
      <div class="card">${glyph("device")}<h3>Web &amp; app development</h3><p>Fast websites, customer portals and internal apps, built to plug straight into your systems.</p></div>
      <div class="card">${glyph("media")}<h3>Content creation</h3><p>Video, images and copy for your website and social channels, produced with AI and finished by people.</p></div>
    </div>
  </div>
</section>

<section>
  <div class="wrap">
    <span class="kicker">Use cases</span>
    <h2>Built around how your team actually works.</h2>
    <div class="grid grid-3">
      <div class="card"><span class="team">Sales</span><h3>Every lead researched before the first call</h3><ul><li>Lead enrichment and fit scoring</li><li>Meeting notes straight into the CRM</li><li>Follow-up drafts after every call</li></ul></div>
      <div class="card"><span class="team">Marketing</span><h3>Campaigns that report on themselves</h3><ul><li>Weekly performance summaries</li><li>Content repurposed across channels</li><li>Clean lists, no duplicate contacts</li></ul></div>
      <div class="card"><span class="team">Operations</span><h3>Handoffs that never get dropped</h3><ul><li>Client onboarding on autopilot</li><li>Invoices created from finished projects</li><li>Approvals in Slack, not email threads</li></ul></div>
    </div>
  </div>
</section>

<section style="padding-top:0">
  <div class="wrap">
    <span class="kicker">Case study</span>
    <a class="case-feature" href="/case-studies/fabrikam-lead-research/">
      <div>
        <span class="team">Fabrikam · Sales</span>
        <h2>How Fabrikam's sales team cut lead research from 25 minutes to 3.</h2>
        <p class="lead">An AI agent now researches every inbound lead and writes a brief into HubSpot before the rep's first call.</p>
        <span class="text-link">Read the case study ${arrow}</span>
      </div>
      <dl class="stats">
        <div><dt>Research time per lead</dt><dd>−88%</dd></div>
        <div><dt>Hours saved per week</dt><dd>31</dd></div>
        <div><dt>Live in</dt><dd>3 weeks</dd></div>
      </dl>
    </a>
  </div>
</section>

<section style="padding-top:0">
  <div class="wrap">
    <span class="kicker">What clients say</span>
    <h2>Teams that got their time back.</h2>
    <div class="grid grid-3">
${REVIEWS.map((r) => `      <figure class="card quote"><div class="stars" aria-label="5 out of 5">★★★★★</div><blockquote>${r.quote}</blockquote><figcaption><span class="avatar">${r.name.split(" ").map((w) => w[0]).join("")}</span><span><strong>${r.name}</strong><br>${r.role}, ${r.company}</span></figcaption></figure>`).join("\n")}
    </div>
  </div>
</section>

<section style="padding-top:0">
  <div class="wrap">
    <span class="kicker">How we work</span>
    <h2>Small steps, shipped fast.</h2>
    <p class="lead">No six-month projects. We ship the first automation in weeks, then build on what works.</p>
    <ol class="steps">
      <li><span class="num">01</span>${glyph("map")}<h3>Map</h3><p>We map how work moves through your team and where it gets stuck.</p></li>
      <li><span class="num">02</span>${glyph("pen")}<h3>Design</h3><p>We pick the few automations with the biggest payoff and design them with you.</p></li>
      <li><span class="num">03</span>${glyph("code")}<h3>Build</h3><p>We build, test and document each system, one at a time.</p></li>
      <li><span class="num">04</span>${glyph("loop")}<h3>Run</h3><p>We monitor, improve and extend what we built as your team grows.</p></li>
    </ol>
  </div>
</section>

<section style="padding-top:0">
  <div class="wrap">
    <span class="kicker">Our stack</span>
    <h2>We work with the tools you already use.</h2>
    <div class="stack"><span>n8n</span><span>Make</span><span>Zapier</span><span>OpenAI</span><span>Anthropic</span><span>Google Workspace</span><span>HubSpot</span><span>Salesforce</span><span>Airtable</span><span>Notion</span><span>Slack</span><span>Python</span><span>BigQuery</span></div>
  </div>
</section>

${CTA()}`,
});

// Services
page({
  file: "services/index.html",
  title: "Services | Stryon Labs",
  description: "AI agents, workflow automation, data pipelines, reporting, web and app development and content creation by Stryon Labs.",
  current: "/services/",
  body: `<section class="page-head"><div class="wrap">
  <span class="kicker">Services</span>
  <h1>Everything your team needs to work smarter.</h1>
  <p class="lead">Every project starts with a short discovery phase, so we automate what saves the most time first.</p>
</div></section>
<section style="padding-top:24px"><div class="wrap">
  <div class="grid grid-2" style="margin-top:0">
    <div class="card">${glyph("agent")}<h3>AI agents</h3><p>Agents with one clear job each: researching leads, triaging inboxes, answering routine questions, writing meeting notes and follow-ups.</p><ul><li>Built on Claude or GPT models</li><li>Clear rules and a review step</li><li>Logs of every decision</li></ul></div>
    <div class="card">${glyph("flow")}<h3>Workflow automation</h3><p>Lead routing, onboarding sequences, invoice handling and approvals, connected across your CRM, email and project tools.</p><ul><li>n8n, Make or Zapier</li><li>Error alerts and retries</li><li>Documented for your team</li></ul></div>
    <div class="card">${glyph("data")}<h3>Data pipelines</h3><p>Syncing and cleaning data between tools, removing duplicates and building one source of truth.</p><ul><li>Airtable, BigQuery or Postgres</li><li>Daily quality checks</li><li>Ready for reporting and AI</li></ul></div>
    <div class="card">${glyph("chart")}<h3>Reporting systems</h3><p>Self-updating dashboards and weekly summaries for sales, marketing and operations.</p><ul><li>Looker Studio or Notion</li><li>AI-written weekly summaries</li><li>Delivered to Slack or email</li></ul></div>
    <div class="card">${glyph("device")}<h3>Web &amp; app development</h3><p>Marketing websites, customer portals and internal tools, designed to load fast and connect to your CRM and automations.</p><ul><li>Next.js, React and React Native</li><li>Headless CMS for your team</li><li>Forms that feed your CRM directly</li></ul></div>
    <div class="card">${glyph("media")}<h3>Content creation</h3><p>Video, images and copy for your website, ads and social channels. AI speeds up production; people keep it on brand.</p><ul><li>Short videos and product explainers</li><li>Images and social graphics</li><li>Website, email and ad copy</li></ul></div>
  </div>
  <div class="actions" style="margin-top:40px">${book("btn")}<a class="btn btn-ghost" href="/pricing/">See packages</a></div>
</div></section>
${CTA()}`,
});

// Packages (the reader looks for /pricing/)
page({
  file: "pricing/index.html",
  title: "Packages | Stryon Labs",
  description: "Three ways to work with Stryon Labs: an automation audit, a build sprint or an ongoing partnership.",
  current: "/pricing/",
  body: `<section class="page-head"><div class="wrap">
  <span class="kicker">Packages</span>
  <h1>Start small. Grow when it works.</h1>
  <p class="lead">Fixed prices for the first steps, so you know what you'll spend before we start.</p>
</div></section>
<section style="padding-top:24px"><div class="wrap">
  <div class="plans">
    <div class="plan"><h3>Automation Audit</h3><div class="price">€1,500</div><p>One-off, two weeks</p><ul><li>Interviews with your team</li><li>Map of your key workflows</li><li>Ranked list of automation ideas</li><li>Estimated hours saved for each</li></ul>${book("btn btn-ghost", "Book the audit")}</div>
    <div class="plan featured"><h3>Build Sprint</h3><div class="price">€4,800 <small>from</small></div><p>Four to six weeks</p><ul><li>Two or three automations built</li><li>Testing with real data</li><li>Documentation and training</li><li>30 days of support</li></ul>${book("btn btn-light", "Plan a sprint")}</div>
    <div class="plan"><h3>Systems Partner</h3><div class="price">€1,200 <small>/ month</small></div><p>Ongoing, cancel monthly</p><ul><li>Monitoring and fixes</li><li>One new automation a month</li><li>Monthly review call</li><li>Priority support in Slack</li></ul>${book("btn btn-ghost", "Talk to us")}</div>
  </div>
  <div class="faq">
    <h2 style="font-size:30px">Questions</h2>
    <details><summary>Do we need to change our tools?</summary><p>No. We build on the tools you already use and only suggest new ones when they clearly save time.</p></details>
    <details><summary>Who owns what you build?</summary><p>You do. Everything runs in your accounts and is documented, so your team can maintain it without us.</p></details>
    <details><summary>Is our data safe with AI?</summary><p>We use business plans that don't train on your data, keep sensitive steps rule-based, and add a human check where mistakes are costly.</p></details>
    <details><summary>How fast will we see results?</summary><p>The first automation usually goes live within three weeks of starting a Build Sprint.</p></details>
  </div>
</div></section>
${CTA("Not sure where to start?", "Book a call and we'll suggest the first automation worth building.")}`,
});

// About
page({
  file: "about/index.html",
  title: "About | Stryon Labs",
  description: "Stryon Labs is a small team of engineers and operators building AI automation for growing companies.",
  current: "/about/",
  body: `<section class="page-head"><div class="wrap">
  <span class="kicker">About</span>
  <h1>We started Stryon Labs to end copy and paste.</h1>
  <p class="lead">We're a small team of engineers and operators. We kept seeing smart people spend their days moving data between tools, so we started building the systems to do it for them.</p>
</div></section>
<section style="padding-top:24px" class="values"><div class="wrap">
  <div class="grid grid-3" style="margin-top:0">
    <div class="card"><h3>Practical</h3><p>We automate what saves real hours, not what looks impressive in a demo.</p></div>
    <div class="card"><h3>Transparent</h3><p>Every system we build is documented, so your team understands and owns it.</p></div>
    <div class="card"><h3>Careful with AI</h3><p>AI where it helps, rules where they're safer, and a human check where mistakes are costly.</p></div>
  </div>
  <div class="actions" style="margin-top:40px">${book("btn", "Work with us")}</div>
</div></section>
${CTA()}`,
});

// Case study (fictional client, labelled as such)
page({
  file: "case-studies/fabrikam-lead-research/index.html",
  title: "Case study: Fabrikam lead research | Stryon Labs",
  description: "How an AI research agent cut Fabrikam's lead research from 25 minutes to 3 per lead.",
  current: "",
  body: `<div class="wrap"><article class="article">
  <span class="tag">Case study</span><span class="tag">Sales</span>
  <h1>How Fabrikam's sales team cut lead research from 25 minutes to 3</h1>
  <dl class="stats stats-light">
    <div><dt>Research time per lead</dt><dd>−88%</dd></div>
    <div><dt>Hours saved per week</dt><dd>31</dd></div>
    <div><dt>Live in</dt><dd>3 weeks</dd></div>
  </dl>
  <h2>The problem</h2>
  <p>Fabrikam's eight sales reps handled around 90 inbound leads a week. Before each first call, a rep spent about 25 minutes reading the lead's website, LinkedIn page and news to prepare. That was more than a working day per rep, every week, spent on research instead of selling.</p>
  <h2>What we built</h2>
  <p>In a three-week Build Sprint we built an AI research agent connected to Fabrikam's website forms and HubSpot:</p>
  <ul>
    <li>When a lead comes in, the agent reads the company's website and recent news.</li>
    <li>It writes a one-page brief into the HubSpot deal: what the company does, its size, likely needs and good opening questions.</li>
    <li>It scores the fit and alerts the right rep in Slack, with the brief attached.</li>
    <li>Reps rate each brief with one click, and the ratings are used to improve the prompts every month.</li>
  </ul>
  <h2>The result</h2>
  <p>Reps now spend about 3 minutes checking a brief instead of 25 minutes writing one. Across the team that frees around 31 hours a week, which Fabrikam put back into follow-ups and outbound.</p>
  <blockquote class="pull">"${REVIEWS[0].quote}" <cite>${REVIEWS[0].name}, ${REVIEWS[0].role}, ${REVIEWS[0].company}</cite></blockquote>
</article></div>
${CTA("Want results like this?", "Book a call and we'll find your first automation together.")}`,
});

// Blog
const POSTS = [
  {
    slug: "agentic-workflows-for-sales-teams",
    tag: "Agents",
    title: "Agentic workflows for sales teams: where to start",
    date: "2026-11-10",
    shown: "10 November 2026",
    summary: "Three agent workflows that save sales reps hours every week, and the one we'd build first.",
    body: `<p>Sales teams ask us for "an AI agent" more than anything else. The good news: sales is full of repetitive research and admin that agents handle well. The trick is to start narrow.</p>
<h2>1. Lead research before the first call</h2>
<p>An agent reads a new lead's website, LinkedIn page and recent news, and writes a short brief into the CRM. Reps walk into every call prepared, without the 20 minutes of tab-hopping.</p>
<h2>2. Meeting notes and follow-ups</h2>
<p>After each call, an agent turns the transcript into notes, next steps and a draft follow-up email. The rep reviews and sends it.</p>
<h2>3. Pipeline hygiene</h2>
<p>An agent flags deals with no activity, missing fields or overdue next steps, and nudges the owner in Slack.</p>
<h2>Where we'd start</h2>
<p>Lead research. It has a clear input, a clear output and a human who reads every result, which makes it easy to trust and improve.</p>`,
  },
  {
    slug: "ai-agents-are-not-chatbots",
    tag: "Agents",
    title: "AI agents are not chatbots",
    date: "2026-02-12",
    shown: "12 February 2026",
    summary: "Why the most useful agents work in the background, not in a chat window.",
    body: `<p>When people hear "AI agent", they often picture a chat window. In our projects, the most useful agents never talk to customers at all. They work in the background: reading a new lead's website, filling in the CRM, flagging the deals that need attention.</p>
<h2>Background work beats conversation</h2>
<p>A background agent has a narrow job, clear inputs and an output someone can check. That makes it easier to trust, test and improve than an open-ended chat.</p>
<h2>Start with one task</h2>
<p>Pick a task your team does every day, with a clear "done". Automate that first, measure the hours saved, then move on to the next one.</p>`,
  },
  {
    slug: "automate-the-boring-handoffs",
    tag: "Automation",
    title: "Automate the boring handoffs first",
    date: "2025-11-03",
    shown: "3 November 2025",
    summary: "The biggest time savings hide in the gaps between tools and teams.",
    body: `<p>Most teams look for automation inside a single tool. The bigger savings hide in the handoffs: from form to CRM, from sales to onboarding, from finished project to invoice.</p>
<h2>Find the copy and paste</h2>
<p>Ask your team where they copy data from one place to another. Each answer is a candidate for automation.</p>
<h2>Keep a human in the loop</h2>
<p>Not every handoff should be fully automatic. A quick approval step keeps quality high while still removing most of the manual work.</p>`,
  },
];

page({
  file: "blog/index.html",
  title: "Blog | Stryon Labs",
  description: "Notes on AI agents, automation and digital systems from the Stryon Labs team.",
  current: "/blog/",
  body: `<section class="page-head"><div class="wrap">
  <span class="kicker">Blog</span>
  <h1>Notes on agents, automation and systems.</h1>
</div></section>
<section style="padding-top:24px"><div class="wrap posts">
${POSTS.map((p) => `  <a href="/blog/${p.slug}/"><article class="card"><span class="tag">${p.tag}</span><time datetime="${p.date}">${p.shown}</time><h3>${p.title}</h3><p>${p.summary}</p></article></a>`).join("\n")}
</div></section>
${CTA()}`,
});

for (const p of POSTS) {
  page({
    file: `blog/${p.slug}/index.html`,
    title: `${p.title} | Stryon Labs`,
    description: p.summary,
    current: "/blog/",
    body: `<div class="wrap"><article class="article"><span class="tag">${p.tag}</span><time datetime="${p.date}">${p.shown}</time><h1>${p.title}</h1>${p.body}</article></div>
${CTA("Want this for your team?", "Book a call and we'll map your first automation together.")}`,
  });
}

// A standalone SVG file needs the xmlns attribute, or browsers won't show it as an image.
fs.writeFileSync(path.join(out, "favicon.svg"), LOGO.replace('width="30" height="30" ', 'xmlns="http://www.w3.org/2000/svg" '));
fs.writeFileSync(path.join(out, "robots.txt"), "User-agent: *\nAllow: /\n");
console.log("built");
