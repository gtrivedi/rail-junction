import LiveStatusCard from "@/app/components/live-status-card";
import ToolPage from "@/app/components/tool-page";
import { PAGES } from "@/lib/pages";
import { isLiveConfigured } from "@/lib/providers";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata(PAGES.liveStatus);

// The key is only readable on the server, so the page passes just a yes/no to the screen.
export default function Page() {
  return (
    <ToolPage page={PAGES.liveStatus} configured={isLiveConfigured()}>
      <LiveStatusCard />
    </ToolPage>
  );
}
