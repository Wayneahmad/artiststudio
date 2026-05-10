import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-[min(88rem,calc(100%-2.5rem))] px-5 sm:px-8 lg:px-12 ${className}`}
    >
      {children}
    </div>
  );
}
