"use client";
import Link from "next/link";
export default function ErrorPage({reset}: {error: Error & {digest?: string}; reset: () => void}) {
 return <main className="mx-auto max-w-lg space-y-5 px-5 py-20"><h1 className="text-3xl font-bold">Something went wrong</h1><p>Try again. Your browser-local demonstration records have not been intentionally cleared.</p><button className="rounded-xl bg-primary px-5 py-3 text-white" onClick={reset}>Try again</button><Link href="/" className="ml-4 text-primary underline">Return home</Link></main>;
}
