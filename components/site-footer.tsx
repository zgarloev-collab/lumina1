import Link from 'next/link'
import { BRAND } from '@/lib/product'

const links = [
  { href: '/', label: 'Home' },
  { href: '/shop', label: 'Shop' },
  { href: '/altay-vs-himalayan-shilajit', label: 'Altay vs Himalayan' },
  { href: '/pages/certificates', label: 'Certificates' },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#1E2522] text-[#F4F6F4]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <p className="font-serif text-base font-semibold tracking-[0.22em] text-[#F4F6F4]">{BRAND}</p>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-xs uppercase tracking-[0.18em] text-[#F4F6F4]/60 transition-colors hover:text-[#D4AF37]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-[1240px] px-5 py-5 text-xs leading-relaxed text-[#F4F6F4]/45 md:px-8">
          *These statements have not been evaluated by the Food and Drug Administration. This product is not intended to
          diagnose, treat, cure, or prevent any disease.
        </p>
      </div>
    </footer>
  )
}
