import { styled } from "@mui/material/styles";
import { TEXT } from "@/lib/constants";

const Tag = styled("span")(({ theme }) => ({
  display: "inline-block",
  padding: theme.spacing(0.125, 0.75),
  borderRadius: 999,
  fontSize: "0.75rem",
  fontWeight: 600,
  whiteSpace: "nowrap",
  backgroundColor: theme.vars.palette.tone.express.bg,
  color: theme.vars.palette.tone.express.fg,
}));

// "Platform 3" as a small cyan pill. Used wherever a platform is shown, so it looks the same everywhere.
// Renders nothing when there is no platform.
export default function PlatformTag({ platform, className }) {
  if (!platform) return null;

  return (
    <Tag className={className}>
      {TEXT.results.stationBoard.platform} {platform}
    </Tag>
  );
}
