"use client";

import { TEXT } from "@/lib/constants";
import Alert from "@mui/material/Alert";
import { styled } from "@mui/material/styles";

const Notice = styled(Alert)(({ theme }) => ({
  maxWidth: 768,
  margin: theme.spacing(0, "auto", 3),
  justifyContent: "center",
  textAlign: "center",
}));

const Strong = styled("strong")({ fontWeight: 600 });

// Shown only while the data key is missing from .env.local.
export default function KeyNotice({ configured }) {
  if (configured) return null;
  return (
    <Notice severity="warning" icon={false}>
      {TEXT.site.keyNoticeLead} <Strong>{TEXT.site.keyEnv}</Strong> to{" "}
      <Strong>{TEXT.site.keyFile}</Strong>, {TEXT.site.keyNoticeEnd}
    </Notice>
  );
}
