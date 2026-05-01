import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  Users, 
  Clock, 
  Layers, 
  Laptop, 
  Cpu, 
  Layout, 
  TrendingUp, 
  Settings, 
  Shield, 
  Rocket,
  Moon,
  Sun,
  MessageCircle,
  ArrowRight,
  Menu,
  X
} from 'lucide-react';
import { motion } from 'framer-motion';

const App = () => {
  const [isDark, setIsDark] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setIsDark(savedTheme === 'dark');
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark ? 'dark' : 'light';
    setIsDark(!isDark);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  return (
    <div className="app-container">
      <nav>
        <div className="container">
          <a href="#" className="logo">Alex Tayron</a>
          
          <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            <li><a href="#solucoes" className="nav-link" onClick={() => setIsMenuOpen(false)}>Soluções</a></li>
            <li><a href="#projetos" className="nav-link" onClick={() => setIsMenuOpen(false)}>Portfólio</a></li>
            <li><a href="#processo" className="nav-link" onClick={() => setIsMenuOpen(false)}>Processo</a></li>
            <li><a href="#sobre" className="nav-link" onClick={() => setIsMenuOpen(false)}>Sobre</a></li>
          </ul>

          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <button className="theme-toggle" onClick={toggleTheme} aria-label="Alternar tema">
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <a href="https://wa.me/5531987294232" className="btn btn-primary hide-mobile">WhatsApp</a>
            <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="hero" id="home">
          <div className="container hero-flex">
            <motion.div 
              className="hero-content"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1>Seu site não está trazendo clientes? Eu transformo ele em uma <span>máquina de vendas.</span></h1>
              <p>Criação de sites rápidos, automações inteligentes e sistemas personalizados para atrair mais clientes e economizar seu tempo.</p>
              <div className="hero-btns">
                <a href="#contato" className="btn btn-primary">Quero mais clientes</a>
                <a href="https://wa.me/5531987294232" className="btn btn-outline">
                  <MessageCircle size={18} /> Falar no WhatsApp
                </a>
              </div>
            </motion.div>
            <motion.div 
              className="hero-visual"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <img src="/hero-bg.png" alt="Tecnologia" className="hero-image" />
            </motion.div>
          </div>
        </section>

        {/* Problem Section */}
        <section id="problemas">
          <div className="container">
            <div className="section-header">
              <span>Perdas Invisíveis</span>
              <h2>Seu negócio pode estar perdendo dinheiro e você nem percebe</h2>
            </div>
            <div className="cards-grid">
              {[
                { icon: <Zap size={24} />, title: "Site Lento", text: "Clientes abandonam seu site em segundos se ele não carregar instantaneamente." },
                { icon: <Users size={24} />, title: "Zero Leads", text: "Ter tráfego sem conversão é como ter uma loja linda com a porta trancada." },
                { icon: <Clock size={24} />, title: "Trabalho Manual", text: "Sua equipe gasta horas em tarefas repetitivas que poderiam ser automatizadas." },
                { icon: <Layers size={24} />, title: "Sem Integração", text: "Dados perdidos entre planilhas e e-mails criam caos operacional." }
              ].map((item, index) => (
                <motion.div 
                  key={index} 
                  className="card"
                  {...fadeInUp}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="card-icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Solutions Section */}
        <section id="solucoes">
          <div className="container">
            <div className="section-header">
              <span>Estratégia Digital</span>
              <h2>Eu resolvo isso com tecnologia e estratégia</h2>
            </div>
            <div className="cards-grid">
              {[
                { icon: <Laptop size={24} />, title: "Sites de Alta Conversão", text: "Desenvolvimento de Landing Pages e sites institucionais otimizados para SEO e experiência do usuário." },
                { icon: <Cpu size={24} />, title: "Automações Inteligentes", text: "Conectamos suas ferramentas favoritas (CRM, WhatsApp, E-mail) para criar fluxos de trabalho autônomos." },
                { icon: <Layout size={24} />, title: "Plataformas Custom", text: "Sistemas de gestão, áreas de membros e dashboards personalizados para necessidades específicas." }
              ].map((item, index) => (
                <motion.div 
                  key={index} 
                  className="card"
                  {...fadeInUp}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="card-icon">{item.icon}</div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section id="beneficios">
          <div className="container features-flex">
            <motion.div 
              className="feature-content"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="section-header" style={{ textAlign: 'left' }}>
                <h2>O que muda no seu negócio</h2>
              </div>
              <div className="feature-list">
                {[
                  { icon: <TrendingUp size={16} />, title: "Mais Clientes", text: "Sua estrutura digital passa a trabalhar como um vendedor 24/7, captando leads qualificados." },
                  { icon: <Settings size={16} />, title: "Menos Trabalho Manual", text: "Automatize o que é chato e foque no que realmente traz dinheiro para a sua empresa." },
                  { icon: <Shield size={16} />, title: "Profissionalismo", text: "Uma presença digital impecável que gera autoridade imediata frente à concorrência." },
                  { icon: <Rocket size={16} />, title: "Tempo para Crescer", text: "Libere sua agenda e a de sua equipe para pensar estrategicamente no futuro do negócio." }
                ].map((item, index) => (
                  <div key={index} className="feature-item">
                    <div className="feature-icon">{item.icon}</div>
                    <div className="feature-text">
                      <h4>{item.title}</h4>
                      <p>{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div 
              className="feature-visual"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800" alt="Dashboard" className="hero-image" />
            </motion.div>
          </div>
        </section>

        {/* Portfolio Section */}
        <section id="projetos">
          <div className="container">
            <div className="section-header">
              <h2>Projetos realizados</h2>
              <p>Resultados reais entregues para empresas de diversos setores.</p>
            </div>
            <div className="portfolio-grid">
              {[
                { 
                  img: "/projects/finance.png", 
                  tag: "React / Node.js", 
                  title: "Couple-finance",
                  desc: "Gestão financeira completa com dashboards inteligentes e controle de investimentos.",
                  link: "https://atlas-finance-ten.vercel.app/dashboard"
                },
                { 
                  img: "/projects/stilocv.png", 
                  tag: "Institucional", 
                  title: "Stilo Comunicação Visual",
                  desc: "Site institucional para empresa com +14 anos de mercado, focado em autoridade e captação.",
                  link: "https://stilocv.com.br"
                },
                { 
                  img: "/projects/barbabrutal.png", 
                  tag: "Next.js / Tailwind", 
                  title: "Barba Brutal",
                  desc: "Sistema completo de agendamento e gestão para barbearias.",
                  link: "https://barba-brutal-frontent.vercel.app/"
                },
                { 
                  img: "/projects/gameshop.png", 
                  tag: "HTML / CSS", 
                  title: "Game Shop EBAC",
                  desc: "E-commerce de games focado em performance e conversão.",
                  link: "/projects/gameshop/index.html"
                },
                { 
                  img: "/projects/restaurante.png", 
                  tag: "HTML / CSS", 
                  title: "Restaurante Elite",
                  desc: "Landing page gastronômica com menu interativo e reservas.",
                  link: "/projects/Restaurante-ebac/index.html"
                },
                { 
                  img: "/projects/semcessar.png", 
                  tag: "Full-Stack", 
                  title: "Sem Cessar",
                  desc: "Aplicativo de oração e comunidade com foco em UX/UI moderna.",
                  link: "/projects/semcessar/index.html"
                },
                { 
                  img: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&q=80&w=800", 
                  tag: "Frontend", 
                  title: "Curso de Violão",
                  desc: "Landing page para curso de música com design limpo e direto.",
                  link: "/projects/violao/index.html"
                }
              ].map((project, index) => (
                <motion.div 
                  key={index} 
                  className="portfolio-card"
                  {...fadeInUp}
                  transition={{ delay: index * 0.1 }}
                >
                  <img src={project.img} alt={project.title} className="portfolio-image" />
                  <div className="portfolio-info">
                    <span className="portfolio-tag">{project.tag}</span>
                    <h3>{project.title}</h3>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>{project.desc}</p>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="portfolio-link">
                        Preview <ArrowRight size={16} />
                      </a>
                      <a href="https://github.com/AlexTayron" target="_blank" rel="noopener noreferrer" className="portfolio-link" style={{ opacity: 0.6 }}>
                        Código
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div 
              className="text-center" 
              style={{ marginTop: '3rem' }}
              {...fadeInUp}
            >
              <a href="https://github.com/AlexTayron" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Ver Todos os Projetos <ArrowRight size={18} />
              </a>
            </motion.div>
          </div>
        </section>

        {/* Process Section */}
        <section id="processo">
          <div className="container">
            <div className="section-header">
              <h2>Como funciona</h2>
              <p>Um processo claro e sem fricção para levar seu negócio ao próximo nível.</p>
            </div>
            <div className="process-grid">
              {[
                { step: 1, title: "Entendimento", text: "Análise profunda dos seus processos e objetivos comerciais." },
                { step: 2, title: "Desenvolvimento", text: "Construção agilizada com tecnologias modernas e acompanhamento." },
                { step: 3, title: "Entrega", text: "Lançamento, treinamento e validação dos resultados obtidos." }
              ].map((item, index) => (
                <motion.div 
                  key={index} 
                  className="process-item"
                  {...fadeInUp}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="process-number">{item.step}</div>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="sobre">
          <div className="container about-flex">
            <motion.div 
              className="about-visual"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <img src="/profile-real.jpg" alt="Alex Tayron" className="about-photo" />
            </motion.div>
            <div className="about-content">
              <span className="about-badge">Quem está por trás</span>
              <h2>Alex Tayron</h2>
              <p>Sou Alex Tayron. Desenvolvedor, especialista em automações e sistemas com um único objetivo: gerar mais clientes e reduzir trabalho manual no seu negócio. Acredito que a tecnologia deve servir ao negócio, não o contrário.</p>
              <p>Com foco em arquitetura de software e experiência do usuário, meu trabalho é eliminar o ruído técnico e entregar o que importa: crescimento sustentável e eficiência operacional.</p>
              <div className="about-stats">
                <div className="stat">
                  <h5>50+</h5>
                  <p>Projetos Entregues</p>
                </div>
                <div className="stat">
                  <h5>10k+</h5>
                  <p>Horas de Código</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="container">
          <motion.div 
            className="cta-box"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>Pronto para ter mais clientes?</h2>
            <p>Seu site não é apenas sua vitrine, é sua ferramenta de escala.</p>
            <div className="cta-btns">
              <a href="mailto:alextayron@gmail.com" className="btn btn-white">Quero um orçamento</a>
              <a href="https://wa.me/5531987294232" className="btn btn-ghost">
                <MessageCircle size={18} /> Falar no WhatsApp
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      <footer>
        <div className="container">
          <div className="footer-top">
            <div className="logo">Alex Tayron</div>
            <div className="footer-links">
              <a href="#solucoes" className="footer-link">Soluções</a>
              <a href="#projetos" className="footer-link">Portfólio</a>
              <a href="#sobre" className="footer-link">Sobre</a>
              <a href="https://wa.me/5531987294232" target="_blank" rel="noopener noreferrer" className="footer-link">WhatsApp</a>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="footer-socials">
              <a href="https://www.instagram.com/alextayron_/" target="_blank" rel="noopener noreferrer" style={{ marginRight: '1.5rem' }}>Instagram</a>
              <a href="https://www.linkedin.com/in/alextayron/" target="_blank" rel="noopener noreferrer" style={{ marginRight: '1.5rem' }}>LinkedIn</a>
              <a href="https://github.com/AlexTayron" target="_blank" rel="noopener noreferrer">GitHub</a>
            </div>
            <span>© 2026 Alex Tayron. Todos os direitos reservados.</span>
          </div>
        </div>
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
        }

        @media (max-width: 768px) {
          .mobile-menu-btn {
            display: block;
          }

          .nav-links {
            display: none;
            position: absolute;
            top: var(--nav-height);
            left: 0;
            width: 100%;
            background: var(--bg-primary);
            padding: 2rem;
            flex-direction: column;
            border-bottom: 1px solid var(--border-color);
            z-index: 100;
          }

          .nav-links.active {
            display: flex;
          }

          .hide-mobile {
            display: none;
          }
        }
      `}} />
    </div>
  );
};

export default App;
