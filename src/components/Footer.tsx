import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="relative py-16 px-4 bg-[#ADD8E6] overflow-hidden">
      <div
        className="absolute top-8 left-[10%] w-24 h-24 opacity-[0.25] pointer-events-none rotate-12"
        style={{
          backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          filter: 'hue-rotate(90deg) saturate(2)',
        }}
      />

      <div
        className="absolute bottom-12 right-[20%] w-28 h-28 opacity-[0.25] pointer-events-none -rotate-45"
        style={{
          backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          filter: 'hue-rotate(90deg) saturate(2)',
        }}
      />

      <div
        className="absolute top-1/2 right-[5%] w-20 h-20 opacity-[0.25] pointer-events-none rotate-90"
        style={{
          backgroundImage: 'url(/—pngtree—autumn_golden_yellow_ginkgo_leaves_5615785.png)',
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          filter: 'hue-rotate(90deg) saturate(2)',
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <img
          src="/chatgpt_image_dec_14,_2025,_07_46_24_pm.png"
          alt="Yoga Mit Peter Logo"
          className="h-48 w-48 absolute bottom-0 left-0 hidden md:block"
          style={{ backgroundColor: '#ADD8E6' }}
        />
        <div className="flex flex-col gap-8 pt-8">
          <div className="text-center">
            <h3 className="text-xl font-medium text-[#1E3A5F] mb-6">
              Powered by Royal Yoga Moves
            </h3>

            <div className="flex justify-center gap-6 mb-4">
              <Link
                to="/impressum"
                className="text-sm text-[#1E3A5F] hover:text-[#2a4f7f] transition-colors duration-300 underline"
              >
                Impressum
              </Link>
              <Link
                to="/agb"
                className="text-sm text-[#1E3A5F] hover:text-[#2a4f7f] transition-colors duration-300 underline"
              >
                AGB
              </Link>
              <Link
                to="/datenschutz"
                className="text-sm text-[#1E3A5F] hover:text-[#2a4f7f] transition-colors duration-300 underline"
              >
                Datenschutz
              </Link>
            </div>

            <p className="text-xs text-[#1E3A5F]">© 2025 Peter Pfaffenbauer</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
