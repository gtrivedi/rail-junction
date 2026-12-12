"use client";

import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import Tooltip from "@mui/material/Tooltip";
import { styled } from "@mui/material/styles";
import { formatRupees } from "@/lib/format";
import { useFareBreakup } from "./use-fare-breakup";

// Charges in the order they appear on a ticket. Concession is taken off the total.
const BREAKUP_LINES = [
  ["baseFare", "Base fare"],
  ["reservationCharge", "Reservation"],
  ["superfastCharge", "Superfast"],
  ["tatkalCharge", "Tatkal"],
  ["dynamicFare", "Dynamic fare"],
  ["fuelCharge", "Fuel"],
  ["otherCharge", "Other charges"],
  ["gst", "GST"],
  ["cateringCharge", "Catering"],
  ["concession", "Concession", "minus"],
  ["rounding", "Rounding"],
];

const Text = styled("span")(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: theme.spacing(0.375),
  marginTop: theme.spacing(0.25),
  fontSize: "0.75rem",
  fontWeight: 500,
  cursor: "help",
  textDecoration: "underline dotted",
  textUnderlineOffset: 2,
  "&:focus-visible": { outline: "2px solid currentColor", outlineOffset: 2, borderRadius: 4 },
}));

const MoneyIcon = styled(PaymentsOutlinedIcon)({ fontSize: "0.95rem" });

const Panel = styled("div")({ minWidth: "11rem", fontSize: "0.8125rem" });

const Heading = styled("p")(({ theme }) => ({
  margin: theme.spacing(0, 0, 0.75),
  fontWeight: 600,
}));

const Line = styled("p")(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  gap: theme.spacing(3),
  margin: theme.spacing(0.25, 0),
}));

const TotalLine = styled(Line)(({ theme }) => ({
  marginTop: theme.spacing(0.75),
  paddingTop: theme.spacing(0.75),
  borderTop: "1px solid currentColor",
  fontWeight: 700,
}));

const Note = styled("p")({ margin: 0 });

// Shows every charge that has a value, then the total.
function Breakup({ classCode, loading, data, error }) {
  if (error) return <Note>{error}</Note>;
  if (loading || !data) return <Note>Loading fare breakup…</Note>;

  const split = data?.breakdown;
  const lines = split
    ? BREAKUP_LINES.map(([field, label, sign]) => [label, split?.[field], sign])
    : [
        ["Fare", data?.fare],
        ["Catering", data?.cateringCharge],
      ];
  const shown = lines.filter(([, amount]) => Number.isFinite(amount) && amount !== 0);

  return (
    <Panel>
      <Heading>{classCode} fare breakup</Heading>
      {shown.map(([label, amount, sign]) => (
        <Line key={label}>
          <span>{label}</span>
          <span>
            {sign === "minus" ? "−" : ""}
            {formatRupees(amount)}
          </span>
        </Line>
      ))}
      {split ? null : <Note>Itemised split is not available.</Note>}
      <TotalLine>
        <span>Total</span>
        <span>{formatRupees(data?.totalFare)}</span>
      </TotalLine>
    </Panel>
  );
}

// "₹ 1,235" with a money icon. Hovering it loads and shows the itemised fare.
// The breakup is one request to the railway data service, made once per train and class.
export default function FareText({ fare, trainNumber, from, to, date, classCode, quota }) {
  const { load, loading, data, error } = useFareBreakup({
    trainNumber,
    from,
    to,
    date,
    classCode,
    quota,
  });

  return (
    <Tooltip
      placement="top"
      enterDelay={300}
      enterTouchDelay={0}
      leaveTouchDelay={5000}
      onOpen={load}
      title={<Breakup classCode={classCode} loading={loading} data={data} error={error} />}
    >
      <Text tabIndex={0} aria-label={`Fare ${formatRupees(fare)}. Show breakup.`}>
        <MoneyIcon aria-hidden="true" />
        {formatRupees(fare)}
      </Text>
    </Tooltip>
  );
}
