import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, BarChart3,
  ExternalLink, Instagram, Mail, Menu, MessageCircle,
  Palette, Sparkles, Video, X, Gift, PenTool, Layers3, Maximize2, Image as ImageIcon,
  House, BriefcaseBusiness, Images, UserRound
} from 'lucide-react';

const WHATSAPP = 'https://wa.me/558381590351?text=Ol%C3%A1%2C%20Sara!%20Vim%20pelo%20seu%20site%20e%20gostaria%20de%20fazer%20um%20orçamento.';

const assets = '/imagens-serviço/';

const IMAGE_CATEGORIES = [
  'Todas',
  'Arte Visual',
  'Agência turística',
  'Loja de Crochê',
  'Loja de Roupas (Infantil)',
  'Formaturas',
];

const VIDEO_CATEGORIES = [
  'Todas',
  'Mercado',
  'Provedor de Internet',
  'Salão de Beleza(Cobertura)',
  'Formaturas',
];

const services = [
  { icon: Palette, title: 'Artes digitais', text: 'Ilustrações, banners, materiais ricos e peças visuais personalizadas para valorizar o seu negócio.' },
  { icon: Gift, title: 'Artes comemorativas', text: 'Identidade visual e papelaria digital para datas especiais, homenagens e celebrações marcantes.' },
  { icon: Mail, title: 'Convites digitais', text: 'Convites criativos e interativos para casamentos, aniversários, formaturas e eventos corporativos.' },
  { icon: PenTool, title: 'Logotipos', text: 'Marcas com personalidade, construídas para traduzir a essência e o posicionamento do seu negócio.' },
  { icon: Layers3, title: 'Posts e carrosséis', text: 'Conteúdo visual estratégico para redes sociais, pensado para gerar conexão e engajamento.' },
  { icon: Video, title: 'Vídeos e coberturas', text: 'Captação e edição de Reels, TikToks, vídeos institucionais e cobertura audiovisual de eventos.' },
];

const imageProjects = [
  { images: ['Arte-visual.PNG'], label: 'Arte visual', category: 'Arte Visual' },
  { images: ['Arte-visual3.PNG'], label: 'Arte visual', category: 'Arte Visual' },
  { images: ['Arte-visual3.PNG'], label: 'Arte', category: 'Arte Visual' },
  { images: ['croche-1.PNG'], label: 'Direção de arte', category: 'Loja de Crochê' },
  { images: ['croche-2.PNG'], label: 'Design e comunicação', category: 'Loja de Crochê' },
  { images: ['croche-3.PNG'], label: 'Projetos criativos', category: 'Loja de Crochê' },
  { images: ['infantil1.PNG'], label: 'Peça em destaque', category: 'Loja de Roupas (Infantil)' },
  { images: ['infantil2.PNG'], label: 'Design para marcas', category: 'Loja de Roupas (Infantil)' },
  { images: ['infantil3.PNG'], label: 'Conteúdo visual', category: 'Loja de Roupas (Infantil)' },
  

  { images: ['turismo1.1.PNG'], label: 'Peça de portfólio', category: 'Agência turística' },
  { images: ['turismo1.2.PNG'], label: 'Peça de portfólio', category: 'Agência turística' },
  { images: ['turismo3.PNG'], label: 'Peça de portfólio', category: 'Agência turística' },
  { images: ['turismo4.PNG'], label: 'Peça de portfólio', category: 'Agência turística' },

  { images: ['formatura1.JPG'], label: 'Peça de portfólio', category: 'Formaturas' },
  { images: ['formatura2.JPG'], label: 'Peça de portfólio', category: 'Formaturas' },
  { images: ['formatura3.JPG'], label: 'Peça de portfólio', category: 'Formaturas' },
  { images: ['formatura4.JPG'], label: 'Peça de portfólio', category: 'Formaturas' },
  { images: ['formatura5.JPG'], label: 'Peça de portfólio', category: 'Formaturas' },
  { images: ['formatura6.JPG'], label: 'Peça de portfólio', category: 'Formaturas' },
  { images: ['formatura7.JPG'], label: 'Peça de portfólio', category: 'Formaturas' },
  { images: ['formatura8.JPG'], label: 'Peça de portfólio', category: 'Formaturas' },
  { images: ['formatura9.JPG'], label: 'Peça de portfólio', category: 'Formaturas' },
  { images: ['formatura10.JPG'], label: 'Peça de portfólio', category: 'Formaturas' },
  { images: ['formatura11.JPG'], label: 'Peça de portfólio', category: 'Formaturas' },
  { images: ['formatura12.JPG'], label: 'Peça de portfólio', category: 'Formaturas' },
  { images: ['formatura13.JPG'], label: 'Peça de portfólio', category: 'Formaturas' },
  { images: ['formatura14.JPG'], label: 'Peça de portfólio', category: 'Formaturas' },
  


];

const videoProjects = [
  { video: 'imagens-serviço/salao1.mp4', label: '', category: 'Salão de Beleza(Cobertura)' },
  { video: 'imagens-serviço/salao2.mp4', label: '', category: 'Salão de Beleza(Cobertura)' },
  { video: 'imagens-serviço/video-olegario1.MOV', label: '', category: 'Mercado' },
  { video: 'imagens-serviço/video-olegario4.MP4', label: '', category: 'Mercado' },
  { video: 'imagens-serviço/video-olegario6.MP4', label: '', category: 'Mercado' },
  { video: 'https://pub-cfe36b9c71724a738f4c22f57e5d05d7.r2.dev/video-formatura.MOV', label: 'Story', category: 'Formaturas' },
  { video:'imagens-serviço/provnet1.mov', label:'', category:'Provedor de Internet'},
  { video:'imagens-serviço/provnet2.mov', label:'', category:'Provedor de Internet'},
  { video:'imagens-serviço/provnet3.mov', label:'', category:'Provedor de Internet'}
];

const workImages = [
  ['imagens/big-nordeste-1.jpg', 'Projeto Rede Bignordeste'],
  ['imagens/big-nordeste-2.jpg', 'Campanha Rede Bignordeste'],
  ['imagens/big-nordeste-3.jpg', 'Conteúdo de varejo'],
  ['imagens/rede-paraiba-3.jpg', 'Projeto Rede Paraíba'],
  ['imagens/rede-paraiba-4.jpg', 'Campanha Rede Paraíba'],
];

function AnimatedNavLabel({ children }) {
  return (
    <span className="animated-nav-label" aria-hidden="true">
      {String(children).split('').map((character, index) => (
        <span className="animated-nav-letter" key={`${character}-${index}`}>
          {character === ' ' ? '\u00a0' : character}
        </span>
      ))}
    </span>
  );
}

function CategoryFilterBar({ categories, activeCategory, onSelect, variant = 'light', label }) {
  return (
    <div
      className={`carousel-categories carousel-categories-${variant}`}
      role="tablist"
      aria-label={label}
    >
      {categories.map((category) => {
        const isActive = activeCategory === category;
        return (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`carousel-category-pill ${isActive ? 'is-active' : ''}`}
            onClick={() => onSelect(category)}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}

function MediaCarousel({ items, type = 'mixed', onOpenImage, emptyMessage = 'Nenhum item nesta categoria no momento.' }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef(null);
  const total = items.length;

  const previous = () => setActiveIndex((current) => (current - 1 + total) % total);
  const next = () => setActiveIndex((current) => (current + 1) % total);

  if (!total) {
    return (
      <div className="media-carousel-empty">
        <p>{emptyMessage}</p>
      </div>
    );
  }

  const safeIndex = activeIndex < total ? activeIndex : 0;
  const activeItem = items[safeIndex];
  const previousIndex = (safeIndex - 1 + total) % total;
  const nextIndex = (safeIndex + 1) % total;

  const renderPreview = (index, direction) => {
    const item = items[index];

    return (
      <button
        type="button"
        className={`media-carousel-preview media-carousel-preview-${direction}`}
        onClick={() => setActiveIndex(index)}
        aria-label={`${direction === 'previous' ? 'Ver mídia anterior' : 'Ver próxima mídia'}: ${item.label}`}
        title={item.label}
      >
        {item.type === 'video' ? (
          <video src={item.src} muted playsInline preload="metadata" aria-hidden="true" tabIndex={-1} />
        ) : (
          <img src={item.src} alt="" loading="lazy" decoding="async" />
        )}
        <span className="media-carousel-preview-label">
          {direction === 'previous' ? 'Anterior' : 'Próxima'}
        </span>
      </button>
    );
  };

  return (
    <div className="media-carousel" aria-roledescription="carrossel">
      <div className="media-carousel-layout">
        {total > 1 && renderPreview(previousIndex, 'previous')}

        <div
          className={`media-carousel-stage ${activeItem.type === 'video' ? 'media-carousel-video' : 'media-carousel-image'} media-carousel-mixed`}
          onTouchStart={(event) => {
            touchStartX.current = event.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(event) => {
            if (touchStartX.current === null) return;
            const delta = (event.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
            if (Math.abs(delta) > 45) (delta < 0 ? next : previous)();
            touchStartX.current = null;
          }}
        >
          {activeItem.type === 'image' ? (
            <button
              type="button"
              className="media-carousel-image-button"
              onClick={() => onOpenImage?.(safeIndex)}
              aria-label={`Ampliar imagem ${safeIndex + 1}: ${activeItem.label}`}
            >
              <img
                key={activeItem.src}
                src={activeItem.src}
                alt={activeItem.label}
                loading="eager"
                decoding="async"
                fetchPriority="high"
              />
              <span className="media-carousel-expand">
                <Maximize2 size={15} /> Ampliar imagem
              </span>
            </button>
          ) : (
            <video
              key={activeItem.src}
              src={activeItem.src}
              controls
              playsInline
              preload="metadata"
              controlsList="nodownload"
              aria-label={activeItem.label || activeItem.category}
              onError={(event) => {
                event.currentTarget.dataset.mediaError = 'true';
              }}
            >
              Seu navegador não conseguiu reproduzir este vídeo. Verifique se o arquivo está em MP4 (H.264).
            </video>
          )}
          <span className="media-carousel-main-label">
            {activeItem.category || (activeItem.type === 'video' ? 'Vídeo' : 'Projeto')}
          </span>
        </div>

        {total > 1 && renderPreview(nextIndex, 'next')}
      </div>

      <div className="media-carousel-footer">
        <div className="media-carousel-caption">
          <span className="media-carousel-position">
            {String(safeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <p>{activeItem.label}</p>
        </div>
        <div className="media-carousel-controls">
          <button type="button" onClick={previous} aria-label="Item anterior" disabled={total < 2}>
            <ArrowLeft size={18} />
          </button>
          <button type="button" onClick={next} aria-label="Próximo item" disabled={total < 2}>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>

      <div className="media-carousel-progress" aria-hidden="true">
        <span style={{ width: `${((safeIndex + 1) / total) * 100}%` }} />
      </div>
    </div>
  );
}

const PORTFOLIO_CATEGORIES = [
  'Todas',
  'Formaturas',
  ...new Set([...IMAGE_CATEGORIES.slice(1), ...VIDEO_CATEGORIES.slice(1)].filter((category) => category !== 'Formaturas')),
];

function PortfolioShowreel({ items }) {
  if (!items.length) return null;

  // Repetir a sequência garante continuidade visual durante a rolagem infinita.
  const tracks = [
    { id: 'top', row: 0, direction: 'left' },
    { id: 'middle', row: 1, direction: 'right' },
    { id: 'bottom', row: 2, direction: 'left' },
  ];

  return (
    <section className="portfolio-showreel reveal" aria-label="Prévia animada dos trabalhos de Sara">
      <div className="portfolio-showreel-heading">
        <span>UM POUCO DO QUE A SARA CRIA</span>
        <p>Ideias, imagens e histórias em movimento.</p>
      </div>
      <div className="portfolio-showreel-window">
        {tracks.map((track) => {
          const rowItems = items.filter((_, index) => index % tracks.length === track.row);
          const ordered = rowItems.length ? rowItems : items;
          const loopItems = [...ordered, ...ordered];
          return (
            <div className={`portfolio-showreel-track is-${track.direction}`} key={track.id}>
              <div className="portfolio-showreel-strip">
                {loopItems.map((item, index) => (
                  <div className="portfolio-showreel-tile" key={`${track.id}-${item.type}-${item.src}-${index}`}>
                    {item.type === 'video' ? (
                      <video src={item.src} muted autoPlay loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1} />
                    ) : (
                      <img src={item.src} alt="" loading="lazy" decoding="async" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function PortfolioMosaic({ items }) {
  if (!items.length) {
    return <div className="portfolio-empty">Nenhum projeto encontrado nesta categoria.</div>;
  }

  return (
    <div className="portfolio-mosaic portfolio-mosaic-static">
      {items.map((item, index) => (
        <article className={`portfolio-mosaic-card ${index % 7 === 0 ? 'mosaic-featured' : ''}`} key={`${item.type}-${item.src}-${index}`}>
          <div className={`portfolio-mosaic-media ${item.type === 'video' ? 'is-video' : ''}`}>
            {item.type === 'image' ? (
              <img src={item.src} alt={item.label || item.category} loading="lazy" decoding="async" />
            ) : (
              <video src={item.src} muted autoPlay loop playsInline preload="metadata" aria-label={item.label || item.category} tabIndex={-1} />
            )}
            <span className="portfolio-mosaic-type">{item.type === 'video' ? <><Video size={12} /> Vídeo</> : <><ImageIcon size={12} /> Foto</>}</span>
          </div>
          <div className="portfolio-mosaic-caption">
            <span>{item.category}</span>
            <h3>{item.label || item.category}</h3>
          </div>
        </article>
      ))}
    </div>
  );
}

function SectionHeading({ eyebrow, title, centered = false, children }) {
  return (
    <div className={`section-heading ${centered ? 'centered' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedPortfolioCategory, setSelectedPortfolioCategory] = useState('Todas');
  const [showAllCategoryItems, setShowAllCategoryItems] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const canvasRef = useRef(null);

  const portfolioItems = useMemo(() => {
    const images = imageProjects.flatMap((project) =>
      project.images.map((image) => ({
        type: 'image',
        src: `${assets}${image}`,
        label: project.label,
        category: project.category,
      }))
    );
    const videos = videoProjects.map(({ video, label, category }) => ({
      type: 'video',
      src: /^https?:\/\//i.test(video) ? video : encodeURI(`/${video.replace(/^\/+/, '')}`),
      label: label || category,
      category,
    }));
    const combined = [...images, ...videos];
    return [
      ...combined.filter((item) => item.category === 'Formaturas'),
      ...combined.filter((item) => item.category !== 'Formaturas'),
    ];
  }, []);

  const filteredPortfolioItems = useMemo(() => (
    selectedPortfolioCategory === 'Todas'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === selectedPortfolioCategory)
  ), [portfolioItems, selectedPortfolioCategory]);

  const visibleCategoryItems = useMemo(() => (
    showAllCategoryItems ? filteredPortfolioItems : filteredPortfolioItems.slice(0, 5)
  ), [filteredPortfolioItems, showAllCategoryItems]);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        setScrolled(window.scrollY > 18);
        frame = 0;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setLightbox(null);
      if (event.key === 'ArrowRight' && lightbox) setLightbox((prev) => ({ ...prev, index: (prev.index + 1) % prev.items.length }));
      if (event.key === 'ArrowLeft' && lightbox) setLightbox((prev) => ({ ...prev, index: (prev.index - 1 + prev.items.length) % prev.items.length }));
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      const ctx = canvas.getContext('2d');
      ctx.scale(dpr, dpr);

      const w = rect.width, h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const data = [38, 53, 46, 72, 64, 86, 78];
      const labels = ['Estratégia', 'Pesquisa', 'Conteúdo', 'Consistência', 'Comunidade', 'Análise', 'Evolução'];
      const left = 24, right = 18, top = 22, bottom = 42;
      const chartW = w - left - right, chartH = h - top - bottom;

      ctx.font = '11px DM Sans, sans-serif';
      ctx.textAlign = 'center';
      for (let i = 0; i < 4; i++) {
        const y = top + chartH * i / 3;
        ctx.beginPath();
        ctx.strokeStyle = '#ebe6dd';
        ctx.lineWidth = 1;
        ctx.moveTo(left, y);
        ctx.lineTo(w - right, y);
        ctx.stroke();
      }

      const points = data.map((v, i) => ({ x: left + chartW * (i / (data.length - 1)), y: top + chartH * (1 - v / 100) }));
      const gradient = ctx.createLinearGradient(0, top, 0, h - bottom);
      gradient.addColorStop(0, 'rgba(197,168,128,.27)');
      gradient.addColorStop(1, 'rgba(197,168,128,0)');

      ctx.beginPath();
      ctx.moveTo(points[0].x, h - bottom);
      points.forEach(p => ctx.lineTo(p.x, p.y));
      ctx.lineTo(points.at(-1).x, h - bottom);
      ctx.closePath();
      ctx.fillStyle = gradient;
      ctx.fill();

      ctx.beginPath();
      points.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
      ctx.strokeStyle = '#b69a70';
      ctx.lineWidth = 2.5;
      ctx.lineJoin = 'round';
      ctx.stroke();

      points.forEach((p, i) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#fcfbf9';
        ctx.fill();
        ctx.strokeStyle = '#b69a70';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = '#82796c';
        ctx.fillText(labels[i], p.x, h - 15);
      });
    };

    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  const lightboxItems = useMemo(() => lightbox?.items || [], [lightbox]);
  const navigateTo = () => setMenuOpen(false);

  return (
    <>
      <header className={`site-header ${scrolled ? 'header-scrolled' : ''}`}>
        <a className="brand" href="#inicio" aria-label="Sara Almeida, início">
          <img src="/foto-aba.jpeg" alt="" />
          <span>SARA <b>ALMEIDA</b></span>
        </a>

        <button
          className="menu-toggle"
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? 'nav-open' : ''} aria-label="Navegação principal">
          <a href="#inicio" onClick={navigateTo}>Início</a>
          <a className="nav-portfolio-highlight" href="#portfolio" onClick={navigateTo} aria-label="Portfólio"><AnimatedNavLabel>Portfólio</AnimatedNavLabel></a>
          <a href="#biografia" onClick={navigateTo}>Biografia</a>
          <a href="#trajetoria" onClick={navigateTo}>Trajetória</a>
          <a href="#servicos" onClick={navigateTo}>Serviços</a>
          <a className="nav-cta" href="#contato" onClick={navigateTo}>
            Vamos conversar <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-grain" aria-hidden="true" />

          <div className="hero-copy reveal">
            <span className="hero-kicker">
              <span className="status-dot" /> Estratégia, criatividade e conexão
            </span>

            <h1>Marcas fortes<br />começam com <em>boas histórias.</em></h1>

            <p className="hero-description">
              Marketing, conteúdo e criatividade para marcas que querem crescer.
            </p>

            <div className="hero-actions">
              <a className="button button-dark" href="#portfolio">
                Explorar portfólio <ArrowUpRight size={17} />
              </a>
              <a className="text-link" href="#biografia">
                Conheça minha história <ArrowDown size={15} />
              </a>
            </div>

            <div className="hero-footnote">
              <span>01 / 04</span>
              <span className="footnote-line" />
              <span>ESTRATÉGIA DIGITAL</span>
            </div>
          </div>

          <div className="hero-visual reveal">
            <div className="portrait-frame">
              <img
                src="/imagens/perfil2.jpeg"
                alt="Sara Almeida, profissional de marketing digital"
                className="hero-portrait"
                fetchPriority="high"
                decoding="async"
              />
              <div className="portrait-caption">
                <span>Estratégia com propósito.</span>
                <span>Cacimba De Dentro Grande · PB</span>
              </div>
            </div>

            <div className="floating-note">
              <Sparkles size={18} />
              <span>Ideias que<br /><b>movem marcas.</b></span>
            </div>

            <div className="hero-index">S / A <span>—</span> 2026</div>
          </div>

          <a className="scroll-cue" href="#biografia" aria-label="Rolar para a próxima seção">
            <span>ROLE PARA DESCOBRIR</span>
            <ArrowDownRight size={18} />
          </a>
        </section>

        <section className="portfolio-section" id="portfolio">
          <div className="section-wrap">
            <div className="portfolio-heading reveal">
              <div>
                <span className="eyebrow">01 — Portfólio criativo</span>
                <h2>Trabalhos em <em>destaque.</em></h2>
              </div>
              <p>Uma seleção de projetos visuais, campanhas e produções audiovisuais, organizados por segmento.</p>
            </div>

            <PortfolioShowreel items={portfolioItems} />

            <div className="portfolio-filter-wrap reveal">
              <div className="portfolio-filter-heading">
                <span>Explore por categoria</span>
                <small>{filteredPortfolioItems.length} {filteredPortfolioItems.length === 1 ? 'projeto' : 'projetos'}</small>
              </div>
              <CategoryFilterBar
                categories={PORTFOLIO_CATEGORIES}
                activeCategory={selectedPortfolioCategory}
                onSelect={(category) => {
                  setSelectedPortfolioCategory(category);
                  setShowAllCategoryItems(false);
                }}
                variant="light"
                label="Filtrar portfólio por categoria"
              />
            </div>

            <div className="portfolio-content reveal">
              <section className="portfolio-category-section" aria-label={`Projetos: ${selectedPortfolioCategory}`}>
                <div className="portfolio-category-heading">
                  <div>
                    <span>{selectedPortfolioCategory === 'Todas' ? 'Seleção especial · Formaturas em primeiro plano' : 'Projetos selecionados'}</span>
                    <h3>{selectedPortfolioCategory === 'Todas' ? 'Um olhar sobre cada projeto' : selectedPortfolioCategory}</h3>
                  </div>
                  <small>{filteredPortfolioItems.length.toString().padStart(2, '0')} {selectedPortfolioCategory === 'Todas' ? 'mídias' : 'itens'}</small>
                </div>
                <PortfolioMosaic items={visibleCategoryItems} />
                {filteredPortfolioItems.length > 5 && (
                  <div className="portfolio-view-more-wrap">
                    <button
                      type="button"
                      className="portfolio-view-more"
                      onClick={() => setShowAllCategoryItems((current) => !current)}
                      aria-expanded={showAllCategoryItems}
                    >
                      <span>{showAllCategoryItems ? 'Mostrar menos' : 'Ver mais trabalhos da Sara'}</span>
                      <ArrowDownRight size={17} className={showAllCategoryItems ? 'is-rotated' : ''} />
                    </button>
                    <small>{showAllCategoryItems ? `Exibindo ${filteredPortfolioItems.length} trabalhos` : `Exibindo 5 de ${filteredPortfolioItems.length} trabalhos`}</small>
                  </div>
                )}
              </section>
            </div>

            <div className="portfolio-bottom reveal">
              <span>ESTRATÉGIA · DESIGN · CONTEÚDO · AUDIOVISUAL</span>
              <span>PROJETOS ORGANIZADOS POR CATEGORIA</span>
            </div>
          </div>
        </section>

        <section className="intro-section section-wrap reveal" id="biografia">
          <div className="intro-side">
            <span className="eyebrow">02 — Quem sou</span>
            <div className="vertical-rule" />
            <span className="side-note">O lado humano<br />da estratégia.</span>
          </div>

          <div className="intro-main">
            <SectionHeading
              eyebrow="Muito prazer"
              title={<>A paixão por conectar<br /><em>marcas e pessoas.</em></>}
            />
            <div className="intro-body">
              <p>Minha trajetória começou no atendimento e no contato direto com o público. Foi ali que descobri o poder da comunicação para aproximar pessoas e marcas.</p>
              <p>Hoje uno estratégia, fotografia e criação visual para transformar ideias em experiências digitais.</p>
            </div>
            <blockquote>
              “O crescimento sustentável no digital não é fruto do acaso, mas de uma estratégia refinada e bem executada.”
              <span>— Sara Almeida</span>
            </blockquote>
          </div>
        </section>

        <section className="career-section" id="trajetoria">
          <div className="section-wrap career-layout reveal">
            <div className="career-copy">
              <span className="eyebrow">03 — Experiência profissional</span>
              <h2>Resultados que unem<br /><em>dados e criatividade.</em></h2>
              <p>Da fotografia à estratégia digital: experiências que transformam ideias em conteúdo.</p>
              <div className="career-item">
                <span className="career-year">2025</span>
                <div>
                  <h3>Rede Bignordeste</h3>
                  <p>Conteúdo orgânico presencial, stories diários e campanhas voltadas ao varejo, com atenção à comunicação da marca e ao relacionamento com o público.</p>
                </div>
              </div>
              <div className="career-item">
                <span className="career-year">2023</span>
                <div>
                  <h3>Rede Paraíba</h3>
                  <p>Estratégia de conteúdo orgânico para uma rede de supermercados. O trabalho contribuiu para ampliar a presença digital, com registros de até meio milhão de acessos diários no perfil, conforme informado no portfólio original.</p>
                </div>
              </div>
              <a
                href="/CERTIFICADO%20-%20Sara%20de%20Almeida%20Oliveira.pdf"
                target="_blank"
                rel="noreferrer"
                className="text-link certificate-link"
              >
                Ver certificado <ExternalLink size={15} />
              </a>
            </div>
            <div className="career-mosaic">
              {workImages.map(([src, alt], i) => (
                <button
                  className={`mosaic-image mosaic-${i + 1}`}
                  key={src}
                  onClick={() => setLightbox({
                    items: workImages.map(([image, label]) => ({ src: `/${image}`, alt: label })),
                    index: i,
                    title: 'Experiência profissional'
                  })}
                  aria-label={`Ampliar imagem: ${alt}`}
                >
                  <img src={`/${src}`} alt={alt} loading="lazy" />
                </button>
              ))}
              <div className="mosaic-stamp">
                <span>Experiência</span>
                <b>+</b>
                <span>Aprendizado</span>
              </div>
            </div>
          </div>
        </section>

        <section className="services-section section-wrap" id="servicos">
          <div className="services-head reveal">
            <div>
              <span className="eyebrow">04 — O que eu faço</span>
              <h2>Ideias criativas.<br /><em>Intenção estratégica.</em></h2>
            </div>
            <p>Uma combinação de olhar criativo e pensamento estratégico para construir uma comunicação mais consistente para a sua marca.</p>
          </div>
          <div className="services-grid">
            {services.map(({ icon: Icon, title, text }, i) => (
              <article className="service-card reveal" key={title}>
                <div className="service-card-top">
                  <span>0{i + 1}</span>
                  <Icon size={22} strokeWidth={1.5} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
                <a href={WHATSAPP} target="_blank" rel="noreferrer" aria-label={`Conversar sobre ${title}`}>
                  <ArrowUpRight size={18} />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="method-section section-wrap reveal">
          <div className="method-copy">
            <span className="eyebrow">05 — Metodologia</span>
            <h2>Visão estratégica<br />para um digital <em>mais forte.</em></h2>
            <p>Uma presença digital consistente vai além de publicar. Pesquisa, planejamento, conteúdo e análise trabalham juntos para aproximar marcas do público certo.</p>
            <div className="method-points">
              <div>
                <span>01</span>
                <p>
                  <b>Entender</b>
                  <small>Marca, público e objetivos.</small>
                </p>
              </div>
              <div>
                <span>02</span>
                <p>
                  <b>Criar</b>
                  <small>Conteúdo com intenção e identidade.</small>
                </p>
              </div>
              <div>
                <span>03</span>
                <p>
                  <b>Aprimorar</b>
                  <small>Observar, aprender e evoluir.</small>
                </p>
              </div>
            </div>
          </div>
          <div className="chart-card">
            <div className="chart-card-heading">
              <div>
                <span className="eyebrow">Ciclo de trabalho</span>
                <h3>Estratégia em movimento</h3>
              </div>
              <BarChart3 size={22} />
            </div>
            <canvas
              ref={canvasRef}
              className="strategy-chart"
              aria-label="Ilustração conceitual do processo de estratégia, criação e evolução"
              role="img"
            />
            <div className="chart-note">
              <span className="chart-dot" /> Processo contínuo de melhoria <span className="chart-note-end">S / A</span>
            </div>
            <p className="chart-disclaimer">Visual ilustrativo da metodologia — não representa métricas reais de desempenho.</p>
          </div>
        </section>

        <section className="contact-section" id="contato">
          <div className="contact-orbit orbit-one" />
          <div className="contact-orbit orbit-two" />
          <div className="contact-inner reveal">
            <span className="eyebrow">06 — Vamos conversar</span>
            <h2>Sua próxima ideia<br />pode começar <em>aqui.</em></h2>
            <p>Quer fortalecer a presença digital da sua marca, criar conteúdo ou tirar dúvidas sobre um projeto? Vamos conversar sobre o que você precisa.</p>
            <a className="button button-light" href={WHATSAPP} target="_blank" rel="noreferrer">
              Falar com Sara pelo WhatsApp <ArrowUpRight size={18} />
            </a>
            <div className="contact-signature">Sara Almeida <span>Marketing Digital &amp; Social Media</span></div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href="#inicio">
          <img src="/foto-aba.jpeg" alt="" />
          <span>SARA <b>ALMEIDA</b></span>
        </a>
        <p>Estratégia, criatividade e conexão.</p>
        <div className="footer-links">
          <a href="https://www.instagram.com/saradealmeidaa/" target="_blank" rel="noreferrer">
            <Instagram size={16} /> Instagram
          </a>
          <a href={WHATSAPP} target="_blank" rel="noreferrer">
            <MessageCircle size={16} /> WhatsApp
          </a>
          <a href="mailto:saraalmeida878@gmail.com">
            <Mail size={16} /> E-mail
          </a>
        </div>
        <span className="copyright">© {new Date().getFullYear()} Sara Almeida. Todos os direitos reservados.</span>
      </footer>

      <nav className="mobile-dock" aria-label="Atalhos de navegação">
        <a href="#inicio" onClick={navigateTo}><House size={19} /><span>Início</span></a>
        <a className="mobile-dock-portfolio" href="#portfolio" onClick={navigateTo} aria-label="Portfólio"><Images size={19} /><AnimatedNavLabel>Portfólio</AnimatedNavLabel></a>
        <a href="#biografia" onClick={navigateTo}><UserRound size={19} /><span>Biografia</span></a>
        <a href="#servicos" onClick={navigateTo}><BriefcaseBusiness size={19} /><span>Serviços</span></a>
        <a href="#contato" onClick={navigateTo}><MessageCircle size={19} /><span>Contato</span></a>
      </nav>

      <a
        className="sara-chat-float"
        href={WHATSAPP}
        target="_blank"
        rel="noreferrer"
        aria-label="Chamar Sara pelo WhatsApp e conversar sobre seu projeto"
      >
        <span className="sara-chat-avatar-wrap">
          <img className="sara-chat-avatar" src="/imagens/perfil2.jpeg" alt="Sara Almeida" loading="lazy" />
          <span className="sara-chat-online" aria-hidden="true" />
        </span>
        <span className="sara-chat-copy">
          <span className="sara-chat-kicker">Vamos tirar sua ideia do papel?</span>
          <span className="sara-chat-title">Converse com a Sara</span>
          <span className="sara-chat-subtitle">Conte o que você está planejando ✨</span>
        </span>
        <span className="sara-chat-action" aria-hidden="true"><MessageCircle size={19} /></span>
      </a>

      {lightbox && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onMouseDown={(e) => { if (e.target === e.currentTarget) setLightbox(null); }}
        >
          <button className="lightbox-close" onClick={() => setLightbox(null)} aria-label="Fechar imagem">
            <X />
          </button>
          <button
            className="lightbox-nav lightbox-prev"
            onClick={() => setLightbox((prev) => ({ ...prev, index: (prev.index - 1 + prev.items.length) % prev.items.length }))}
            aria-label="Imagem anterior"
          >
            <ArrowLeft />
          </button>
          <div className="lightbox-content">
            {lightboxItems[lightbox.index]?.src && (
              <img src={lightboxItems[lightbox.index].src} alt={lightboxItems[lightbox.index].alt} />
            )}
            <p>{lightbox.title}</p>
          </div>
          <button
            className="lightbox-nav lightbox-next"
            onClick={() => setLightbox((prev) => ({ ...prev, index: (prev.index + 1) % prev.items.length }))}
            aria-label="Próxima imagem"
          >
            <ArrowRight />
          </button>
        </div>
      )}
    </>
  );
}

export default App;