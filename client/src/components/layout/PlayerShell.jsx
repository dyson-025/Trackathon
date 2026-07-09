import { useState } from "react";
import BackgroundGlow from "../common/BackgroundGlow";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";

export default function PlayerShell({
  children,
  title = "Now Playing",
  showBack = true,
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div
      className="
        min-h-screen
        lg:fixed lg:inset-0
        bg-[#030005]
        text-white
        lg:overflow-hidden
      "
    >
      <BackgroundGlow />

      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      <main
        className="
          relative z-10
          w-full
          max-w-[1600px]
          mx-auto
          flex
          flex-col
          min-h-screen
          lg:h-full
        "
      >
        <TopBar
          title={title}
          showBack={showBack}
          onMenuClick={() => setIsSidebarOpen((prev) => !prev)}
        />

        <div
          className="
            flex-1
            overflow-visible
            lg:overflow-hidden
            min-h-0
          "
        >
          {children}
        </div>
      </main>
    </div>
  );
}
