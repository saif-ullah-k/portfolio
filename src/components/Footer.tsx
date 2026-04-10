export default function Footer() {
  return (
    <footer className="border-t border-[--border] py-8">
      <div className="mx-auto max-w-7xl px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-[--text-dim]">&copy; {new Date().getFullYear()} Saifullah. All rights reserved.</p>
        <div className="flex gap-6">
          {["GitHub", "LinkedIn", "Twitter"].map((s) => (
            <a key={s} href="#" className="text-sm text-[--text-dim] hover:text-primary transition-colors" data-hover>{s}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
