"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import ConfirmationNumberOutlinedIcon from "@mui/icons-material/ConfirmationNumberOutlined";
import DepartureBoardIcon from "@mui/icons-material/DepartureBoard";
import DirectionsTransitIcon from "@mui/icons-material/DirectionsTransit";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import LocationCityOutlinedIcon from "@mui/icons-material/LocationCityOutlined";
import MailOutlineOutlinedIcon from "@mui/icons-material/MailOutlineOutlined";
import PrivacyTipOutlinedIcon from "@mui/icons-material/PrivacyTipOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import SportsEsportsOutlinedIcon from "@mui/icons-material/SportsEsportsOutlined";
import ViewColumnOutlinedIcon from "@mui/icons-material/ViewColumnOutlined";
import Tooltip from "@mui/material/Tooltip";
import { COLORS } from "@/lib/colors";
import { FEATURES } from "@/lib/features";
import {
  Aside,
  DesktopShell,
  DividerLine,
  GroupLabel,
  IconDot,
  List,
  MainColumn,
  PanelCard,
  PanelHeading,
  PanelTop,
  SideLink,
  StickyInner,
  ToggleBtn,
} from "./styles/desktop-sidebar.styles";
import { SidebarToggleIcon } from "./svg";

export { DesktopShell, MainColumn };

const TOOL_ITEMS = [
  { path: "/", label: "Home", icon: HomeOutlinedIcon },
  { path: "/find-a-train", label: "Find a train", icon: SearchOutlinedIcon },
  { path: "/seat-availability", label: "Seat availability", icon: ConfirmationNumberOutlinedIcon },
  ...(FEATURES.pnr
    ? [{ path: "/pnr-status", label: "PNR status", icon: ReceiptLongOutlinedIcon }]
    : []),
  { path: "/live-running-status", label: "Live status", icon: DirectionsTransitIcon },
  { path: "/station-explorer", label: "Station explorer", icon: DepartureBoardIcon },
  { path: "/city-guide", label: "City guide", icon: LocationCityOutlinedIcon },
  { path: "/coach-position", label: "Coach position", icon: ViewColumnOutlinedIcon },
];

const INFO_ITEMS = [
  { path: "/train-game", label: "Train game", icon: SportsEsportsOutlinedIcon },
  { path: "/about-us", label: "About Us", icon: InfoOutlinedIcon },
  { path: "/privacy-policy", label: "Privacy Policy", icon: PrivacyTipOutlinedIcon },
  { path: "/contact-us", label: "Contact Us", icon: MailOutlineOutlinedIcon },
];

export default function DesktopSidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const renderLink = ({ path, label, icon: Icon }) => {
    const active = pathname === path;
    const pageTheme = COLORS.pageThemes[path] ?? COLORS.pageThemes["/"];
    const content = (
      <SideLink
        href={path}
        active={active}
        tone={pageTheme?.tone}
        collapsed={collapsed}
        aria-current={active ? "page" : undefined}
        aria-label={collapsed ? label : undefined}
      >
        <IconDot iconColor={pageTheme?.icon} aria-hidden="true">
          <Icon />
        </IconDot>
        {!collapsed ? <span>{label}</span> : null}
      </SideLink>
    );

    return (
      <li key={path}>
        {collapsed ? (
          <Tooltip title={label} placement="right" arrow>
            {content}
          </Tooltip>
        ) : (
          content
        )}
      </li>
    );
  };

  return (
    <Aside collapsed={collapsed} aria-label="Desktop navigation sidebar">
      <StickyInner>
        <PanelCard aria-label="Rail tools navigation">
          <PanelTop collapsed={collapsed}>
            {!collapsed ? <PanelHeading>Rail tools</PanelHeading> : null}
            <ToggleBtn
              type="button"
              onClick={() => setCollapsed((prev) => !prev)}
              aria-label={collapsed ? "Expand left panel" : "Collapse left panel"}
              title={collapsed ? "Expand left panel" : "Collapse left panel"}
            >
              <SidebarToggleIcon collapsed={collapsed} />
            </ToggleBtn>
          </PanelTop>

          <List>{TOOL_ITEMS.map(renderLink)}</List>

          <DividerLine />

          {!collapsed ? <GroupLabel>Information</GroupLabel> : null}
          <List>{INFO_ITEMS.map(renderLink)}</List>
        </PanelCard>
      </StickyInner>
    </Aside>
  );
}
