import { Outlet } from "react-router";
import Navbar from "../components/local/Navbar";
import GlobalOnboardingModal from "../components/local/GlobalOnboardingModal";
import DevHubScene from "../components/local/DevHubScene";
import CommandDock from "../components/local/CommandDock";

const RootLayout = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f5f7fb] text-slate-950 transition-colors duration-200 dark:bg-[#050711] dark:text-slate-50">
      <DevHubScene />
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_20%_10%,rgba(45,212,191,0.16),transparent_28%),radial-gradient(circle_at_85%_0%,rgba(251,191,36,0.14),transparent_24%),linear-gradient(180deg,rgba(255,255,255,0.76),rgba(245,247,251,0.94))] dark:bg-[radial-gradient(circle_at_20%_10%,rgba(20,184,166,0.18),transparent_28%),radial-gradient(circle_at_88%_0%,rgba(244,63,94,0.16),transparent_24%),linear-gradient(180deg,rgba(5,7,17,0.72),rgba(5,7,17,0.96))]" />
      <div className="relative z-10 flex min-h-screen flex-col">
      <Navbar />
      <GlobalOnboardingModal/>
      <main className="flex-1 container mx-auto px-4 py-6 pb-24">
        <Outlet />
      </main>
      <CommandDock />
      </div>
    </div>
  );
};

export default RootLayout;
