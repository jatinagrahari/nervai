import { Link } from "react-router-dom";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0d0d0f] text-gray-200">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-4">
          <Link to="/" className="text-lg font-semibold text-white">
            Nerv AI
          </Link>
          <Link to="/" className="text-sm text-gray-400 hover:text-white">
            Home
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 py-14 sm:py-20">
        <h1 className="text-3xl font-semibold text-white sm:text-4xl">About Nerv AI</h1>

        <section className="mt-10">
          <h2 className="text-xl font-medium text-white">What it is</h2>
          <p className="mt-3 leading-relaxed text-gray-400">
            Placeholder: Nerv AI is a chat app that keeps your saved instructions active for the whole
            conversation. Replace this text with your own description.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-xl font-medium text-white">Why it exists</h2>
          <p className="mt-3 leading-relaxed text-gray-400">
            Placeholder: in long chats, AI models often forget the rules you gave them at the start, and
            repeating them wastes tokens. Nerv AI was built to fix both problems. Replace this text with your
            own story.
          </p>
        </section>
      </main>
    </div>
  );
}
