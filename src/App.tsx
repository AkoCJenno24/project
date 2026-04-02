import Page from "./app/dashboard/page";
import { TooltipProvider } from "@/components/ui/tooltip";

export default function App() {
  return (
    <TooltipProvider>
      <Page />
    </TooltipProvider>
  );
}
