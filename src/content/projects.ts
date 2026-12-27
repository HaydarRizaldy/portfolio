/**
 * Project case studies — PRD 5 and 6. Order per case study: hero, visuals,
 * challenge, solution, key capabilities, impact, contribution, tech details.
 * Accuracy rules: estimates are labelled as estimates; unverified metrics stay
 * out; private repos are never linked.
 */
export type Capability = { title: string; detail: string };

// width/height = intrinsic pixel size of the image file (keeps aspect ratio correct).
export type Visual = { src: string; alt: string; width: number; height: number; caption?: string };

export type Project = {
  slug: string;
  title: string;
  summary: string; // one-sentence value proposition for the listing card
  role: string;
  cardLabel: string; // short "type · role" eyebrow for cards; full `role` shows on the case study
  statusLabel: string;
  accessLabel: string;
  tags: string[];
  // First visual is the card thumbnail; two or more show as slides on the case study.
  visuals?: Visual[];
  // For projects without an approved screenshot: a clearly labelled diagram or
  // citation card. Never presented as a real application screen.
  diagram?: {
    kind: "citation" | "workflow";
    subtitle?: string;
    steps?: string[];
    caption: string;
  };
  challenge: string;
  solution: string;
  capabilities: Capability[];
  // Headline figures shown large in the Impact section; each must restate an `impact` item.
  stats?: { value: string; label: string; note?: string }[];
  impact: { text: string; caveat?: string }[]; // caveat = labelled estimate / non-benchmark note
  contribution: string;
  authors?: string;
  tech: string[];
  link?: { label: string; href: string; shortLabel?: string };
  repositoryUrl?: string; // public repo, when `link` points somewhere else
  datePublished?: string;
  repositoryNote?: string;
};

// Newest first: add a new project at the top. Home features the first three.
export const projects: Project[] = [
  {
    slug: "cuayo",
    title: "CUAYO: Weather Data Platform",
    summary:
      "A live data platform that collects BMKG's public forecasts for 20 Indonesian places every hour and scores them against what the weather did.",
    role: "Project Creator — personal project",
    cardLabel: "Personal project · Live demo",
    statusLabel: "Live, updated daily",
    accessLabel: "Public repository",
    tags: ["Data Engineering", "Data Quality", "Dashboard"],
    visuals: [
      {
        src: "/images/cuayo.webp",
        alt: "CUAYO overview page: the question How accurate are BMKG's forecasts, really?, the latest earthquake, a next-day temperature error of 1.07 °C marked early results, error by lead time, and highlight cards for forecast hours collected and scored, rain hit rate, false alarms, missing rainfall, and collection health.",
        width: 1600,
        height: 1413,
        caption: "The overview: next-day temperature error, error by lead time, and pipeline health. Captured 27 December 2026.",
      },
      {
        src: "/images/cuayo-accuracy.webp",
        alt: "CUAYO accuracy page: a line chart for Menteng, Jakarta comparing hourly BMKG forecasts with reanalysis and a same-hour-yesterday baseline over seven days, and a bar chart of mean absolute error by lead time: 1.07, 1.11, and 1.27 °C.",
        width: 1600,
        height: 1384,
        caption: "Forecasts beside what happened for one place, and how the error grows with lead time.",
      },
      {
        src: "/images/cuayo-bias.webp",
        alt: "CUAYO time-of-day analysis: a bar chart of temperature bias by local hour, and a heatmap of bias for 20 places across 24 hours, blue where BMKG forecast too cool and amber where too warm.",
        width: 1600,
        height: 1398,
        caption: "Where and when forecasts run too cool or too warm, by place and local hour.",
      },
    ],
    challenge:
      "BMKG, Indonesia's weather agency, publishes three-day forecasts but the feed keeps no history, so past forecasts can't be checked later. An error in degrees also says little by itself: it needs a simple baseline to compare with, and missing values must not quietly turn into zeros.",
    solution:
      "An hourly collector saves every forecast version to PostgreSQL before it disappears. A daily job adds Open-Meteo reanalysis, a model estimate of what the weather did, then dbt builds and tests the tables that compare the two. The result is a static dashboard in English and Bahasa Indonesia with accuracy by lead time, place, and hour, a comparison with \"same hour yesterday\", and BMKG's earthquake feeds. Gaps in collection are shown, not hidden.",
    capabilities: [
      {
        title: "Reliable collection",
        detail:
          "Hourly runs within BMKG's request limit, with retries, quarantine for broken responses, and loads that add nothing when run twice.",
      },
      {
        title: "Tested data model",
        detail:
          "dbt models from raw to marts, with checks on grain, joins, time zones, and missing values. CI injects bad rows and must catch each one.",
      },
      {
        title: "Fair scoring",
        detail:
          "Skill against a naive baseline, 95% ranges per place, a 100-hour minimum before ranking, and an early-results label while data is thin.",
      },
      {
        title: "Bilingual dashboard",
        detail:
          "Place search, light and dark mode, and phone layouts, with BMKG's original values kept separate from the project's own analysis.",
      },
    ],
    stats: [
      { value: "21,394", label: "forecast hours scored", note: "17–27 Dec 2026" },
      { value: "104 + 47", label: "dbt and Python tests", note: "Run in CI on every change" },
    ],
    impact: [
      {
        text: "Scored 21,394 forecast hours in its first 11 days. Next-day temperature forecasts missed by 1.07 °C on average, slightly more than assuming the same temperature as yesterday (1.00 °C).",
        caveat: "Early result from 11 days of data, measured against reanalysis (a model estimate), not weather stations.",
      },
      {
        text: "104 dbt tests and 47 Python tests run in CI on every change, covering failures such as API outages, rate limits, broken responses, and interrupted runs.",
      },
    ],
    contribution:
      "Set the question, the 20 locations, and the data-quality requirements, reviewed BMKG's open-data terms, and decided the hosting, scheduling, and design direction. Reviewed the results before release.",
    tech: ["Python", "SQL", "PostgreSQL", "dbt", "Dagster", "Evidence", "GitHub Actions", "Vercel"],
    link: {
      label: "cuayo.vercel.app",
      shortLabel: "Open the live dashboard ↗",
      href: "https://cuayo.vercel.app",
    },
    repositoryUrl: "https://github.com/HaydarRizaldy/cuayo-weather-data-platform",
  },
  {
    slug: "rate-lens",
    title: "RateLens",
    summary:
      "A free, browser-only tool that checks whether a KOL's quoted rate is fair for the views they're likely to get, and drafts the counteroffer when it isn't.",
    role: "Project Creator — personal project",
    cardLabel: "Personal project · Live demo",
    statusLabel: "Live",
    accessLabel: "Public repository",
    tags: ["Web App", "Pricing", "Data Validation"],
    visuals: [
      {
        src: "/images/rate-lens.webp",
        alt: "RateLens single check on a synthetic creator: the quote form on the left; on the right an Overpriced verdict at 10 times the suggested rate, a note that the estimate uses posts not marked as sponsored, tiles for the quoted rate, suggested rate and expected views, and the three lenses.",
        width: 1600,
        height: 1263,
        caption: "A single check on the live demo. The creator, posts, and rates are synthetic.",
      },
      {
        src: "/images/rate-lens-shortlist.webp",
        alt: "RateLens shortlist: ten synthetic creators ranked by value score, each with a quoted rate, Lens 1 and Lens 2 verdicts, data quality, expected views, CPM, and suggested rate, plus an Export CSV button.",
        width: 1510,
        height: 994,
        caption: "The shortlist: ten synthetic creators ranked by value for money.",
      },
      {
        src: "/images/rate-lens-calibration.webp",
        alt: "RateLens calibration check: per platform, how many creators' newest posts landed inside the predicted view range and the median error, with small samples marked too few to read and a note that synthetic numbers say nothing about real accuracy.",
        width: 1510,
        height: 718,
        caption: "The calibration check, labelled as a code check because the demo data is synthetic.",
      },
    ],
    challenge:
      "Brands and agencies have to accept, negotiate, or pass on KOL quotes, often on gut feel or a single average-views number that hides how much a creator's reach varies. That number doesn't say what each view would cost, or how sure anyone can be about it.",
    solution:
      "A static web app that reads a range of likely views (25th, 50th, and 75th percentile) from a creator's recent posts, after setting aside pinned, too-recent, duplicate, and outlier posts and listing why. It turns the quote into best, typical, and worst cost per 1,000 views, then rates it through three separate lenses: your own target, your past deals, and an optional market range. It ships no market numbers of its own, marks its unsourced defaults as assumptions, and runs entirely in the browser, so nothing entered is uploaded.",
    capabilities: [
      {
        title: "A verdict that explains itself",
        detail:
          "Overpriced, Fair, Borderline, or Underpriced per lens, never blended into one score, with every excluded post listed and a warning when sponsored reach may be overstated.",
      },
      {
        title: "Counteroffer in two languages",
        detail:
          "A suggested rate based on typical or weak-case views, and a ready-to-send message in English or Bahasa Indonesia from a fixed template.",
      },
      {
        title: "Shortlist ranking & export",
        detail:
          "One quotes file and one posts file rank many creators by value for money, with CSV export.",
      },
      {
        title: "Calibration check",
        detail:
          "Hides each creator's newest post, predicts it from the rest, and reports how often the real views land in the predicted range.",
      },
    ],
    stats: [
      { value: "329", label: "synthetic scenarios matched by a second implementation", note: "Checked on every change" },
      { value: "100 / 100", label: "Lighthouse performance and accessibility", note: "Mobile, live site, Dec 2026" },
    ],
    impact: [
      {
        text: "The pricing engine matches a second implementation, written in Python from the specification, on all 329 synthetic scenarios. The comparison runs in CI on every change.",
        caveat: "Shows the maths follows the specification, not that the estimates are accurate for real creators.",
      },
      {
        text: "Scored 100 for performance and 100 for accessibility in Lighthouse on both pages of the live site.",
        caveat: "Three mobile runs per page on 23 December 2026.",
      },
    ],
    contribution:
      "Set the problem, the scope, and the pricing decisions: leading with the buyer's own target instead of market averages, comparing past deals by distinct creator, and warning when an estimate may flatter the quote. Reviewed each phase before release.",
    tech: ["TypeScript", "Next.js", "Python", "NumPy", "Vitest", "Playwright", "GitHub Actions"],
    link: {
      label: "ratelens-kol.vercel.app",
      shortLabel: "Try the live demo ↗",
      href: "https://ratelens-kol.vercel.app",
    },
    repositoryUrl: "https://github.com/HaydarRizaldy/rate-lens",
  },
  {
    slug: "insight-capture",
    title: "Insight Capture",
    summary:
      "An internal web app that reads KOL insight screen recordings and screenshots into numbers with text recognition, then copies the Lark PM metrics straight into project tracking and reports.",
    role: "Sole Developer & Project Creator — internal tool, built end-to-end",
    cardLabel: "Internal tool · Sole developer",
    statusLabel: "Built for internal use",
    accessLabel: "Private repository",
    tags: ["Web App", "OCR", "Internal Tool"],
    visuals: [
      {
        src: "/images/insight-capture-v2.webp",
        alt: "Insight Capture web application: a box for Lark and Google Drive links, a drop-and-paste area for videos and screenshots, Lark Drive and Google Drive connection status, and a list of four insight videos — one being read with its live process log, two waiting, and one finished with 4 posts and 25 screenshots and a Results button (employer branding, account, KOL file names, and numbers blurred).",
        width: 1580,
        height: 1718,
        caption: "Adding insights and reading them in turn, with one item's live process log open. Employer branding, KOL file names, and numbers blurred.",
      },
      {
        src: "/images/insight-capture-results-v2.webp",
        alt: "Insight Capture results pop-up for a recording with four stories: story tabs, the source screenshot with thumbnails, Copy PM metrics, Copy all numbers, and Download numbers buttons, tiles for the six Lark PM metrics, and additional numbers such as views and interactions from followers and non-followers (KOL content, file name, and every value blurred).",
        width: 1600,
        height: 1043,
        caption: "Results for a recording with four stories: each number beside the screenshot it came from, ready to copy. KOL content, names, and values blurred.",
      },
    ],
    challenge:
      "KOL campaign reporting depends on insight screens that creators send as screen recordings and screenshots — Instagram Stories, Reels, and TikTok, in English or Indonesian. Every reach, impression, like, comment, save, and share had to be read off those screens and typed into Lark PM and decks by hand.",
    solution:
      "A signed-in internal web app: add Lark or Google Drive links (single files, folders, or Drive searches) or drop and paste files, and each item is read in turn. A Python reader picks stable frames from each recording, runs text recognition, pairs every label with its number, and splits a recording that moves between several stories into one result per post; two readers share each recording's screenshots, and each row shows its progress. Results show each number beside the screenshot it came from, ready to copy in a layout that pastes cleanly into Lark PM, docs, and slides.",
    capabilities: [
      {
        title: "Recordings & screenshots to numbers",
        detail:
          "Frame selection, OpenCV and RapidOCR text recognition, and label–number pairing in English and Indonesian, covering Instagram insights and TikTok Studio in full (viewer types, traffic sources, locations, play time); no AI service or API key involved.",
      },
      {
        title: "Lark & Google Drive sources",
        detail:
          "File, folder, and Drive search links, plus drag, drop, and paste; Lark files open with each person's own access, and Drive files download straight from the Drive API with a read-only key.",
      },
      {
        title: "Checkable, copy-ready results",
        detail:
          "The six Lark PM metrics first, every other number on demand, and a check mark with the reason on numbers that don't fit the others (shares not making 100%, likes above views, two different reads); a per-item process log, a Read again button, and Excel/CSV and proof-screenshot downloads.",
      },
      {
        title: "Saved lists, team sign-in & hardening",
        detail:
          "Lists, numbers, and screenshots saved privately per account for 30 days, with a nightly clean-up; Lark sign-in shared with the Unified Scraper and Yellow Cart Preview, and encrypted, server-only Lark tokens.",
      },
    ],
    impact: [
      {
        text: "Replaces reading insight screens and retyping each metric with a paste-ready copy, with every number traceable to the screenshot it came from.",
      },
      {
        text: "Two rounds of reader optimisation made reading about 2× and then 2.5–3.5× faster, with known-good reads of seven sample recordings kept as tests so speed-ups don't change the numbers.",
        caveat: "Measured on the project's sample recordings — not a formal benchmark.",
      },
    ],
    contribution:
      "Designed and built the whole tool independently: the frame-selection and text-recognition reader, the number parsing for English and Indonesian screens, the Lark and Google Drive integrations, the results and copy formats, and the sign-in, storage, and clean-up.",
    tech: ["Python", "OpenCV", "RapidOCR", "JavaScript", "Vercel Functions", "Supabase", "Google Apps Script", "Lark sign-in"],
    repositoryNote: "Internal company application. The repository is private — source code, credentials, and client data are not published.",
  },
  {
    slug: "yellow-cart-preview",
    title: "Yellow Cart Preview",
    summary:
      "An internal web app that plays TikTok Shop (yellow-cart) videos on desktop — with details, MP4 download, and the post's comments — where TikTok normally shows them only in its mobile app.",
    role: "Sole Developer & Project Creator — internal tool, built end-to-end",
    cardLabel: "Internal tool · Sole developer",
    statusLabel: "Built for internal use",
    accessLabel: "Private repository",
    tags: ["Web App", "TikTok Shop", "Internal Tool"],
    visuals: [
      {
        src: "/images/yellow-cart-preview-v2.webp",
        alt: "Yellow Cart Preview web application: a box for pasting TikTok links with the accepted formats, and a saved list of twelve links, each marked with a yellow-cart badge and Preview, open, copy, and remove buttons, plus a note about TikWM, the video source (employer branding, account name, links, and creator handles blurred).",
        width: 1600,
        height: 1355,
        caption: "The saved link list, with TikTok Shop videos marked by the yellow-cart badge. Employer branding, links, and creator handles blurred.",
      },
      {
        src: "/images/yellow-cart-preview-details-v2.webp",
        alt: "Yellow Cart Preview player popup on the Details tab: link 9 of 12 with Prev and Next buttons, a 9:16 video player, the yellow-cart badge, duration and post date, view/like/comment/share/save tiles, an HD/SD switch, and Download MP4, Download cover, and Open on TikTok buttons (video, creator, caption, and figures blurred).",
        width: 1600,
        height: 1018,
        caption: "The player's Details tab: badges, engagement tiles, quality switch, and downloads. Video, creator, caption, and figures blurred.",
      },
      {
        src: "/images/yellow-cart-preview-comments-v2.webp",
        alt: "Yellow Cart Preview player popup on the Comments tab: a note about TikWM limits, the First 14 days only switch, a live-check status line, a count of comments shown, and a list of comments with dates, like counts, and a View replies link (video, creator, and commenter names blurred).",
        width: 1600,
        height: 1018,
        caption: "The player's Comments tab: live checking, the first-14-days switch, and comment threads. Video, creator, and commenter names blurred.",
      },
    ],
    challenge:
      "TikTok hides yellow-cart (TikTok Shop) videos from its desktop site and embeds, so checking campaign content meant reaching for a phone — no easy way to watch, download, or read comments from a desktop workflow.",
    solution:
      "A signed-in internal web app: paste TikTok links, and each one previews in a 9:16 player with its details, stats, MP4 and cover downloads, and the post's comments. The browser reads video data from TikWM, a third-party service built on TikTok's app feed, so Shop videos play. Videos are never stored; each person's link list is saved to their account and cleared after 30 days.",
    capabilities: [
      {
        title: "Saved, checked link list",
        detail:
          "Links are checked as you type, normalized, and de-duplicated; the list follows you to any browser you sign in to, and links are deleted 30 days after they're added.",
      },
      {
        title: "Desktop player & downloads",
        detail:
          "HD/SD player with automatic fallback, creator and engagement details, a yellow-cart badge, and MP4/cover downloads with consistent file names.",
      },
      {
        title: "Live comments & 14-day view",
        detail:
          "Paged comments and reply threads, refreshed every 30 seconds while open, with a switch to show only comments from a video's first 14 days.",
      },
      {
        title: "Team-only sign-in & hardening",
        detail:
          "Lark sign-in limited to the team, sharing accounts and a tool switcher with the Unified Scraper and Insight Capture; a guided walkthrough, signed session cookies, a strict Content-Security-Policy, and server-only secrets.",
      },
    ],
    impact: [
      {
        text: "Lets the team review TikTok Shop videos and their comments from a desktop browser, without switching to the mobile app.",
      },
    ],
    contribution:
      "Designed and built the whole tool independently: the interface, the TikWM client with rate limiting and caching, the comments views, the Lark sign-in reused from the Unified Scraper, and the offline test suite.",
    tech: ["JavaScript", "Vercel Functions", "Supabase", "Lark sign-in", "TikWM API"],
    repositoryNote: "Internal company application. The repository is private — source code, credentials, and team data are not published.",
  },
  {
    slug: "unified-scraper",
    title: "Unified Social Media Scraper",
    summary:
      "A hosted, team-shared app that queues Instagram and TikTok comment scraping and thumbnail downloads on a server worker — compressing a manual campaign workflow by an estimated 83%.",
    role: "Sole Developer & Project Creator — internal tool, built end-to-end",
    cardLabel: "Internal tool · Sole developer",
    statusLabel: "Built for internal use",
    accessLabel: "Private repository",
    tags: ["Automation", "Web App", "Queues"],
    visuals: [
      {
        src: "/images/unified-scraper-run-v2.webp",
        alt: "Unified Scraper web application after a completed run: campaign task tabs, campaign setup, post URLs, the selected thumbnail task with its API estimate, the packaged result file, and the Activity panel with run details and a live process log of each saved post (employer branding, account, campaign names, links, and creator handles blurred).",
        width: 1600,
        height: 2369,
        caption: "A finished run: task tabs, campaign setup, task selection, the packaged result, and the live process log. Employer branding, campaign names, links, and creator handles blurred.",
      },
      {
        src: "/images/unified-scraper-history-v2.webp",
        alt: "Unified Scraper run history: a searchable, status-filtered list of past runs, each with its task, link count, API requests, timestamp, a Succeeded, Failed, or Partial status, and Download and delete buttons (campaign names blurred).",
        width: 1600,
        height: 598,
        caption: "Run history: every run with its status, API use, and a re-download button. Campaign names blurred.",
      },
      {
        src: "/images/unified-scraper-admin-v2.webp",
        alt: "Unified Scraper admin page: worker health with last check-in, waiting and running jobs, recent failures by platform and why links failed; API usage against the RapidAPI billing-period plan and the app's daily Instagram and TikTok limits, with a daily usage table; a queue-and-runs table filterable by status, task, platform, person, and date; and an accounts table with admin and turn-off controls (employer branding, campaign names, and people's names blurred).",
        width: 1600,
        height: 2238,
        caption: "The admin page: worker health and failure reasons, API usage against the plan and daily limits, the run queue, and account controls. Employer branding, campaign names, and people's names blurred.",
      },
    ],
    challenge:
      "Social-media campaign runs used to be a patchwork: separate scripts for comments and thumbnails, URLs pasted ad hoc, results scattered across folders, and long manual supervision. A single campaign could take around an hour of hands-on work.",
    solution:
      "A hosted internal web app where a campaign becomes a task tab: validated Instagram/TikTok links join a shared server queue as separate comment and thumbnail jobs, picked up one at a time by an isolated Docker worker. Progress and logs update live, with an opt-in notification when your runs finish; finished runs download as one ZIP with an Excel comments workbook and named thumbnails, kept privately for 30 days. Paid API calls are budgeted against daily per-platform caps, and an admin page watches worker health, usage, the queue, and accounts. A guided walkthrough and a tool switcher tie it to the team's other tools, and a nightly job clears expired runs and files.",
    capabilities: [
      {
        title: "Shared queue & isolated worker",
        detail:
          "Server-saved task tabs of up to 100 cleaned, de-duplicated links; each task runs as its own job on a pull-only Docker worker, with retries, Stop run, live progress and logs, and an opt-in notification when your runs finish.",
      },
      {
        title: "API budget & failure triage",
        detail:
          "Each run's paid requests are checked against daily per-platform caps before it starts; failed links are grouped by reason and can be re-queued in one click.",
      },
      {
        title: "Packaged results & history",
        detail:
          "One ZIP per run with a comments workbook and position-named thumbnails (sized so a 100-cover run fits the 50 MB result limit), plus a searchable History of every run with re-download for 30 days.",
      },
      {
        title: "Admin page & team sign-in",
        detail:
          "Worker health, API usage, everyone's runs, and account controls for admins; Lark sign-in for the team, row-level security, signed download links, and server-only secrets.",
      },
    ],
    stats: [
      { value: "60 → 10 min", label: "per campaign run", note: "Estimate" },
      { value: "Whole team", label: "can sign in", note: "Via Lark sign-in" },
    ],
    impact: [
      {
        text: "Estimated reduction of a campaign run from roughly 60 minutes to about 10 minutes (≈83% less elapsed time).",
        caveat: "Owner estimate from comparable workflows — not a formal benchmark.",
      },
      {
        text: "Open to the whole team: anyone in the department can sign in with their Lark account, and their first sign-in creates their account — no setup on their computer.",
        caveat: "Describes who has access, not how many people use it.",
      },
    ],
    contribution:
      "Designed and built the entire application independently: the interface, the scraping adapters, the queue and worker with live monitoring, the API budgeting, the export pipeline, the admin page, and the sign-in and security hardening.",
    tech: ["Python", "JavaScript", "Vercel Functions", "Supabase", "Docker", "Lark sign-in", "RapidAPI", "TikWM API"],
    repositoryNote: "Internal company application. The repository is private — source code, credentials, and campaign data are not published.",
  },
  {
    slug: "course-recommender",
    title: "Personalized Online Course Recommender",
    summary:
      "Research on personalizing online-course recommendations with truncated SVD and clustering, published at IEEE ICITISEE 2025.",
    role: "First author — research & recommendation modeling",
    cardLabel: "IEEE paper · First author",
    statusLabel: "Published in IEEE ICITISEE 2025",
    accessLabel: "DOI available",
    tags: ["Research", "Recommender Systems", "Clustering"],
    visuals: [
      {
        src: "/images/course-recommender-ieee.webp",
        alt: "The paper's IEEE Xplore page: title, the four authors, the abstract, and publication details — published in the 2025 9th ICITISEE, conference held 15–16 December 2025, DOI 10.1109/ICITISEE68184.2025.11355135.",
        width: 1600,
        height: 1423,
        caption: "The paper on IEEE Xplore — title, authors, abstract, and publication details (cropped from the public abstract page).",
      },
    ],
    challenge:
      "Online course platforms treat every learner the same; coarse popularity-based suggestions miss individual skill needs, so capable learners plateau and material about the right topic never reaches them.",
    solution:
      "A recommender built on learner–course interaction data: TF-IDF features compressed with Truncated Singular Value Decomposition, learner segments discovered by clustering (with several clustering approaches compared), and cluster-conditioned collaborative filtering to personalize suggestions — evaluated with RMSE and MAE.",
    capabilities: [
      {
        title: "Latent-factor text modeling",
        detail: "TF-IDF features reduced by Truncated SVD to capture course–learner structure.",
      },
      {
        title: "Learner segmentation",
        detail: "K-Means, DBSCAN, Gaussian Mixture, and Agglomerative clustering compared for grouping.",
      },
      {
        title: "Cluster-conditioned filtering",
        detail: "Collaborative filtering within clusters to rank courses per learner profile.",
      },
      {
        title: "Error-based evaluation",
        detail: "RMSE and MAE used to compare configuration performance.",
      },
    ],
    impact: [
      {
        text: "Published in the 2025 9th International Conference on Information Technology, Information Systems and Electrical Engineering (ICITISEE), pp. 181–186.",
      },
    ],
    contribution:
      "Led the research and publication as first author: the recommendation approaches, the learner-segmentation experiments, and the evaluation design behind the clustering comparison.",
    authors:
      "Haydar Rizaldy P. P., Aditya Firman Ihsan, Rosa Reska Riskiana, Z. K. A. Baizal — School of Computing, Telkom University, Bandung, Indonesia",
    tech: ["Data Science", "Recommender Systems", "Clustering", "Collaborative Filtering"],
    link: {
      label: "DOI 10.1109/ICITISEE68184.2025.11355135",
      shortLabel: "View paper on DOI ↗",
      href: "https://doi.org/10.1109/ICITISEE68184.2025.11355135",
    },
    datePublished: "2025",
  },
  {
    slug: "credit-risk-prediction",
    title: "Credit Risk Prediction",
    summary:
      "A WoE/IV logistic-regression credit-risk model on 466k loan records — 94.2% accuracy and 0.91 AUC on the held-out test set — built as the final project of a data-science virtual internship at ID/X Partners.",
    role: "Data Science Virtual Intern — ID/X Partners",
    cardLabel: "Internship project",
    statusLabel: "Completed internship project",
    accessLabel: "Public repository",
    tags: ["Machine Learning", "Credit Scoring", "Classification"],
    diagram: {
      kind: "workflow",
      steps: [
        "Loan applications",
        "Preprocessing",
        "Feature engineering",
        "WoE/IV logistic regression",
        "Held-out test evaluation",
      ],
      caption:
        "Workflow diagram — the stages described in this case study, not a product screenshot.",
    },
    challenge:
      "Lenders need to judge application risk on the full picture of behavior and capacity — income, credit history, and loan purpose — which manual screening handles slowly and inconsistently.",
    solution:
      "A supervised classification workflow on 466k company-provided loan records covering both accepted and rejected applications: preprocessing, Weight of Evidence (WoE) binning with Information Value (IV) feature selection, and a logistic-regression model that predicts application risk, evaluated on a held-out test set.",
    capabilities: [
      {
        title: "Data preprocessing",
        detail: "Cleaning and preparing raw loan-application data for modeling.",
      },
      {
        title: "WoE/IV feature engineering",
        detail: "Weight of Evidence binning of applicant and loan attributes, with Information Value used to keep the predictive features.",
      },
      {
        title: "Logistic-regression model",
        detail: "An interpretable classifier separating good and bad loans, the standard shape of a credit scorecard.",
      },
      {
        title: "Held-out evaluation",
        detail: "Accuracy and AUC measured on a test set kept out of training.",
      },
    ],
    stats: [
      { value: "94.2%", label: "accuracy", note: "Held-out test set" },
      { value: "0.91", label: "AUC", note: "Held-out test set" },
    ],
    impact: [
      {
        text: "Achieved 94.2% accuracy and 0.91 AUC on the held-out test set, from a model trained on 466k loan records.",
        caveat: "Internship project on company-provided data — not a production deployment.",
      },
      {
        text: "Delivered as the internship's final project, covering the full data-science lifecycle on real lending data.",
      },
    ],
    contribution:
      "Independently developed the end-to-end solution during the internship: data preparation, WoE/IV feature engineering, the logistic-regression model, and its evaluation.",
    tech: ["Python", "pandas", "scikit-learn", "Logistic Regression", "WoE/IV", "Classification"],
    link: {
      label: "View repository on GitHub",
      href: "https://github.com/HaydarRizaldy/Credit-Risk-Prediction-and-Analysis",
    },
  },
];
