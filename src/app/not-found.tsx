import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[65vh] flex-col items-center justify-center bg-[#F7F5F0] px-4 py-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E87524]">
        404 · Page Not Found
      </p>
      <h1 className="mt-3 font-serif text-4xl text-[#242424] sm:text-5xl">
        We Couldn&apos;t Find That Page
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#5C5954]">
        The piece or page you are looking for may have moved. Explore our full
        furniture catalogue or visit our Midnapore showroom.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 rounded-lg bg-[#E87524] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white"
        >
          Browse Catalogue
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/"
          className="rounded-lg border border-[#242424] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#242424]"
        >
          Back Home
        </Link>
      </div>
    </div>
  );
}
