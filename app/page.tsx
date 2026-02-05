import Image from "next/image";

export default function Home() {
  const links = [
    { label: "Instagram", url: "https://instagram.com/riola.id", icon: "📸" },
    { label: "WhatsApp", url: "https://wa.me/628xxxx", icon: "💬" },
    { label: "Shop", url: "https://yourshop.com", icon: "🛍️" },
    { label: "Koleksi", url: "https://collection.com", icon: "👗" },
  ];

  return (
    <main className="min-h-screen bg-black overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-black to-slate-950" />
        <div className="absolute top-1/4 left-1/3 w-80 h-80 bg-amber-900/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-800/10 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center px-4">
        <div className="w-full max-w-sm space-y-6">

          {/* Avatar */}
          <div className="flex justify-center mt-5">
            <div className="
              relative w-32 h-32 rounded-full overflow-hidden
              border-4 border-amber-200/60 shadow-2xl
              hover:shadow-[0_0_40px_rgba(251,191,36,0.35)]
              transition-shadow duration-500
            ">
              <Image
                src="/avatar.jpeg"
                alt="Riola Brand"
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/20 to-transparent pointer-events-none" />
            </div>
          </div>

          {/* Brand Info */}
          <div className="text-center space-y-3">
            <h1 className="text-4xl font-light text-amber-100 tracking-wider">
              Riola.id
            </h1>
            <p className="text-sm text-amber-200/70 font-light">
              Clothing Brand
            </p>
            <div className="flex flex-col items-center gap-1 text-xs text-amber-200/60">
              <span>LOCAL BRAND</span>
              <span>📍 Bandar Lampung</span>
            </div>
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-amber-700/40 to-transparent" />

          {/* Description */}
          <p className="text-center text-sm text-amber-100/50 font-light leading-relaxed">
            Koleksi fashion lokal dengan desain berkualitas tinggi untuk gaya hidup modern Anda
          </p>

          {/* Grid Links */}
          <div className="grid grid-cols-2 gap-3">
            {links.map((link, index) => (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative"
              >
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-amber-800/40 to-amber-900/40 opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-300" />
                <div className="
                  relative rounded-lg border border-amber-700/40
                  bg-amber-950/30 backdrop-blur-sm
                  p-4 flex flex-col items-center gap-2
                  transition-all duration-300 ease-out
                  hover:bg-amber-900/50 hover:border-amber-600/60 hover:scale-[1.03]
                  active:scale-95 active:translate-y-[1px]
                  hover:shadow-[0_0_20px_rgba(251,191,36,0.25)]
                ">
                  <span className="text-2xl">{link.icon}</span>
                  <span className="text-xs font-light text-amber-100 uppercase tracking-wider">
                    {link.label}
                  </span>
                </div>
              </a>
            ))}
          </div>

          {/* Full Width Links */}
          <div className="space-y-2">
            {[links[0], links[2]].map((link, index) => (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-amber-900/30 to-amber-800/30 rounded-lg opacity-0 group-hover:opacity-100 blur transition-opacity duration-300" />
                <div className="
                  relative rounded-lg border border-amber-700/40
                  bg-amber-950/20 backdrop-blur-sm
                  px-4 py-2.5 text-center font-light text-amber-100 text-sm
                  uppercase tracking-wider
                  transition-all duration-300 ease-out
                  hover:bg-amber-900/40 hover:scale-[1.02]
                  active:scale-95
                  hover:shadow-[0_0_18px_rgba(251,191,36,0.2)]
                ">
                  {link.label}
                </div>
              </a>
            ))}
          </div>

          {/* CTA */}
          <button className="group relative w-full mt-4 active:scale-95 transition-transform duration-200">
            <div className="absolute inset-0 bg-gradient-to-r from-amber-800 via-amber-700 to-amber-900 rounded-lg blur opacity-50 group-hover:opacity-80 transition duration-300" />
            <div className="
              relative rounded-lg bg-gradient-to-r from-amber-800 to-amber-900
              hover:from-amber-700 hover:to-amber-800
              px-4 py-3 text-white font-semibold text-sm
              uppercase tracking-wider
              transition-all duration-300
              hover:shadow-[0_0_25px_rgba(251,191,36,0.4)]
            ">
              Shop Collection
            </div>
          </button>

          {/* Footer */}
          <div className="pt-4 border-t border-amber-800/20 text-center space-y-2">
            <p className="text-xs text-amber-200/40 tracking-widest">
              © {new Date().getFullYear()} RIOLA.ID
            </p>
            <p className="text-xs text-amber-200/30 font-light">
              Crafted with care for fashion lovers
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
