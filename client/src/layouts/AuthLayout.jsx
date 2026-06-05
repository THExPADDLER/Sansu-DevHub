import { Outlet } from "react-router";
import { ThemeToggle } from "../components/local/ThemeToggle";
import DevHubScene from "../components/local/DevHubScene";

const AuthLayout = () => {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#f5f7fb] px-4 py-12 transition-colors duration-200 dark:bg-[#050711]">
      <DevHubScene />
      <div className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.78),rgba(245,247,251,0.94))] dark:bg-[linear-gradient(180deg,rgba(5,7,17,0.72),rgba(5,7,17,0.96))]" />

      <div className="absolute right-6 top-6 z-10">
        <ThemeToggle />
      </div>

      <div className="relative z-10 w-full max-w-md space-y-8">
        <Outlet />
      </div>
    </div>
  );
};

export default AuthLayout;
