import { useState } from "react";
import BackgroundGlow from "./BackgroundGlow";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";

export default function AppShell({ children, title, showBack = true }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#030005] text-white relative overflow-hidden">
      <BackgroundGlow />

      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      <main className="relative z-10 min-h-screen max-w-[1600px] mx-auto">
        <TopBar
          title={title}
          showBack={showBack}
          onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}
        />

        {children}
      </main>
    </div>
  );
}
