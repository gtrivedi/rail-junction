"use client";

import { useState } from "react";
import ClearRoundedIcon from "@mui/icons-material/ClearRounded";
import DirectionsTransitIcon from "@mui/icons-material/DirectionsTransit";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import ViewColumnOutlinedIcon from "@mui/icons-material/ViewColumnOutlined";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { COLORS } from "@/lib/colors";
import { API_ROUTES, buildApiUrl } from "@/lib/config";
import { TEXT } from "@/lib/constants";
import { FEATURES } from "@/lib/features";
import { formatDayOffset } from "@/lib/format";
import { SECTION } from "@/lib/sections";
import { isValidPnr } from "@/lib/validators";
import Card, { ErrorMessage, TrainHeader, UpdatedAt } from "./card";
import StatusBadge from "./status-badge";
import {
  ActionLinks,
  BodyCell,
  ChartBadge,
  Detail,
  DigitHint,
  HeadCell,
  MetaGrid,
  MetaItem,
  MetaLabel,
  MetaValue,
  PassengerTable,
  PnrFormRow,
  QuickToolLink,
  TicketBox,
  TicketTop,
  Unavailable,
} from "./styles/pnr-card.styles";
import TrainLoader from "./train-loader";
import { LabeledTextField, PrimaryButton } from "./ui";
import { useLookup } from "./use-lookup";

export default function PnrCard() {
  const [pnr, setPnr] = useState("");
  const [formError, setFormError] = useState("");
  const { loading, error, result, run } = useLookup();

  const pnrEnabled = FEATURES.pnr;

  const handleSubmit = (event) => {
    event?.preventDefault?.();
    if (!pnrEnabled) return;

    if (!isValidPnr(pnr)) {
      setFormError(TEXT.cards.pnr.invalid);
      return;
    }

    setFormError("");
    run(buildApiUrl(API_ROUTES.pnr, { pnr }));
  };

  const handleClear = () => {
    setPnr("");
    setFormError("");
  };

  const ticket = result?.data;

  return (
    <Card
      id={SECTION.pnr}
      tone={COLORS.cardTones.pnr}
      title={TEXT.pages.pnr.name}
      description={TEXT.cards.pnr.description}
    >
      <PnrFormRow onSubmit={handleSubmit}>
        <LabeledTextField
          label={TEXT.cards.pnr.label}
          value={pnr}
          onChange={(event) => {
            const digits = String(event?.target?.value ?? "").replace(/\D/g, "").slice(0, 10);
            setPnr(digits);
            if (formError) setFormError("");
          }}
          placeholder={TEXT.cards.pnr.placeholder}
          autoComplete="off"
          disabled={!pnrEnabled}
          slotProps={{
            input: pnr
              ? {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        size="small"
                        aria-label="Clear PNR number"
                        onClick={handleClear}
                        edge="end"
                      >
                        <ClearRoundedIcon fontSize="small" />
                      </IconButton>
                    </InputAdornment>
                  ),
                }
              : undefined,
            htmlInput: {
              inputMode: "numeric",
              maxLength: 10,
              style: { letterSpacing: "0.12em", fontWeight: 600 },
            },
          }}
        />

        <PrimaryButton tone={COLORS.cardTones.pnr} inlineFrom="md" disabled={loading || !pnrEnabled}>
          {loading ? TEXT.shared.checking : TEXT.cards.pnr.check}
        </PrimaryButton>
      </PnrFormRow>

      <DigitHint>
        <span>Enter your 10-digit IRCTC PNR (never stored or logged)</span>
        <span>{pnr?.length ?? 0}/10 digits</span>
      </DigitHint>

      {loading ? <TrainLoader message={TEXT.cards.pnr.loading} /> : null}
      <ErrorMessage>{formError || error}</ErrorMessage>

      {!pnrEnabled ? (
        <Unavailable>
          <InfoOutlinedIcon />
          {TEXT.cards.pnr.unavailable}
        </Unavailable>
      ) : null}

      {ticket ? (
        <TicketBox>
          <TicketTop>
            <TrainHeader number={ticket?.trainNumber} name={ticket?.trainName} />
            <ChartBadge prepared={Boolean(ticket?.chartPrepared)}>
              {ticket?.chartPrepared ? TEXT.cards.pnr.prepared : TEXT.cards.pnr.notPrepared}
            </ChartBadge>
          </TicketTop>

          <Detail variant="body2">
            {ticket?.from?.name} ({ticket?.from?.code}) → {ticket?.to?.name} ({ticket?.to?.code})
          </Detail>

          <MetaGrid>
            <MetaItem>
              <MetaLabel>Journey Date</MetaLabel>
              <MetaValue>{ticket?.journeyDate || "—"}</MetaValue>
            </MetaItem>
            <MetaItem>
              <MetaLabel>Boarding</MetaLabel>
              <MetaValue>
                {ticket?.boarding?.code ?? ticket?.from?.code ?? "—"}
                {ticket?.from?.time ? ` · ${ticket.from.time}${formatDayOffset(ticket?.from?.dayOffset)}` : ""}
              </MetaValue>
            </MetaItem>
            <MetaItem>
              <MetaLabel>Class / Quota</MetaLabel>
              <MetaValue>
                {ticket?.classCode || "—"}
                {ticket?.quota ? ` · ${ticket.quota}` : ""}
              </MetaValue>
            </MetaItem>
            {Number.isFinite(ticket?.fare) ? (
              <MetaItem>
                <MetaLabel>Ticket Fare</MetaLabel>
                <MetaValue>₹{ticket.fare.toLocaleString("en-IN")}</MetaValue>
              </MetaItem>
            ) : null}
          </MetaGrid>

          <PassengerTable>
            <Table size="small" aria-label="Passenger PNR status">
              <TableHead>
                <TableRow>
                  <HeadCell>{TEXT.cards.pnr.passenger}</HeadCell>
                  <HeadCell>{TEXT.cards.pnr.booking}</HeadCell>
                  <HeadCell>{TEXT.cards.pnr.current}</HeadCell>
                  <HeadCell>Coach / Berth</HeadCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {ticket?.passengers?.map?.((passenger) => {
                  const berthInfo = [passenger?.coach, passenger?.berth, passenger?.berthType]
                    .filter(Boolean)
                    .join(" · ");
                  return (
                    <TableRow key={passenger?.number}>
                      <BodyCell>Passenger {passenger?.number}</BodyCell>
                      <BodyCell>
                        <StatusBadge label={passenger?.bookingStatus} />
                      </BodyCell>
                      <BodyCell>
                        <StatusBadge label={passenger?.currentStatus} />
                      </BodyCell>
                      <BodyCell>{berthInfo || "—"}</BodyCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </PassengerTable>

          {ticket?.trainNumber ? (
            <ActionLinks>
              <QuickToolLink
                href={`/live-running-status?train=${encodeURIComponent(ticket.trainNumber)}`}
              >
                <DirectionsTransitIcon aria-hidden="true" />
                Check live status
              </QuickToolLink>
              <QuickToolLink
                href={`/coach-position?train=${encodeURIComponent(ticket.trainNumber)}`}
              >
                <ViewColumnOutlinedIcon aria-hidden="true" />
                View coach position
              </QuickToolLink>
            </ActionLinks>
          ) : null}
        </TicketBox>
      ) : null}

      <UpdatedAt isoTime={result?.meta?.fetchedAt} />
    </Card>
  );
}
