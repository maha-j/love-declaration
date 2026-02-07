import { useEffect, useRef, useState } from 'react';
import { Heart } from 'lucide-react';

/**
 * Design Philosophy: Minimalist Poetic Modernity
 * - Generous whitespace as narrative element
 * - Large, breathing typography
 * - Soft, contemplative transitions
 * - Intentional asymmetry for visual tension
 * 
 * Color Palette:
 * - Primary: Rose poudré (#E8B4C8)
 * - Background: Off-white chaud (#FAFAF8)
 * - Text: Noir profond (#1A1A1A)
 * - Accents: Rose taupe (#D4A5A5)
 */

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [revealedSections, setRevealedSections] = useState<Set<number>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const index = parseInt(entry.target.getAttribute('data-section') || '0');
          setRevealedSections((prev) => new Set(Array.from(prev).concat(index)));
        }
      });
    }, { threshold: 0.3 });

    const sections = document.querySelectorAll('[data-section]');
    sections.forEach((section) => observerRef.current?.observe(section));

    return () => observerRef.current?.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isRevealed = (index: number) => revealedSections.has(index);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm' : 'bg-transparent'}`}>
        <div className="container flex items-center justify-between py-6">
          <div className="flex items-center gap-2">
            <Heart className="w-6 h-6 text-primary" fill="currentColor" />
            <span className="font-playfair text-xl font-bold text-foreground">Adama</span>
          </div>
          <div className="text-sm text-muted-foreground">Pour toi</div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background image */}
        <div 
          className="absolute inset-0 opacity-40 z-0"
          style={{
            backgroundImage: 'url(https://private-us-east-1.manuscdn.com/sessionFile/Q7zysY56GCPQHQNtinWnr3/sandbox/9xWt7Aw7VEX6t2k2TfyoKI-img-1_1770485568000_na1fn_aGVyby1iYWNrZ3JvdW5k.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvUTd6eXNZNTZHQ1BRSFFOdGluV25yMy9zYW5kYm94Lzl4V3Q3QXc3VkVYNnQyazJUZnlvS0ktaW1nLTFfMTc3MDQ4NTU2ODAwMF9uYTFmbl9hR1Z5YnkxaVlXTnJaM0p2ZFc1ay5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=PrI96Eyy0bMwDiCWyTSJJL7vQoWDMci0kBRY4TKzdmsy2ks1V1XP6MMn7jLIST-zGt4ta4Pr~8o1tq5ykCO4xVt4d0JSJNRywofqZG9wpsFDRsYCRFBqTIXNE9HX79S14kLnYu5uNgGe7gh7LJkLoYV7~XhdETmVDzizwsQ6HwN0nQtjHJjutlq4gdejbM5e0i9E5D5APXoreQcaWrT5tmA9T5g3jhhw4quUmCMuzzZ0uVTc0hxOHq~FHmJmWR0FS12eHH6IjeVGEO81JNEHJ6ZvaBos~CscdJVU3K9TFRK8bghr~huBCZd8QQEXDsiN4Dune6tlAlZDwEH4bRPHlg__)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />

        <div className="container relative z-10 text-center px-4 md:px-8">
          <div className="space-y-8 animate-fade-in-up">
            {/* Decorative hearts */}
            <div className="flex justify-center gap-4 mb-8">
              <Heart className="w-6 h-6 text-primary/40 animate-float" style={{ animationDelay: '0s' }} />
              <Heart className="w-8 h-8 text-primary/60 animate-float" style={{ animationDelay: '0.5s' }} />
              <Heart className="w-6 h-6 text-primary/40 animate-float" style={{ animationDelay: '1s' }} />
            </div>

            <h1 className="font-playfair text-5xl md:text-7xl font-bold text-foreground leading-tight">
              Adama
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Il y a des moments dans la vie où les mots ne suffisent pas. Celui-ci en est un.
            </p>

            <div className="pt-8">
              <button
                onClick={() => document.getElementById('declaration')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-full hover:shadow-lg transition-all duration-500 hover:scale-105 font-medium"
              >
                Découvrir <Heart className="w-4 h-4" fill="currentColor" />
              </button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="text-center text-muted-foreground text-sm">
            <p>Scroll pour continuer</p>
            <svg className="w-5 h-5 mx-auto mt-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </section>

      {/* Decorative divider */}
      <div className="h-32 flex items-center justify-center">
        <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      </div>

      {/* Declaration Section */}
      <section id="declaration" className="relative py-24 md:py-32" data-section="1">
        <div className="container max-w-3xl mx-auto px-4 md:px-8">
          <div className={`space-y-12 transition-all duration-1000 ${isRevealed(1) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="text-center space-y-6">
              <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground">
                Je veux te dire quelque chose
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Depuis le jour où tu es entrée dans ma vie, tout a changé. Les couleurs sont plus vives, les rires plus profonds, et chaque moment devient précieux.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 my-16">
              {[
                { icon: '✨', title: 'Ta présence', desc: 'Illumine chaque jour de ma vie' },
                { icon: '💫', title: 'Ton sourire', desc: 'Est la raison de mon bonheur' },
                { icon: '🌹', title: 'Ton amour', desc: 'Est tout ce dont j\'ai besoin' },
              ].map((item, idx) => (
                <div 
                  key={idx}
                  className={`text-center space-y-4 p-6 transition-all duration-700 ${isRevealed(1) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                  style={{ transitionDelay: `${idx * 200}ms` }}
                >
                  <div className="text-4xl">{item.icon}</div>
                  <h3 className="font-playfair text-xl font-bold text-foreground">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="relative py-24 md:py-32 bg-secondary/20" data-section="2">
        <div className="container max-w-2xl mx-auto px-4 md:px-8">
          <div className={`space-y-8 text-center transition-all duration-1000 ${isRevealed(2) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex justify-center mb-6">
              <Heart className="w-12 h-12 text-primary/60 animate-heartbeat" fill="currentColor" />
            </div>
            <p className="quote text-2xl md:text-3xl leading-relaxed">
              "La mesure de l'amour, c'est d'aimer sans mesure."
            </p>
            <p className="text-muted-foreground italic">— Saint Augustin</p>
          </div>
        </div>
      </section>

      {/* Decorative divider */}
      <div className="h-24 flex items-center justify-center">
        <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      </div>

      {/* The Big Ask */}
      <section className="relative py-24 md:py-32" data-section="3">
        <div className="container max-w-3xl mx-auto px-4 md:px-8">
          <div className={`space-y-12 transition-all duration-1000 ${isRevealed(3) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="text-center space-y-8">
              <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground">
                Adama, veux-tu m'aimer ?
              </h2>
              
              <p className="text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto">
                Je ne sais pas ce que l'avenir nous réserve, mais je sais que je veux le vivre à tes côtés. Chaque jour, chaque moment, chaque rêve.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
                <button
                  onClick={() => handleResponse(true)}
                  className="px-8 py-4 bg-primary text-primary-foreground rounded-full hover:shadow-lg transition-all duration-500 hover:scale-105 font-medium text-lg"
                >
                  Oui ❤️
                </button>
                <button
                  onClick={() => handleResponse(false)}
                  className="px-8 py-4 bg-secondary text-foreground rounded-full hover:shadow-lg transition-all duration-500 hover:scale-105 font-medium text-lg"
                >
                  Peut-être plus tard 😊
                </button>
              </div>
            </div>

            {/* Decorative flourish */}
            <div className="flex justify-center mt-16">
              <img 
                src="https://private-us-east-1.manuscdn.com/sessionFile/Q7zysY56GCPQHQNtinWnr3/sandbox/9xWt7Aw7VEX6t2k2TfyoKI-img-3_1770485566000_na1fn_cm9tYW50aWMtZmxvdXJpc2g.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvUTd6eXNZNTZHQ1BRSFFOdGluV25yMy9zYW5kYm94Lzl4V3Q3QXc3VkVYNnQyazJUZnlvS0ktaW1nLTNfMTc3MDQ4NTU2NjAwMF9uYTFmbl9jbTl0WVc1MGFXTXRabXh2ZFhKcGMyZy5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=l85DBKzG5Jd5ZKpbGdwa~gP3blfEVtLJd6K6d1HKC3dhgJXWiC6vvVnavIZfuOc26eAw2L8i-E4N9rvpqtlrumYgV~-86L7zy0DuuvLnjuPPKWILwUA0Ea2mEAi716AQLhvLcVPfo2fZmy6Dc3hOVkBwtNCUiWszmfo7tHrZcoSBoXVCOJQfTJsEkjWUv2Yzxell9TjqrgYt2dZkAYCt8~LqZiEHCclhWEoVk7JOs6b~MhS6k0Ew-YlDYxfNyhMa6ilae3cIFqTasn~vMWd~GKNqD53MazZ1QYcuiSyJpwuOmC7h6MlCFA0GLG-P0z3Gv62jwQcRXncpf4K4awpPfg__"
                alt="Decorative flourish"
                className="h-16 opacity-60"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 border-t border-border">
        <div className="container text-center text-muted-foreground text-sm">
          <p>Créé avec amour, pour toi.</p>
          <p className="mt-2">Adama, tu es ma flamme. 🔥❤️</p>
        </div>
      </footer>
    </div>
  );
}

function handleResponse(accepted: boolean) {
  if (accepted) {
    alert('❤️ Je suis le plus heureux du monde ! Je t\'aime Adama ! 🎉');
  } else {
    alert('😊 D\'accord, je t\'attendrai. Prends ton temps.');
  }
}
