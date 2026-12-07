import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFoundPage() {
  return (
    <section className="py-28 bg-ivory-50">
      <div className="mx-auto max-w-2xl px-4 text-center space-y-5">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-600">
          Error 404 • Page Not Found
        </p>
        <h1 className="font-serif text-4xl font-bold text-navy-950 sm:text-5xl">
          The requested page could not be located.
        </h1>
        <p className="text-sm leading-relaxed text-slate-600">
          The URL may have changed or the document may no longer be published.
          Use the navigation bar above or return directly to our homepage.
        </p>
        <div className="pt-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-sm bg-navy-950 px-6 py-3 text-sm font-semibold text-white hover:bg-navy-800"
          >
            <ArrowLeft className="h-4 w-4 text-gold-400" />
            <span>Return to Homepage</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
