import Link from "next/link";
import type React from "react";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-secondary">
      <div className="w-full max-w-md p-4">
        <div className="mb-6 text-center">
            <Link href="/" className="flex items-center justify-center gap-2 font-bold">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className="h-8 w-8 text-primary">
                <rect width="256" height="256" fill="none"></rect>
                <path d="M139.7,176.3,128,224,96,184V160" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="16"></path>
                <path d="M192,160h24a8,8,0,0,0,8-8V88a8,8,0,0,0-8-8H184" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="16"></path>
                <path d="M151.7,137.9,192,112l-40-24-40,24,40.3,25.9A8,8,0,0,0,151.7,137.9Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="16"></path>
                <path d="M96,160,55.7,134.1a8,8,0,0,1,0-12.2L96,96l40.3,25.9a8,8,0,0,1,0,12.2L96,160Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="16"></path>
                <line x1="32" y1="112" x2="64" y2="112" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="16"></line>
              </svg>
              <span className="text-2xl text-foreground">EngiCollab</span>
            </Link>
        </div>
        {children}
      </div>
    </div>
  );
}
