"use client";

import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import XIcon from "@mui/icons-material/X";
import YouTubeIcon from "@mui/icons-material/YouTube";
import { SOCIAL_LINKS, TEXT } from "@/lib/constants";
import { FEATURES } from "@/lib/features";
import { SECTION } from "@/lib/sections";
import BackToTop from "./back-to-top";
import {
  About,
  Accent,
  Bottom,
  Brand,
  BrandBlock,
  BrandIconWrap,
  ColumnTitle,
  Columns,
  Copyright,
  Disclaimer,
  Footer,
  FooterLink,
  Inner,
  LinkList,
  NavColumn,
  Social,
  SocialLink,
} from "./styles/site-footer.styles";
import { IndiaFlag, TrainLogoMark } from "./svg";
import { useToday } from "./use-today";

const PLAN_LINKS = [
  { href: "/", label: TEXT.nav.home },
  { href: "/find-a-train", label: "Find a train" },
  { href: "/seat-availability", label: "Seat availability" },
  ...(FEATURES.pnr ? [{ href: "/pnr-status", label: "PNR status" }] : []),
  { href: "/city-guide", label: "City guide" },
];

const LIVE_LINKS = [
  { href: "/live-running-status", label: "Live status" },
  { href: "/station-explorer", label: "Station explorer" },
  { href: "/coach-position", label: "Coach position" },
];

const COMPANY_LINKS = [
  { href: "/train-game", label: "Train game" },
  { href: "/about-us", label: "About Us" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Service" },
  { href: "/affiliate-disclosure", label: "Affiliate Disclosure" },
  { href: "/contact-us", label: "Contact Us" },
  { href: `/#${SECTION.faq}`, label: TEXT.nav.faq },
];

const SOCIAL_ICONS = {
  facebook: FacebookIcon,
  x: XIcon,
  instagram: InstagramIcon,
  linkedin: LinkedInIcon,
  youtube: YouTubeIcon,
};

export default function SiteFooter() {
  const year = useToday()?.slice?.(0, 4);

  return (
    <Footer>
      <Inner maxWidth="xl">
        <Columns>
          <BrandBlock>
            <Brand href="/" aria-label={`${TEXT.site.name} ${TEXT.nav.homeLabel}`}>
              <BrandIconWrap aria-hidden="true">
                <TrainLogoMark size={28} />
              </BrandIconWrap>
              <span>
                {TEXT.site.lead} <Accent>{TEXT.site.accent}</Accent>
              </span>
            </Brand>
            <About variant="body2">{TEXT.site.footerAbout}</About>
            <nav aria-label={TEXT.nav.social}>
              <Social>
                {SOCIAL_LINKS?.map?.(({ key, name, href }) => {
                  const Icon = SOCIAL_ICONS[key];
                  return (
                    <li key={key}>
                      <SocialLink
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={name}
                      >
                        <Icon />
                      </SocialLink>
                    </li>
                  );
                })}
              </Social>
            </nav>
          </BrandBlock>

          <NavColumn aria-label="Plan and search">
            <ColumnTitle component="h2">Plan &amp; Search</ColumnTitle>
            <LinkList>
              {PLAN_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <FooterLink href={href}>{label}</FooterLink>
                </li>
              ))}
            </LinkList>
          </NavColumn>

          <NavColumn aria-label="Live and stations">
            <ColumnTitle component="h2">Live &amp; Stations</ColumnTitle>
            <LinkList>
              {LIVE_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <FooterLink href={href}>{label}</FooterLink>
                </li>
              ))}
            </LinkList>
          </NavColumn>

          <NavColumn aria-label="Company and help">
            <ColumnTitle component="h2">Company &amp; Help</ColumnTitle>
            <LinkList>
              {COMPANY_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <FooterLink href={href}>{label}</FooterLink>
                </li>
              ))}
            </LinkList>
          </NavColumn>
        </Columns>

        <Bottom>
          <Disclaimer variant="caption">{TEXT.site.disclaimer}</Disclaimer>
          <Copyright variant="caption">
            <span>
              © {TEXT.site.name}
              {year ? ` ${year}` : ""} · Made in India
            </span>
            <IndiaFlag />
          </Copyright>
        </Bottom>
      </Inner>
      <BackToTop />
    </Footer>
  );
}
