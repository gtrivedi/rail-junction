import FindTrainCard from "@/app/components/find-train-card";
import ToolPage from "@/app/components/tool-page";
import { PAGES } from "@/lib/pages";
import { isLiveConfigured } from "@/lib/providers";
import { buildMetadata } from "@/lib/seo";

export const generateMetadata = () => buildMetadata(PAGES.findTrain);

export default function Page() {
  return (
    <ToolPage page={PAGES.findTrain} configured={isLiveConfigured()}>
      <FindTrainCard />
    </ToolPage>
  );
}
