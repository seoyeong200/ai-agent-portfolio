export default function Footer() {
  return (
    <footer className="py-8 border-t border-slate-100">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-slate-400">
          © 2026 김서영. All rights reserved.
        </p>
        <p className="text-xs text-slate-300">
          Built with Next.js & Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
