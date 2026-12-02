import { useEffect, useRef, useState } from "react";

const A = "/assets";
const HERO_VIDEO_SRC = `${A}/apurapet-hero.mp4`;
const PRODUCTS_HERO_VIDEO_SRC = `${A}/apurapet-products-hero.mp4`;

function scrollPageTop() {
  const previous = document.documentElement.style.scrollBehavior;
  document.documentElement.style.scrollBehavior = "auto";
  window.scrollTo(0, 0);
  window.requestAnimationFrame(() => {
    document.documentElement.style.scrollBehavior = previous;
  });
}

function navigateTo(event: React.MouseEvent<HTMLAnchorElement>, path: string) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
  scrollPageTop();
  window.requestAnimationFrame(scrollPageTop);
}

type Product = {
  image: string;
  tags: string[];
  name: string;
  description: string;
  rating: string;
  price: string;
  ratingAsset?: string;
  ratingImages?: string[];
};

const categories = [
  { title: "Higiene\ny baño", color: "#fee8b4", position: "6% center" },
  { title: "Cuidado\ndel pelaje", color: "#c3e4f6", position: "38% center" },
  { title: "Cuidado\nespecial", color: "#fed2ca", position: "68% center" },
  { title: "Bienestar\ndiario", color: "#daefe0", position: "96% center" },
];

const products: Product[] = [
  {
    image: "ab8b7.png",
    tags: ["Shampoo", "Uso frecuente"],
    name: "Ecaklin limpieza",
    description: "Limpia y desinfecta la piel de tu mascota sin irritarla.",
    rating: "4.8 (120)",
    price: "S/ 42.90",
  },
  {
    image: "d53a3.png",
    tags: ["Pañitos", "Hipoalergénicos"],
    name: "Ecaklin cicatrizante",
    description: "Regenera y protege la piel irritada o con heridas leves.",
    rating: "4.7 (98)",
    price: "S/ 38.90",
  },
  {
    image: "7dd2d.png",
    tags: ["Spray", "Control de olor"],
    name: "Spray desodorizante",
    description: "Neutraliza olores y mantiene un aroma fresco por más tiempo.",
    rating: "4.6 (76)",
    price: "S/ 29.90",
  },
  {
    image: "830fa.png",
    tags: ["Shampoo", "Uso frecuente"],
    name: "Shampoo neutro",
    description: "Limpia y desinfecta la piel de tu mascota sin irritarla.",
    rating: "4.8 (120)",
    price: "S/ 42.90",
  },
  {
    image: "0b254.png",
    tags: ["Shampoo", "Uso frecuente"],
    name: "Ecaklin limpieza Cats",
    description: "Limpia y desinfecta la piel de tu mascota sin irritarla.",
    rating: "4.8 (120)",
    price: "S/ 42.90",
  },
  {
    image: "a25b9.png",
    tags: ["Pañitos", "Hipoalergénicos"],
    name: "Ecaklin Shampoo 2L",
    description: "Regenera y protege la piel irritada o con heridas leves.",
    rating: "4.7 (98)",
    price: "S/ 102.90",
    ratingImages: ["aabd2.svg", "39b2a.svg", "39b2a.svg", "850b3.svg", "2806b.svg"],
  },
  {
    image: "e464b.png",
    tags: ["Spray", "Control de olor"],
    name: "Ecaderm crema regeneradora",
    description: "Neutraliza olores y mantiene un aroma fresco por más tiempo.",
    rating: "4.6 (76)",
    price: "S/ 29.90",
    ratingAsset: "bd3a1.svg",
  },
  {
    image: "8f97c.png",
    tags: ["Shampoo", "Uso frecuente"],
    name: "Ecaótic solución auricular",
    description: "Limpia y desinfecta la piel de tu mascota sin irritarla.",
    rating: "4.8 (120)",
    price: "S/ 42.90",
  },
  {
    image: "067a4.png",
    tags: ["Shampoo", "Uso frecuente"],
    name: "Nutri-Cal",
    description: "Limpia y desinfecta la piel de tu mascota sin irritarla.",
    rating: "4.8 (120)",
    price: "S/ 42.90",
  },
  {
    image: "5834b.png",
    tags: ["Pañitos", "Hipoalergénicos"],
    name: "Churu (4 tubos) Pollo",
    description: "Regenera y protege la piel irritada o con heridas leves.",
    rating: "4.7 (98)",
    price: "S/ 38.90",
  },
  {
    image: "d5f7c.png",
    tags: ["Spray", "Control de olor"],
    name: "Salaris AD3E",
    description: "Neutraliza olores y mantiene un aroma fresco por más tiempo.",
    rating: "4.6 (76)",
    price: "S/ 29.90",
  },
  {
    image: "6e95e.png",
    tags: ["Shampoo", "Uso frecuente"],
    name: "Applaws para gato",
    description: "Limpia y desinfecta la piel de tu mascota sin irritarla.",
    rating: "4.8 (120)",
    price: "S/ 42.90",
  },
];

function updateCarouselCurve(carousel: HTMLElement) {
  const bounds = carousel.getBoundingClientRect();
  const center = bounds.left + bounds.width / 2;
  const radius = bounds.width / 2;

  carousel.querySelectorAll<HTMLElement>(".product-card").forEach((card) => {
    const cardBounds = card.getBoundingClientRect();
    const cardCenter = cardBounds.left + cardBounds.width / 2;
    const position = Math.max(-1.2, Math.min(1.2, (cardCenter - center) / radius));
    const distance = Math.min(1, Math.abs(position));
    const scale = 0.94 + distance * 0.065;
    const angle = -position * 11;
    const lift = distance * -8;

    card.style.setProperty("--curve-scale", scale.toFixed(4));
    card.style.setProperty("--curve-angle", `${angle.toFixed(3)}deg`);
    card.style.setProperty("--curve-lift", `${lift.toFixed(2)}px`);
  });
}

function IconButton({ src, label }: { src: string; label: string }) {
  return (
    <button className="icon-button" aria-label={label}>
      <img src={`${A}/${src}`} alt="" />
    </button>
  );
}

function Header() {
  const [productMenuOpen, setProductMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="utility-bar">
        <span>
          <img src={`${A}/01813.svg`} alt="" /> Envíos a todo el Perú
        </span>
        <i />
        <span>
          <img src={`${A}/d2349.svg`} alt="" /> Compra segura
        </span>
        <i />
        <span className="utility-vet">
          <img src={`${A}/264d6.svg`} alt="" /> Contenido con respaldo veterinario
        </span>
        <span className="promo">
          <img src={`${A}/f6509.svg`} alt="" /> ¡Descubre nuestras promociones!
        </span>
      </div>
      <nav className="main-nav" aria-label="Navegación principal">
        <a
          className="logo"
          href="/"
          onClick={(event) => navigateTo(event, "/")}
          aria-label="ApuraPet, inicio"
        >
          <img src={`${A}/d07a8.svg`} alt="ApuraPet" />
        </a>
        <div className="nav-links">
          <span className="product-nav">
            <a href="/productos" onClick={(event) => navigateTo(event, "/productos")}>
              Productos
            </a>
            <button
              type="button"
              aria-label="Abrir categorías de productos"
              aria-expanded={productMenuOpen}
              onClick={() => setProductMenuOpen((open) => !open)}
            >
              ⌄
            </button>
            {productMenuOpen && (
              <span className="product-menu">
                <a
                  href="/productos#catalogo"
                  onClick={(event) => navigateTo(event, "/productos#catalogo")}
                >
                  Catálogo general
                </a>
                <a
                  href="/productos#categorias"
                  onClick={(event) => navigateTo(event, "/productos#categorias")}
                >
                  Categorías
                </a>
              </span>
            )}
          </span>
          <a href="#cuidado">Encuentra el ideal</a>
          <a href="#aprende">Aprende</a>
          <a href="#nosotros">Nosotros</a>
          <a href="#ayuda">Ayuda</a>
        </div>
        <a
          className="mobile-products-link"
          href="/productos"
          onClick={(event) => navigateTo(event, "/productos")}
        >
          Productos
        </a>
        <label className="search">
          <img src={`${A}/a5f7e.svg`} alt="" />
          <input aria-label="Buscar" placeholder="¿Qué necesita tu mascota?" />
        </label>
        <div className="nav-actions">
          <IconButton src="f7eaf.svg" label="Mi cuenta" />
          <IconButton src="7eaff.svg" label="Favoritos" />
          <IconButton src="2b086.svg" label="Carrito" />
        </div>
      </nav>
    </header>
  );
}

function Hero({ panelRef }: { panelRef: React.RefObject<HTMLElement | null> }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [needsPlay, setNeedsPlay] = useState(false);
  const [videoUnavailable, setVideoUnavailable] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => setNeedsPlay(true));
  }, []);

  const playVideo = () => {
    videoRef.current?.play().catch(() => setNeedsPlay(true));
  };

  return (
    <section className="hero depth-panel" ref={panelRef} data-video-unavailable={videoUnavailable}>
      <video
        ref={videoRef}
        className="hero-media"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={`${A}/2289a.png`}
        aria-label="Perro y gato en el banner principal"
        onCanPlay={() => {
          setVideoUnavailable(false);
          videoRef.current?.play().catch(() => setNeedsPlay(true));
        }}
        onError={() => {
          setVideoUnavailable(true);
          setNeedsPlay(false);
        }}
        onPlay={() => setNeedsPlay(false)}
        onPause={() => {
          if (!videoUnavailable) setNeedsPlay(true);
        }}
      >
        <source src={HERO_VIDEO_SRC} type="video/mp4" />
      </video>
      {videoUnavailable && (
        <img
          className="hero-media hero-fallback"
          src={`${A}/2289a.png`}
          alt="Un perro y un gato juntos"
        />
      )}
      {needsPlay && !videoUnavailable && (
        <button
          className="hero-play"
          type="button"
          onClick={playVideo}
          aria-label="Reproducir video"
        >
          <span />
        </button>
      )}
      <div className="hero-copy">
        <div className="eyebrow">
          <img src={`${A}/0850a.svg`} alt="" />
          <span>CUIDAMOS LO QUE AMAS</span>
          <img src={`${A}/1e074.svg`} alt="" />
        </div>
        <h1>
          Todo para el <small>cuidado de tu mascota</small>
        </h1>
        <div className="hero-claim">
          <strong>fácil</strong>
          <b>y</b>
          <strong>seguro</strong>
        </div>
        <div className="hero-actions">
          <a className="button button-primary" href="#cuidado">
            Encuentra el ideal
          </a>
          <a
            className="button button-light"
            href="/productos"
            onClick={(event) => navigateTo(event, "/productos")}
          >
            Explorar productos
          </a>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ children, link }: { children: React.ReactNode; link: string }) {
  return (
    <div className="section-heading">
      <h2 className="reveal-subtitle">
        <img src={`${A}/6e66c.svg`} alt="" />
        {children}
      </h2>
      <a href="#productos">
        {link} <span>→</span>
      </a>
    </div>
  );
}

function Discovery({ panelRef }: { panelRef: React.RefObject<HTMLElement | null> }) {
  return (
    <section className="discovery depth-panel" ref={panelRef}>
      <div className="discovery-inner">
        <SectionHeading link="Ver todas las categorías">Explora por categoría</SectionHeading>
        <div className="category-grid">
          {categories.map((category) => (
            <a
              className="category-card"
              href="#productos"
              style={{ backgroundColor: category.color }}
              key={category.title}
            >
              <span>{category.title}</span>
              <i className="font-[700] text-[16px]">→</i>
              <span
                className="category-product"
                style={{
                  backgroundImage: `url(${A}/def79.png)`,
                  backgroundPosition: category.position,
                }}
              />
            </a>
          ))}
        </div>
        <div className="quiz" id="cuidado">
          <img className="quiz-pets" src={`${A}/071c4.png`} alt="Un perro y un gato" />
          <div className="quiz-copy">
            <h2 className="reveal-subtitle">
              Encuentra el
              <br />
              cuidado ideal
            </h2>
            <p>
              Responde unas preguntas y te recomendaremos los productos más adecuados para tu
              mascota.
            </p>
            <a className="button button-primary" href="#productos">
              Empezar ahora <span>→</span>
            </a>
          </div>
          <img className="quiz-board" src={`${A}/e8c7c.png`} alt="Lista de cuidado" />
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, className = "" }: { product: Product; className?: string }) {
  return (
    <article className={`product-card ${className}`}>
      <div className="product-image">
        <img src={`${A}/${product.image}`} alt={product.name} />
        <button aria-label={`Añadir ${product.name} a favoritos`}>
          <img src={`${A}/201d2.svg`} alt="" />
        </button>
      </div>
      <div className="product-info">
        <div className="tags">
          {product.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="rating">
          {product.ratingImages ? (
            <span className="rating-stars" aria-label="Valoración por estrellas">
              {product.ratingImages.map((image, index) => (
                <img src={`${A}/${image}`} alt="" key={`${image}-${index}`} />
              ))}
            </span>
          ) : (
            <img
              src={`${A}/${product.ratingAsset ?? "945b6.svg"}`}
              alt="Valoración por estrellas"
            />
          )}
          {product.rating}
        </div>
        <strong>{product.price}</strong>
        <button className="details">
          <img src={`${A}/4bd98.svg`} alt="" /> Ver detalles
        </button>
      </div>
    </article>
  );
}

function FeatureCard({
  className,
  title,
  highlight,
  image,
}: {
  className: string;
  title: string;
  highlight: string;
  image: string;
}) {
  return (
    <article className={`feature-card ${className}`}>
      <div>
        <h3>
          {title} <mark>{highlight}</mark>
        </h3>
        <p>Explora el envase, conoce sus ingredientes y entiende su uso.</p>
        <a href="#aprende">
          Ver ejemplo <span>→</span>
        </a>
      </div>
      <img src={`${A}/${image}`} alt="" />
    </article>
  );
}

function Showcase() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>(0);
  const indexRef = useRef(0);
  const visibleCountRef = useRef(4);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(4);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const measure = () => {
      const card = carousel.querySelector<HTMLElement>(".product-card");
      if (!card) return;
      const gap = Number.parseFloat(getComputedStyle(carousel).columnGap || "0");
      const count =
        window.innerWidth > 700
          ? 4
          : Math.max(1, Math.floor((carousel.clientWidth + gap) / (card.offsetWidth + gap)));
      const nextIndex = Math.min(indexRef.current, products.length - count);
      visibleCountRef.current = count;
      indexRef.current = nextIndex;
      setVisibleCount(count);
      setCurrentIndex(nextIndex);
      carousel.scrollLeft = nextIndex * (card.offsetWidth + gap);
      updateCarouselCurve(carousel);
    };

    const handleScroll = () => updateCarouselCurve(carousel);
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(carousel);
    Array.from(carousel.children).forEach((child) => resizeObserver.observe(child));
    const frame = window.requestAnimationFrame(measure);
    const timer = window.setTimeout(measure, 300);
    document.fonts.ready.then(measure);
    carousel.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", measure);

    return () => {
      window.cancelAnimationFrame(frame);
      window.cancelAnimationFrame(animationRef.current);
      window.clearTimeout(timer);
      resizeObserver.disconnect();
      carousel.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const moveCarousel = (direction: -1 | 1) => {
    const carousel = carouselRef.current;
    const card = carousel?.querySelector<HTMLElement>(".product-card");
    if (!carousel || !card || animationRef.current) return;

    const count = visibleCountRef.current;
    const targetIndex = Math.max(
      0,
      Math.min(products.length - count, indexRef.current + direction * count),
    );
    if (targetIndex === indexRef.current) return;

    const gap = Number.parseFloat(getComputedStyle(carousel).columnGap || "0");
    const start = carousel.scrollLeft;
    const target = targetIndex * (card.offsetWidth + gap);
    const startedAt = performance.now();
    const duration = 850;

    const animate = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / duration);
      const eased = 0.5 - Math.cos(Math.PI * progress) / 2;
      carousel.scrollLeft = start + (target - start) * eased;
      updateCarouselCurve(carousel);

      if (progress < 1) {
        animationRef.current = window.requestAnimationFrame(animate);
        return;
      }

      carousel.scrollLeft = target;
      animationRef.current = 0;
      indexRef.current = targetIndex;
      setCurrentIndex(targetIndex);
      updateCarouselCurve(carousel);
    };

    animationRef.current = window.requestAnimationFrame(animate);
  };

  return (
    <section className="showcase" id="productos">
      <div className="showcase-inner">
        <SectionHeading link="Ver todos los productos">Productos destacados</SectionHeading>
        <div className="carousel-shell">
          <button
            className="carousel-arrow carousel-arrow-left"
            type="button"
            onClick={() => moveCarousel(-1)}
            disabled={currentIndex === 0}
            aria-label="Producto anterior"
          >
            <img src={`${A}/9ff92.svg`} alt="" />
          </button>
          <div className="products" ref={carouselRef}>
            {products.map((product) => (
              <ProductCard product={product} key={product.name} />
            ))}
          </div>
          <button
            className="carousel-arrow carousel-arrow-right"
            type="button"
            onClick={() => moveCarousel(1)}
            disabled={currentIndex >= products.length - visibleCount}
            aria-label="Producto siguiente"
          >
            <img src={`${A}/e16b2.svg`} alt="" />
          </button>
        </div>
        <div className="feature-grid" id="aprende">
          <FeatureCard
            className="feature-blue"
            title="Descubre su etiqueta en"
            highlight="3D"
            image="5cc0c.png"
          />
          <FeatureCard
            className="feature-pink"
            title="Aprende a cuidarlo con nuestros"
            highlight="tutoriales"
            image="69053.png"
          />
        </div>
        <div className="why" id="nosotros">
          <h2 className="reveal-subtitle">
            <img src={`${A}/6e66c.svg`} alt="" />
            ¿Por qué elegir
            <br />
            ApuraPet?
          </h2>
          <div className="reason">
            <img src={`${A}/deb14.svg`} alt="" />
            <span>
              <strong>Confianza en el cuidado</strong>Contenido con respaldo veterinario
            </span>
          </div>
          <div className="reason">
            <img src={`${A}/91987.svg`} alt="" />
            <span>
              <strong>Información clara</strong>Conoce ingredientes, uso y beneficios.
            </span>
          </div>
          <div className="reason">
            <img src={`${A}/3eec7.svg`} alt="" />
            <span>
              <strong>Experiencia completa</strong>Compra, aprende y cuida en un solo lugar.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer({ showNewsletter = true }: { showNewsletter?: boolean }) {
  return (
    <>
      {showNewsletter && (
        <section className="newsletter">
          <div className="newsletter-shapes" aria-hidden="true">
            <img className="shape-orange" src={`${A}/c3a50.svg`} alt="" />
            <img className="shape-blue-left" src={`${A}/f37ff.svg`} alt="" />
            <img className="shape-blue-right" src={`${A}/dd431.svg`} alt="" />
          </div>
          <div className="mail-art">
            <img className="mail-rays" src={`${A}/7e3bd.svg`} alt="" />
            <img src={`${A}/b2ee0.svg`} alt="" />
          </div>
          <div>
            <h2 className="reveal-subtitle">
              Recibe consejos y<br />
              novedades para tu mascota
            </h2>
            <p>Tips de cuidado, lanzamientos y promociones exclusivos.</p>
          </div>
          <form onSubmit={(event) => event.preventDefault()}>
            <img src={`${A}/616b2.svg`} alt="" />
            <input type="email" aria-label="Correo electrónico" placeholder="Ingresa tu correo" />
            <button>Suscribirme →</button>
          </form>
        </section>
      )}
      <footer className="footer" id="ayuda">
        <div className="footer-main">
          <div className="footer-brand">
            <img src={`${A}/c1f43.svg`} alt="ApuraPet" />
            <p>Tu plataforma de confianza para el cuidado e higiene de perros y gatos.</p>
            <div>
              <img src={`${A}/76c5e.svg`} alt="Instagram" />
              <img src={`${A}/f830b.svg`} alt="TikTok" />
              <img src={`${A}/23454.svg`} alt="Facebook" />
            </div>
          </div>
          <div className="footer-links">
            <div>
              <strong>Productos</strong>
              <a href="#">Catálogo general</a>
              <a href="#">Higiene y baño</a>
              <a href="#">Cuidado del pelaje</a>
              <a href="#">Cuidado especial</a>
            </div>
            <div>
              <strong>Aprende</strong>
              <a href="#">Videotutoriales</a>
              <a href="#">Guías de cuidado</a>
              <a href="#">Comparador</a>
            </div>
            <div>
              <strong>Nosotros</strong>
              <a href="#">Nuestra historia</a>
              <a href="#">Compromiso</a>
              <a href="#">Contacto</a>
            </div>
            <div>
              <strong>Ayuda</strong>
              <a href="#">Preguntas frecuentes</a>
              <a href="#">Envíos y devoluciones</a>
              <a href="#">Términos y condiciones</a>
            </div>
          </div>
        </div>
        <div className="copyright">
          © 2026 ApuraPet. Todos los derechos reservados.
          <span>Cuidar a tu mascota también es conocerla mejor.</span>
        </div>
      </footer>
    </>
  );
}

function ProductsHero({ panelRef }: { panelRef: React.RefObject<HTMLElement | null> }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [needsPlay, setNeedsPlay] = useState(false);
  const [videoUnavailable, setVideoUnavailable] = useState(false);

  useEffect(() => {
    videoRef.current?.play().catch(() => setNeedsPlay(true));
  }, []);

  return (
    <section className="products-hero depth-panel" ref={panelRef}>
      <video
        ref={videoRef}
        className="products-hero-media"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={`${A}/apurapet-products-hero-poster.jpg`}
        onCanPlay={() => {
          setVideoUnavailable(false);
          videoRef.current?.play().catch(() => setNeedsPlay(true));
        }}
        onPlay={() => setNeedsPlay(false)}
        onPause={() => {
          if (!videoUnavailable) setNeedsPlay(true);
        }}
        onError={() => {
          setVideoUnavailable(true);
          setNeedsPlay(false);
        }}
      >
        <source src={PRODUCTS_HERO_VIDEO_SRC} type="video/mp4" />
      </video>
      <div className="products-hero-shade" />
      <div className="products-hero-copy">
        <h1>
          Todo lo que necesitan para <mark>estar bien.</mark>
        </h1>
        <div>
          <a className="button button-light" href="#catalogo">
            Explorar productos
          </a>
          <a className="button button-primary" href="#mascotas">
            Encuentra el ideal
          </a>
        </div>
      </div>
      {needsPlay && !videoUnavailable && (
        <button
          className="hero-play"
          type="button"
          aria-label="Reproducir video de productos"
          onClick={() => videoRef.current?.play().catch(() => setNeedsPlay(true))}
        >
          <span />
        </button>
      )}
    </section>
  );
}

const productCategories = [
  {
    title: "Higiene y baño",
    text: "Burbujas y frescura que protegen su piel.",
    image: "50ba3.png",
    color: "#d6edff",
  },
  {
    title: "Cuidado del pelaje",
    text: "Un pelaje sano, siempre brillante",
    image: "069e3.png",
    color: "#fdd8a8",
  },
  {
    title: "Cuidado especial",
    text: "Para esos momentos que lo requieren",
    image: "6c285.png",
    color: "#fed2ca",
  },
  {
    title: "Bienestar diario",
    text: "Pequeños hábitos, grandes cambios",
    image: "b1e92.png",
    color: "#daefe0",
  },
];

function PetPicker({ panelRef }: { panelRef: React.RefObject<HTMLElement | null> }) {
  const pets = [
    { name: "Perro", image: "fff8d.png", color: "#f0440d", tint: "#ffded3" },
    { name: "Gato", image: "76c0f.png", color: "#2a92d1", tint: "#d6edff" },
    { name: "Exótico", image: "4a9b4.png", color: "#165d42", tint: "#bee8d8" },
  ];

  return (
    <section className="pet-picker products-depth-panel depth-panel" id="mascotas" ref={panelRef}>
      <div className="products-section-intro">
        <h2 className="reveal-subtitle">
          <img src={`${A}/6e66c.svg`} alt="" />
          ¿A quién vamos a consentir hoy?
        </h2>
        <p>Elige una mascota, explora sus productos, tips y curiosidades.</p>
      </div>
      <div className="pet-grid">
        {pets.map((pet) => (
          <button className="pet-card" style={{ color: pet.color }} key={pet.name}>
            <img src={`${A}/${pet.image}`} alt={pet.name} />
            <span style={{ backgroundColor: pet.tint, borderColor: pet.color }}>{pet.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

function ProductsCategories({ panelRef }: { panelRef: React.RefObject<HTMLElement | null> }) {
  return (
    <section
      className="products-categories products-depth-panel depth-panel"
      id="categorias"
      ref={panelRef}
    >
      <div className="products-category-copy">
        <h2 className="reveal-subtitle">Cada cuidado cuenta</h2>
        <p>Encuentra todo lo que tu mascota necesita organizado por categoría.</p>
        <a className="button button-primary" href="#catalogo">
          Ver todas las categorías <span>→</span>
        </a>
      </div>
      <div className="products-category-grid">
        {productCategories.map((category) => (
          <article style={{ backgroundColor: category.color }} key={category.title}>
            <img src={`${A}/${category.image}`} alt="" />
            <div>
              <h3>{category.title}</h3>
              <p>{category.text}</p>
              <span>→</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Filters() {
  const groups = [
    ["Formato", "Spray", "Pañitos", "Crema", "Shampoo", "Gel", "Espuma"],
    ["Etapa de vida", "Cachorro", "Adulto", "Senior"],
    ["Necesidad", "Higiene", "Pelaje", "Bienestar"],
    ["Marca", "Ecaklin", "Ecaderm", "Applaws"],
  ];

  return (
    <aside className="catalog-filters">
      <div>
        <strong>Filtros</strong>
        <button type="button">Limpiar filtros</button>
      </div>
      {groups.map(([title, ...items]) => (
        <fieldset key={title}>
          <legend>{title}</legend>
          {items.map((item) => (
            <label key={item}>
              <input type="checkbox" /> {item}
            </label>
          ))}
        </fieldset>
      ))}
    </aside>
  );
}

function ProductsCatalog({ panelRef }: { panelRef: React.RefObject<HTMLElement | null> }) {
  const rows = [products.slice(0, 4), products.slice(4, 8), products.slice(8, 12)];

  return (
    <section className="products-catalog" id="catalogo" ref={panelRef}>
      <div className="catalog-layout">
        <Filters />
        <div className="catalog-main">
          <div className="catalog-heading">
            <h2 className="reveal-subtitle">
              <img src={`${A}/6e66c.svg`} alt="" />
              Productos para tus mascotas
            </h2>
            <label>
              Ordenar por:{" "}
              <select aria-label="Ordenar productos">
                <option>Más relevantes</option>
                <option>Menor precio</option>
              </select>
            </label>
          </div>
          <div className="catalog-rows">
            {rows.map((row, rowIndex) => (
              <div className="catalog-row puzzle-row" key={rowIndex}>
                {row.map((product, index) => (
                  <div
                    className="catalog-piece"
                    style={{ "--piece-delay": `${index * 30}ms` } as React.CSSProperties}
                    key={product.name}
                  >
                    <ProductCard product={product} className="catalog-card" />
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className="products-feature-grid">
            <FeatureCard
              className="feature-blue"
              title="Descubre su etiqueta en"
              highlight="3D"
              image="5cc0c.png"
            />
            <FeatureCard
              className="feature-pink"
              title="Aprende a cuidarlo con nuestros"
              highlight="tutoriales"
              image="69053.png"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductsPage() {
  const heroRef = useRef<HTMLElement>(null);
  const pickerRef = useRef<HTMLElement>(null);
  const categoriesRef = useRef<HTMLElement>(null);
  const catalogRef = useRef<HTMLElement>(null);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    scrollPageTop();
    const timer = window.setTimeout(scrollPageTop, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const height = window.innerHeight || 1;
      const pairs = [
        [heroRef.current, pickerRef.current],
        [pickerRef.current, categoriesRef.current],
        [categoriesRef.current, catalogRef.current],
      ] as const;
      pairs.forEach(([source, incoming]) => {
        if (!source || !incoming) return;
        const progress = Math.max(
          0,
          Math.min(1, 1 - incoming.getBoundingClientRect().top / height),
        );
        source.style.setProperty("--stack-progress", String(progress));
      });
    };
    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="page products-page">
      <Header />
      <div className="products-hero-stage">
        <ProductsHero panelRef={heroRef} />
      </div>
      <main className="products-stack">
        <PetPicker panelRef={pickerRef} />
        <ProductsCategories panelRef={categoriesRef} />
        <ProductsCatalog panelRef={catalogRef} />
      </main>
      <Footer showNewsletter={false} />
    </div>
  );
}

function HomePage() {
  const heroRef = useRef<HTMLElement>(null);
  const discoveryRef = useRef<HTMLElement>(null);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    scrollPageTop();
    const timer = window.setTimeout(scrollPageTop, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const height = window.innerHeight || 1;
      const pairs = [
        [heroRef.current, discoveryRef.current],
        [discoveryRef.current, document.querySelector<HTMLElement>(".showcase")],
      ] as const;
      pairs.forEach(([source, incoming]) => {
        if (!source || !incoming) return;
        const progress = Math.max(
          0,
          Math.min(1, 1 - incoming.getBoundingClientRect().top / height),
        );
        source.style.setProperty("--stack-progress", String(progress));
      });
    };
    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    return () => {
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="page">
      <Header />
      <div className="hero-stage">
        <Hero panelRef={heroRef} />
      </div>
      <main className="content-stack">
        <Discovery panelRef={discoveryRef} />
        <Showcase />
      </main>
      <Footer />
    </div>
  );
}

function usePageReveals(route: string) {
  useEffect(() => {
    let frame = 0;
    const revealVisible = () => {
      frame = 0;
      const triggerLine = window.innerHeight * 0.88;
      document
        .querySelectorAll<HTMLElement>(".reveal-subtitle:not(.is-revealed)")
        .forEach((node) => {
          const rect = node.getBoundingClientRect();
          if (rect.top < triggerLine && rect.bottom > 0) node.classList.add("is-revealed");
        });
      document.querySelectorAll<HTMLElement>(".puzzle-row:not(.is-assembled)").forEach((node) => {
        const rect = node.getBoundingClientRect();
        if (rect.top < triggerLine && rect.bottom > 0) node.classList.add("is-assembled");
      });
    };
    const requestReveal = () => {
      if (!frame) frame = window.requestAnimationFrame(revealVisible);
    };
    const initialFrame = window.requestAnimationFrame(revealVisible);
    window.addEventListener("scroll", requestReveal, { passive: true });
    window.addEventListener("resize", requestReveal);
    return () => {
      window.cancelAnimationFrame(initialFrame);
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestReveal);
      window.removeEventListener("resize", requestReveal);
    };
  }, [route]);
}

export default function App() {
  const [route, setRoute] = useState(window.location.pathname);

  useEffect(() => {
    const handleRoute = () => {
      setRoute(window.location.pathname);
      scrollPageTop();
      window.requestAnimationFrame(scrollPageTop);
    };
    window.addEventListener("popstate", handleRoute);
    return () => window.removeEventListener("popstate", handleRoute);
  }, []);

  usePageReveals(route);

  return route.startsWith("/productos") ? <ProductsPage /> : <HomePage />;
}
