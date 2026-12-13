import type { ReactNode } from "react";

interface PhoneFrameProps {
  children: ReactNode;
}

export function PhoneFrame({ children }: PhoneFrameProps) {
  return (
    <div className="min-h-dvh w-full bg-gradient-to-br from-[#1d0c1c] via-[#2e132c] to-[#130712] min-[500px]:flex min-[500px]:items-center min-[500px]:justify-center min-[500px]:p-6">
      <div className="relative flex min-h-dvh w-full flex-col overflow-x-hidden overflow-y-auto bg-blush text-plum min-[500px]:h-[780px] min-[500px]:max-h-[calc(100dvh-3rem)] min-[500px]:min-h-0 min-[500px]:w-[390px] min-[500px]:rounded-[44px] min-[500px]:border-[10px] min-[500px]:border-[#180a17] min-[500px]:shadow-2xl">
        {children}
      </div>
    </div>
  );
}
