"use client";

import Link from "next/link";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import SiteFooter from "./components/site-footer";
import SiteHeader from "./components/site-header";
import { PrimaryButton } from "./components/ui";

export default function GlobalError({ reset }) {
  return (
    <>
      <SiteHeader />
      <Container
        component="main"
        maxWidth="sm"
        sx={{ py: { xs: 8, md: 12 }, textAlign: "center" }}
      >
        <Typography
          variant="overline"
          sx={{ fontWeight: 800, letterSpacing: "0.14em", color: "error.main" }}
        >
          Temporary Signal Delay
        </Typography>
        <Typography variant="h4" component="h1" fontWeight={800} sx={{ mt: 1 }}>
          Something went wrong on this page
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mt: 1.5, lineHeight: 1.6 }}>
          An unexpected error interrupted this view. You can retry right away or head back to the
          Rail Junction home page.
        </Typography>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          justifyContent="center"
          sx={{ mt: 4 }}
        >
          <PrimaryButton
            type="button"
            tone="rose"
            inlineFrom="sm"
            onClick={() => reset?.()}
          >
            Try Again
          </PrimaryButton>
          <PrimaryButton component={Link} href="/" type="button" tone="indigo" inlineFrom="sm">
            Back to Home
          </PrimaryButton>
        </Stack>
      </Container>
      <SiteFooter />
    </>
  );
}
