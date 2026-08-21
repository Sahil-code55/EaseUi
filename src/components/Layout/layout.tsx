import React from "react";
import { cn } from "@/libs/utils";

interface LayoutProps {
  children: React.ReactNode;
  className?: string;
}

interface LayoutSectionProps {
  children?: React.ReactNode;
  className?: string;
}

const Layout = ({ children, className }: LayoutProps) => {
  return (
    <div
      className={cn(
        "min-h-screen w-full px-6 py-8",
        className
      )}
    >
      {children}
    </div>
  );
};

const Header = ({
  children,
  className,
}: LayoutSectionProps) => {
  return (
    <header
      className={cn(
        "w-full border-b border-gray-200 px-6 py-4",
        className
      )}
    >
      {children}
    </header>
  );
};

const Body = ({
  children,
  className,
}: LayoutSectionProps) => {
  return (
    <div
      className={cn(
        "flex w-full",
        className
      )}
    >
      {children}
    </div>
  );
};

const Sidebar = ({
  children,
  className,
}: LayoutSectionProps) => {
  return (
    <aside
      className={cn(
        "w-64 shrink-0 border-r border-gray-200 p-6",
        className
      )}
    >
      {children}
    </aside>
  );
};

const Main = ({
  children,
  className,
}: LayoutSectionProps) => {
  return (
    <main
      className={cn(
        "min-w-0 flex-1 p-6",
        className
      )}
    >
      {children}
    </main>
  );
};

Layout.Header = Header;
Layout.Body = Body;
Layout.Sidebar = Sidebar;
Layout.Main = Main;

export default Layout;