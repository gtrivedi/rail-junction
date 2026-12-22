"use client";

import Link from "next/link";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { styled } from "@mui/material/styles";

const Notice = styled("p")(({ theme }) => ({
  display: "flex",
  alignItems: "flex-start",
  gap: theme.spacing(0.85),
  margin: theme.spacing(1.5, 0, 0),
  fontSize: "0.75rem",
  lineHeight: 1.55,
  color: theme.vars.palette.text.secondary,
  "& svg": {
    fontSize: 16,
    flexShrink: 0,
    marginTop: 2,
  },
  "& a": {
    color: theme.vars.palette.text.primary,
    fontWeight: 600,
    textDecoration: "underline",
  },
}));

// Reusable legal & ASCI disclosure notice stating non-affiliation with Indian Railways / IRCTC.
export default function IndependentDisclaimer({ showAffiliateNote = false }) {
  return (
    <Notice role="note">
      <InfoOutlinedIcon aria-hidden="true" />
      <span>
        {showAffiliateNote ? (
          <>
            <strong>Partner / Affiliate Disclosure:</strong> Some links above are affiliate links —
            we may earn a small commission at no extra cost to you.{" "}
          </>
        ) : null}
        Rail Junction is an independent informational platform and is{" "}
        <strong>not affiliated with Indian Railways or IRCTC</strong>.{" "}
        <Link href="/affiliate-disclosure">Read disclosure</Link> ·{" "}
        <Link href="/terms">Terms</Link>
      </span>
    </Notice>
  );
}
