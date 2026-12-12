"use client";

import { useState } from "react";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import Stack from "@mui/material/Stack";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import { TEXT } from "@/lib/constants";
import { formatDayOffset } from "@/lib/format";
import { isValidPnr } from "@/lib/validators";
import { SECTION } from "@/lib/sections";
import Card, { ErrorMessage, TrainHeader, UpdatedAt } from "./card";
import StatusBadge from "./status-badge";
import TrainLoader from "./train-loader";
import { LabeledTextField, PrimaryButton } from "./ui";
import { useLookup } from "./use-lookup";

const Ticket = styled("div")(({ theme }) => ({
  marginTop: theme.spacing(2),
  padding: theme.spacing(1.5),
  border: `1px solid ${theme.vars.palette.divider}`,
  borderRadius: 12,
}));

const Detail = styled(Typography)(({ theme }) => ({
  marginTop: theme.spacing(0.5),
  color: theme.vars.palette.text.secondary,
}));

const PassengerTable = styled(TableContainer)(({ theme }) => ({
  marginTop: theme.spacing(1.5),
  border: `1px solid ${theme.vars.palette.divider}`,
  borderRadius: 8,
}));

const HeadCell = styled(TableCell)(({ theme }) => ({
  padding: theme.spacing(1, 1.5),
  backgroundColor: theme.vars.palette.action.hover,
  color: theme.vars.palette.text.secondary,
  fontSize: "0.8125rem",
  fontWeight: 500,
}));

const BodyCell = styled(TableCell)(({ theme }) => ({
  padding: theme.spacing(1, 1.5),
  fontSize: "0.9375rem",
  borderColor: theme.vars.palette.divider,
  "tr:last-of-type > &": { borderBottom: 0 },
}));

// A plain line of text, so it sits on the card's own tint instead of a filled box.
const Unavailable = styled("p")(({ theme }) => ({
  display: "flex",
  alignItems: "flex-start",
  gap: theme.spacing(1),
  margin: theme.spacing(2, 0, 0),
  color: theme.vars.palette.text.secondary,
  fontSize: "0.875rem",
  lineHeight: 1.5,
  "& svg": { flexShrink: 0, marginTop: 1, fontSize: 18 },
}));

const ChartState = styled("span")(({ theme }) => ({
  fontWeight: 500,
  color: theme.vars.palette.text.primary,
}));

// PNR status is not part of the free data plan. Set to true once a plan that includes it is used.
const PNR_ENABLED = false;

export default function PnrCard() {
  const [pnr, setPnr] = useState("");
  const [formError, setFormError] = useState("");
  const { loading, error, result, run } = useLookup();

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isValidPnr(pnr)) {
      setFormError(TEXT.cards.pnr.invalid);
      return;
    }
    setFormError("");
    run(`/api/pnr?${new URLSearchParams({ pnr })}`);
  };

  const ticket = result?.data;

  return (
    <Card
      id={SECTION.pnr}
      tone="amber"
      title={TEXT.pages.pnr.name}
      description={TEXT.cards.pnr.description}
    >
      <Stack component="form" spacing={1.5} onSubmit={handleSubmit}>
        <LabeledTextField
          label={TEXT.cards.pnr.label}
          value={pnr}
          // Keep digits only, max 10.
          onChange={(event) => setPnr(event.target.value.replace(/\D/g, "").slice(0, 10))}
          placeholder={TEXT.cards.pnr.placeholder}
          autoComplete="off"
          disabled={!PNR_ENABLED}
          slotProps={{
            htmlInput: { inputMode: "numeric", style: { letterSpacing: "0.1em" } },
          }}
        />
        <PrimaryButton disabled={loading || !PNR_ENABLED}>
          {loading ? TEXT.shared.checking : TEXT.cards.pnr.check}
        </PrimaryButton>
      </Stack>

      {loading ? <TrainLoader message={TEXT.cards.pnr.loading} /> : null}
      <ErrorMessage>{formError || error}</ErrorMessage>
      {!PNR_ENABLED ? (
        <Unavailable>
          <InfoOutlinedIcon />
          {TEXT.cards.pnr.unavailable}
        </Unavailable>
      ) : null}

      {ticket ? (
        <Ticket>
          <TrainHeader number={ticket?.trainNumber} name={ticket?.trainName} />
          <Detail variant="body2">
            {ticket?.from?.name} ({ticket?.from?.code}) → {ticket?.to?.name} ({ticket?.to?.code})
          </Detail>
          <Detail variant="body2">
            {ticket?.journeyDate} · Departs {ticket?.from?.time}
            {formatDayOffset(ticket?.from?.dayOffset)} · Class {ticket?.classCode}
          </Detail>

          <PassengerTable>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <HeadCell>{TEXT.cards.pnr.passenger}</HeadCell>
                  <HeadCell>{TEXT.cards.pnr.booking}</HeadCell>
                  <HeadCell>{TEXT.cards.pnr.current}</HeadCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {ticket?.passengers?.map((passenger) => (
                  <TableRow key={passenger?.number}>
                    <BodyCell>{passenger?.number}</BodyCell>
                    <BodyCell>
                      <StatusBadge label={passenger?.bookingStatus} />
                    </BodyCell>
                    <BodyCell>
                      <StatusBadge label={passenger?.currentStatus} />
                    </BodyCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </PassengerTable>

          <Detail variant="body2" sx={{ mt: 1.5 }}>
            {TEXT.cards.pnr.chart}{" "}
            <ChartState>
              {ticket?.chartPrepared ? TEXT.cards.pnr.prepared : TEXT.cards.pnr.notPrepared}
            </ChartState>
          </Detail>
        </Ticket>
      ) : null}

      <UpdatedAt isoTime={result?.meta?.fetchedAt} />
    </Card>
  );
}
