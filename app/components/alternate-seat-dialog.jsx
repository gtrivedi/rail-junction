"use client";

import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import CloseIcon from "@mui/icons-material/Close";
import DirectionsBusFilledOutlinedIcon from "@mui/icons-material/DirectionsBusFilledOutlined";
import DirectionsTransitIcon from "@mui/icons-material/DirectionsTransit";
import FlightOutlinedIcon from "@mui/icons-material/FlightOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import LightbulbOutlinedIcon from "@mui/icons-material/LightbulbOutlined";
import TrainOutlinedIcon from "@mui/icons-material/TrainOutlined";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import { getAlternativeTravelAffiliates } from "@/lib/affiliates";
import { COLORS } from "@/lib/colors";
import { FEATURES } from "@/lib/features";
import { formatRupees, getClassName } from "@/lib/format";
import AffiliateLink from "./affiliate-link";

const HeaderBand = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: theme.spacing(1.5),
  padding: theme.spacing(2, 2, 1.75),
  background: `linear-gradient(135deg, ${theme.vars.palette.surface.emerald.bg} 0%, ${theme.vars.palette.background.paper} 100%)`,
  borderBottom: `1px solid ${theme.vars.palette.surface.emerald.border}`,
  [theme.breakpoints.up("sm")]: {
    padding: theme.spacing(2.5, 3, 2),
  },
}));

const TitleGroup = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "flex-start",
  minWidth: 0,
  gap: theme.spacing(1.25),
}));

const TitleBlock = styled("div")({
  minWidth: 0,
});

const IconBadge = styled("span")(({ theme }) => ({
  display: "inline-grid",
  placeItems: "center",
  flexShrink: 0,
  width: 42,
  height: 42,
  borderRadius: 12,
  backgroundColor: theme.vars.palette.surface.emerald.accent,
  color: COLORS.common.white,
  boxShadow: `0 6px 14px -6px ${COLORS.shadows.alternateSeatIconGlow}`,
}));

const TrainPill = styled("span")(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: theme.spacing(0.75),
  marginTop: theme.spacing(0.6),
  padding: theme.spacing(0.25, 1),
  borderRadius: 999,
  backgroundColor: theme.vars.palette.background.paper,
  border: `1px solid ${theme.vars.palette.surface.emerald.border}`,
  fontSize: "0.8rem",
  fontWeight: 700,
  color: theme.vars.palette.text.primary,
}));

const BodyPad = styled(DialogContent)(({ theme }) => ({
  padding: theme.spacing(2),
  [theme.breakpoints.up("sm")]: {
    padding: theme.spacing(2.5, 3, 3),
  },
}));

const RouteTimeline = styled("div")(({ theme }) => ({
  position: "relative",
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: theme.spacing(1.5),
  padding: theme.spacing(1.75),
  borderRadius: 16,
  backgroundColor: theme.vars.palette.surface.emerald.bg,
  border: `1px solid ${theme.vars.palette.surface.emerald.border}`,
  [theme.breakpoints.up("sm")]: {
    gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
    gap: theme.spacing(1.5),
    padding: theme.spacing(2.25, 2),
    "&::before": {
      content: '""',
      position: "absolute",
      top: 52,
      left: "14%",
      right: "14%",
      height: 2,
      backgroundImage: `repeating-linear-gradient(90deg, ${theme.vars.palette.surface.emerald.border} 0 8px, transparent 8px 14px)`,
      pointerEvents: "none",
    },
  },
}));

const StopCol = styled("div")(({ theme }) => ({
  position: "relative",
  zIndex: 1,
  display: "grid",
  justifyItems: "center",
  alignContent: "start",
  textAlign: "center",
  minWidth: 0,
  gap: theme.spacing(0.45),
}));

const StopRole = styled("span")(({ theme }) => ({
  padding: theme.spacing(0.2, 0.85),
  borderRadius: 999,
  backgroundColor: theme.vars.palette.background.paper,
  border: `1px solid ${theme.vars.palette.surface.emerald.border}`,
  fontSize: "0.7rem",
  fontWeight: 800,
  letterSpacing: "0.03em",
  textTransform: "uppercase",
  color: theme.vars.palette.surface.emerald.accent,
}));

const StopNode = styled("span")(({ theme }) => ({
  display: "inline-grid",
  placeItems: "center",
  width: 30,
  height: 30,
  borderRadius: "50%",
  backgroundColor: theme.vars.palette.background.paper,
  border: `2px solid ${theme.vars.palette.surface.emerald.accent}`,
  color: theme.vars.palette.surface.emerald.accent,
  margin: theme.spacing(0.25, 0),
}));

const SummaryCard = styled("div")(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  gap: theme.spacing(1.5),
  marginTop: theme.spacing(2),
  padding: theme.spacing(1.75, 2),
  borderRadius: 16,
  border: `1px solid ${theme.vars.palette.surface.emerald.border}`,
  backgroundColor: theme.vars.palette.background.paper,
  boxShadow: `0 8px 20px -14px ${COLORS.shadows.chipHover}`,
}));

const SeatMeta = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: theme.spacing(0.4),
}));

const AvlPill = styled("span")(({ theme }) => ({
  display: "inline-flex",
  alignItems: "center",
  gap: theme.spacing(0.5),
  fontSize: "0.84rem",
  fontWeight: 800,
  color: theme.vars.palette.surface.emerald.accent,
  "& svg": { fontSize: 16 },
}));

const FareChip = styled("div")(({ theme }) => ({
  padding: theme.spacing(1, 1.75),
  borderRadius: 12,
  backgroundColor: theme.vars.palette.surface.emerald.accent,
  color: COLORS.common.white,
  textAlign: "right",
}));

const TipBox = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "flex-start",
  gap: theme.spacing(1),
  marginTop: theme.spacing(2),
  padding: theme.spacing(1.35, 1.6),
  borderRadius: 12,
  backgroundColor: theme.vars.palette.action.hover,
  border: `1px solid ${theme.vars.palette.divider}`,
  fontSize: "0.83rem",
  lineHeight: 1.55,
  color: theme.vars.palette.text.secondary,
  "& svg": {
    fontSize: 18,
    flexShrink: 0,
    marginTop: 2,
    color: theme.vars.palette.surface.emerald.accent,
  },
}));

const Accent = styled("strong")(({ theme }) => ({
  color: theme.vars.palette.surface.emerald.accent,
}));

const LoadingBox = styled("div")(({ theme }) => ({
  display: "grid",
  justifyItems: "center",
  gap: theme.spacing(1.5),
  padding: theme.spacing(4, 2),
  textAlign: "center",
}));

const formatStation = (name) =>
  String(name ?? "")
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());

export default function AlternateSeatDialog({
  open,
  onClose,
  loading,
  error,
  data,
  trainNumber,
  trainName,
  dateLabel,
  classCode,
  fromCode,
  toCode,
}) {
  const travelPartners = FEATURES.affiliates
    ? getAlternativeTravelAffiliates({ fromCode, toCode })
    : [];
  const stops = data?.found
    ? [
        { role: "Book From", stop: data.bookFrom, icon: DirectionsTransitIcon },
        { role: "Board At", stop: data.boarding, icon: TrainOutlinedIcon },
        { role: "Deboard At", stop: data.deboarding, icon: TrainOutlinedIcon },
        { role: "Book Upto", stop: data.bookUpto, icon: DirectionsTransitIcon },
      ]
    : [];

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            borderRadius: { xs: 3, sm: 4 },
            m: { xs: 1.25, sm: 4 },
            width: { xs: "calc(100% - 20px)", sm: "100%" },
            maxHeight: { xs: "calc(100% - 20px)", sm: "calc(100% - 64px)" },
            overflow: "hidden",
          },
        },
      }}
    >
      <HeaderBand>
        <TitleGroup>
          <IconBadge aria-hidden="true">
            <LightbulbOutlinedIcon fontSize="small" />
          </IconBadge>
          <TitleBlock>
            <Typography
              variant="h6"
              fontWeight={800}
              color="text.primary"
              sx={{ fontSize: { xs: "1.02rem", sm: "1.18rem" }, lineHeight: 1.25 }}
            >
              Confirmed Alternate Seat Option
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.25 }}>
              Same train · Book from an earlier or wider station to get a confirmed berth
            </Typography>
            <TrainPill>
              {dateLabel ? `${dateLabel} · ` : ""}
              {trainNumber} {trainName}
            </TrainPill>
          </TitleBlock>
        </TitleGroup>
        <IconButton aria-label="Close dialog" onClick={onClose} size="small" sx={{ flexShrink: 0 }}>
          <CloseIcon />
        </IconButton>
      </HeaderBand>

      <BodyPad>
        {loading ? (
          <LoadingBox>
            <CircularProgress size={32} color="success" />
            <Typography variant="body2" color="text.secondary">
              Checking confirmed seats from wider stations on train {trainNumber}…
            </Typography>
          </LoadingBox>
        ) : error ? (
          <Alert severity="error">{error}</Alert>
        ) : data && !data.found ? (
          <Stack spacing={1.5}>
            <Alert severity="info">
              {data.reason || "No confirmed alternate seat was found on this train for this class."}
            </Alert>
            {travelPartners.length > 0 ? (
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap justifyContent="flex-end">
                <Typography
                  variant="caption"
                  fontWeight={700}
                  color="text.secondary"
                  sx={{ alignSelf: "center", mr: "auto" }}
                >
                  Ad · Partner links
                </Typography>
                {travelPartners.map((partner) => {
                  const isFlight = partner?.type === "flight";
                  const PartnerIcon = isFlight
                    ? FlightOutlinedIcon
                    : DirectionsBusFilledOutlinedIcon;
                  const partnerColors = isFlight
                    ? COLORS.affiliatePartners.flight
                    : COLORS.affiliatePartners.bus;
                  const accent = partnerColors.accent;
                  const bg = partnerColors.background;
                  const border = partnerColors.border;
                  return (
                    <AffiliateLink
                      key={partner?.id}
                      as={Button}
                      href={partner?.href}
                      partnerId={partner?.id}
                      category={partner?.categoryKey}
                      placement="alternate-seat-dialog"
                      stationCode={fromCode}
                      trainNumber={trainNumber}
                      variant="outlined"
                      size="small"
                      startIcon={<PartnerIcon fontSize="small" />}
                      sx={{
                        textTransform: "none",
                        textDecoration: "none",
                        fontWeight: 700,
                        borderRadius: 2,
                        color: accent,
                        backgroundColor: bg,
                        borderColor: border,
                      }}
                    >
                      {partner?.label}
                    </AffiliateLink>
                  );
                })}
              </Stack>
            ) : null}
          </Stack>
        ) : data?.found ? (
          <>
            <RouteTimeline>
              {stops.map(({ role, stop, icon: Icon }) => (
                <StopCol key={role}>
                  <StopRole>{role}</StopRole>
                  <StopNode aria-hidden="true">
                    <Icon sx={{ fontSize: 16 }} />
                  </StopNode>
                  <Typography
                    variant="body2"
                    fontWeight={800}
                    color="text.primary"
                    sx={{ lineHeight: 1.25, overflowWrap: "anywhere", maxWidth: "100%" }}
                  >
                    {formatStation(stop?.name) || stop?.code}
                  </Typography>
                  <Typography
                    variant="caption"
                    fontWeight={700}
                    sx={(theme) => ({
                      color: theme.vars.palette.surface.emerald.accent,
                      overflowWrap: "anywhere",
                    })}
                  >
                    {stop?.code}
                    {stop?.time ? ` · ${stop.time}` : ""}
                  </Typography>
                </StopCol>
              ))}
            </RouteTimeline>

            <SummaryCard>
              <SeatMeta>
                <Typography variant="subtitle2" fontWeight={800} color="text.primary">
                  {classCode} — {getClassName(classCode)}
                </Typography>
                <AvlPill>
                  <CheckCircleRoundedIcon aria-hidden="true" />
                  <span>{data.detail} · Confirmed Available</span>
                </AvlPill>
              </SeatMeta>

              {Number.isFinite(data.fare) ? (
                <FareChip>
                  <Typography variant="caption" sx={{ display: "block", opacity: 0.9, lineHeight: 1.1 }}>
                    Total Ticket Fare
                  </Typography>
                  <Typography variant="subtitle1" fontWeight={800} sx={{ lineHeight: 1.25 }}>
                    {formatRupees(data.fare)}
                  </Typography>
                </FareChip>
              ) : null}
            </SummaryCard>

            <TipBox>
              <InfoOutlinedIcon aria-hidden="true" />
              <div>
                <strong>How to book:</strong> On IRCTC, book your ticket from{" "}
                <Accent>{data.bookFrom?.code}</Accent> to <Accent>{data.bookUpto?.code}</Accent> and
                select <Accent>{data.boarding?.code}</Accent> as your <strong>Boarding Point</strong>{" "}
                before payment.
              </div>
            </TipBox>
          </>
        ) : null}
      </BodyPad>
    </Dialog>
  );
}
