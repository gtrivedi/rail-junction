import { createGlobalStyle } from "styled-components";

// Page-wide styles: colour variables (light and dark), a small reset, and the base font.
// Components read the colours with var(--name), so dark mode is defined in one place.
export const GlobalStyle = createGlobalStyle`
  :root {
    color-scheme: light dark;

    --page-bg: #f8fafc;
    --page-fg: #0f172a;
    --card-bg: #ffffff;
    --input-bg: #ffffff;
    --surface-subtle: #f8fafc;
    --hover: #eef2ff;

    --border: #e2e8f0;
    --border-soft: #e2e8f0;
    --border-strong: #cbd5e1;

    --text-strong: #0f172a;
    --text: #334155;
    --text-medium: #334155;
    --text-muted: #475569;
    --text-soft: #64748b;
    --text-subtle: #64748b;
    --text-faint: #94a3b8;
    --success: #047857;

    --accent: #4f46e5;
    --accent-hover: #4338ca;
    --focus-border: #6366f1;
    --ring: #e0e7ff;
    --ring-strong: #c7d2fe;

    --danger-bg: #fff1f2;
    --danger-fg: #be123c;
    --notice-border: #fde68a;
    --notice-bg: #fffbeb;
    --notice-fg: #78350f;
  }

  @media (prefers-color-scheme: dark) {
    :root {
      --page-bg: #020617;
      --page-fg: #f1f5f9;
      --card-bg: rgba(15, 23, 42, 0.6);
      --input-bg: #0f172a;
      --surface-subtle: rgba(30, 41, 59, 0.5);
      --hover: #1e293b;

      --border: #1e293b;
      --border-soft: #334155;
      --border-strong: #334155;

      --text-strong: #f1f5f9;
      --text: #e2e8f0;
      --text-medium: #cbd5e1;
      --text-muted: #94a3b8;
      --text-soft: #94a3b8;
      --success: #34d399;

      --ring: rgba(99, 102, 241, 0.2);
      --ring-strong: rgba(99, 102, 241, 0.3);

      --danger-bg: rgba(244, 63, 94, 0.1);
      --danger-fg: #fda4af;
      --notice-border: rgba(245, 158, 11, 0.3);
      --notice-bg: rgba(245, 158, 11, 0.1);
      --notice-fg: #fde68a;
    }
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  * {
    margin: 0;
  }

  html {
    height: 100%;
    line-height: 1.5;
    -webkit-text-size-adjust: 100%;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-family: var(--font-geist-sans), system-ui, sans-serif;
  }

  body {
    min-height: 100%;
    background: var(--page-bg);
    color: var(--page-fg);
  }

  h1, h2, h3, h4, h5, h6 {
    font-size: inherit;
    font-weight: inherit;
  }

  ul, ol {
    padding: 0;
    list-style: none;
  }

  img {
    display: block;
    max-width: 100%;
    height: auto;
  }

  button, input, select, textarea {
    font: inherit;
    color: inherit;
    letter-spacing: inherit;
  }

  button {
    padding: 0;
    border: 0;
    background: transparent;
  }

  button:not(:disabled) {
    cursor: pointer;
  }

  table {
    border-collapse: collapse;
  }

  th {
    text-align: inherit;
  }

  /* Keeps the date field the same height in every browser. */
  ::-webkit-date-and-time-value {
    min-height: 1.5em;
    text-align: inherit;
  }

  ::-webkit-datetime-edit {
    display: inline-flex;
  }

  ::-webkit-datetime-edit-fields-wrapper {
    padding: 0;
  }
`;
