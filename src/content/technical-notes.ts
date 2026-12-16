/**
 * Plain-language "How it works" walkthroughs for the internal tools.
 * Every step restates a capability or solution already documented in
 * projects.ts — no private source code, client data, or invented internals.
 */
export type TechnicalStep = { title: string; detail: string };
export type TechnicalNote = { intro: string; steps: TechnicalStep[] };

export const technicalNotes: Record<string, TechnicalNote> = {
  "unified-scraper": {
    intro:
      "The pipeline behind the case study, in plain language — no source code or campaign data.",
    steps: [
      {
        title: "A campaign becomes a task tab",
        detail:
          "Validated Instagram and TikTok links are cleaned and de-duplicated into a server-saved tab of up to 100 links, then queued as separate comment and thumbnail jobs.",
      },
      {
        title: "One job at a time, on an isolated worker",
        detail:
          "Each task runs as its own job on a pull-only Docker worker, with retries, a Stop run control, and live progress and logs.",
      },
      {
        title: "The API budget is checked first",
        detail:
          "Paid requests are measured against daily per-platform caps before a run starts. Failed links are grouped by reason and can be re-queued in one click.",
      },
      {
        title: "Results are packaged and kept briefly",
        detail:
          "One ZIP per run holds a comments workbook and position-named thumbnails. History keeps every run searchable with re-download for 30 days; a nightly job clears expired runs and files.",
      },
      {
        title: "Team access and admin controls",
        detail:
          "Lark sign-in opens the tool to the team, with row-level security, signed download links, and server-only secrets. Admins see worker health, API usage, the queue, and accounts.",
      },
    ],
  },
  "yellow-cart-preview": {
    intro:
      "How a desktop link list turns a Shop video into something you can watch, download, and read — without internal source or creator data.",
    steps: [
      {
        title: "Links are checked and saved",
        detail:
          "Links are checked as they're typed, normalized, and de-duplicated. The list follows each person to any browser they sign in to, and links are deleted 30 days after they're added.",
      },
      {
        title: "The player reads the video data",
        detail:
          "The browser gets video data from TikWM, a third-party service built on TikTok's app feed, so Shop videos play on desktop. An HD/SD player falls back automatically, and videos are never stored.",
      },
      {
        title: "Details, downloads, and comments",
        detail:
          "Creator and engagement details sit beside a yellow-cart badge, with MP4 and cover downloads under consistent file names. Paged comments and replies refresh every 30 seconds while open, with a switch for a video's first 14 days.",
      },
      {
        title: "Team-only sign-in",
        detail:
          "Lark sign-in is limited to the team, with signed session cookies, a strict Content-Security-Policy, and server-only secrets. Accounts and a tool switcher are shared with the other two tools.",
      },
    ],
  },
  "insight-capture": {
    intro:
      "The reading and copy pipeline in plain language — no source code, KOL content, or metric values shown.",
    steps: [
      {
        title: "Add a source",
        detail:
          "Lark or Google Drive file, folder, and search links work, as does drag, drop, and paste. Lark files open with each person's own access; Drive goes through a dedicated script.",
      },
      {
        title: "Pick stable frames and read the text",
        detail:
          "A Python reader selects stable frames from each recording, runs OpenCV and RapidOCR text recognition, and pairs labels with numbers in English and Indonesian. A second reader takes half the screenshots at the same time, and the row shows progress (Reading 8 of 20). No AI service or API key is involved.",
      },
      {
        title: "Split one recording into posts",
        detail:
          "When a recording moves between several stories, it becomes one result per post so each number can be traced to its own screenshot.",
      },
      {
        title: "Copy-ready and checkable",
        detail:
          "The six Lark PM metrics come first, with every other number on demand. Numbers that don't fit the others get a check mark with the reason, finished rows can be read again, and there's a per-item process log plus Excel/CSV and proof-screenshot downloads.",
      },
      {
        title: "Private storage and shared sign-in",
        detail:
          "Lists, numbers, and screenshots are saved privately per account for 30 days with a nightly clean-up. Lark sign-in is shared with the other two tools, and Lark tokens are encrypted and server-only.",
      },
    ],
  },
};
