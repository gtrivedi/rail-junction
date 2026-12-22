"use client";

import Link from "next/link";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { COLORS } from "@/lib/colors";
import SiteFooter from "./components/site-footer";
import SiteHeader from "./components/site-header";
import { WrongTrackTrain } from "./components/svg";
import { PrimaryButton } from "./components/ui";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <Container
        component="main"
        maxWidth="sm"
        sx={{ py: { xs: 6, md: 9 }, textAlign: "center" }}
      >
        <WrongTrackTrain />

        <Typography
          variant="overline"
          sx={{ display: "block", mt: 2, fontWeight: 800, letterSpacing: "0.14em", color: "primary.main" }}
        >
          Error 404 · Wrong Track
        </Typography>
        <Typography variant="h4" component="h1" fontWeight={800} sx={{ mt: 0.75 }}>
          We couldn&apos;t find the right track
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mt: 1.5, lineHeight: 1.6 }}>
          Looks like this train pulled onto a dead-end siding — the platform or route you requested
          doesn&apos;t exist. Switch back to the main line to find trains, check live status, or
          explore stations.
        </Typography>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          justifyContent="center"
          sx={{ mt: 4 }}
        >
          <PrimaryButton
            component={Link}
            href="/"
            type="button"
            tone={COLORS.cardTones.availability}
            inlineFrom="sm"
          >
            Back to Main Line
          </PrimaryButton>
          <PrimaryButton
            component={Link}
            href="/find-a-train"
            type="button"
            tone={COLORS.cardTones.findTrain}
            inlineFrom="sm"
          >
            Find a Train
          </PrimaryButton>
        </Stack>
      </Container>
      <SiteFooter />
    </>
  );
}
