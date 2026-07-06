export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-center sm:flex-row sm:px-6 lg:px-8">
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} StayFinder. Built with Demo Hotels API.
        </p>
        <p className="text-xs text-slate-400">
          Data source: demohotelsapi.pythonanywhere.com
        </p>
      </div>
    </footer>
  )
}
