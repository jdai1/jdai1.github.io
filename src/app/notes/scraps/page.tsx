import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Scraps",
  robots: {
    index: false,
    follow: false,
  },
};

export default function Scraps() {
  return (
    <div className="p-4">
      <h2 className="section-title mb-2">Scraps</h2>
      <div className="text-text-primary">
        <div className="space-y-6">
          <div className="flex items-center">
            <span className="w-20 text-sm text-gray-500">10/4/2026</span>
            <span className="mx-3 text-gray-400">|</span>
            <Link
              href="/notes/scraps/oneyearatramp"
              className="text-gray-900 hover:underline"
            >
              One year at Ramp
            </Link>
          </div>
          <div className="flex items-center">
            <span className="w-20 text-sm text-gray-500">6/13/2026</span>
            <span className="mx-3 text-gray-400">|</span>
            <Link
              href="/notes/scraps/stupid-questions"
              className="text-gray-900 hover:underline"
            >
              Stupid questions and mental models
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
