
'use client';

import { useEffect } from 'react';
import Script from 'next/script';

export default function LandingPage() {
  useEffect(() => {
    // Intersection Observer for animations
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.fade-up').forEach((el) => {
      observer.observe(el);
    });
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        :root {
            /* Colors */
            --bg-white: #FFFFFF;
            --bg-off-white: #F9FAFB;
            --primary: #4F46E5;
            --primary-hover: #4338CA;
            --primary-light: #E0E7FF;
            --text-dark: #111827;
            --text-gray: #6B7280;
            --border-light: #E5E7EB;
            
            /* Radius */
            --radius-sm: 8px;
            --radius-md: 12px;
            --radius-lg: 16px;
            --radius-xl: 24px;
            --radius-full: 9999px;
            
            /* Transitions */
            --transition: all 0.2s ease-in-out;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Inter', sans-serif;
            background-color: var(--bg-white);
            color: var(--text-dark);
            line-height: 1.5;
            overflow-x: hidden;
            -webkit-font-smoothing: antialiased;
        }

        h1, h2, h3, h4 {
            color: var(--text-dark);
            letter-spacing: -0.03em;
            font-weight: 700;
        }

        a {
            text-decoration: none;
            color: inherit;
        }

        ul {
            list-style: none;
        }

        /* Utility Classes */
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 24px;
        }

        .text-center { text-align: center; }
        
        .pill-badge {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 8px 16px;
            background-color: var(--bg-white);
            color: var(--text-dark);
            border-radius: var(--radius-full);
            font-size: 0.875rem;
            font-weight: 600;
            margin-bottom: 32px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.05);
            border: 1px solid var(--border-light);
        }
        
        .pill-badge .icon-wrap {
            color: var(--primary);
            display: flex;
            align-items: center;
        }

        /* Buttons */
        .btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 12px 24px;
            border-radius: var(--radius-sm);
            font-weight: 600;
            font-size: 0.95rem;
            cursor: pointer;
            transition: var(--transition);
            border: none;
            gap: 8px;
        }

        .btn-primary {
            background-color: var(--primary);
            color: var(--bg-white);
        }

        .btn-primary:hover {
            background-color: var(--primary-hover);
        }

        .btn-outline {
            background-color: var(--bg-white);
            color: var(--text-dark);
            border: 1px solid var(--border-light);
        }

        .btn-outline:hover {
            border-color: var(--text-gray);
            background-color: var(--bg-off-white);
        }
        
        .btn-text {
            color: var(--text-dark);
            font-weight: 600;
            background: none;
        }
        
        .btn-text:hover {
            color: var(--primary);
        }

        /* Navigation */
        nav {
            padding: 20px 0;
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            z-index: 100;
            background-color: var(--bg-white);
        }

        .nav-container {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .logo {
            font-size: 1.25rem;
            font-weight: 800;
            display: flex;
            align-items: center;
            gap: 8px;
            color: var(--text-dark);
        }
        
        .logo-icon {
            width: 28px;
            height: 28px;
            background-color: var(--text-dark);
            border-radius: 6px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
        }

        .nav-links {
            display: flex;
            gap: 32px;
        }

        .nav-links a {
            font-size: 0.95rem;
            font-weight: 500;
            color: var(--text-gray);
            transition: var(--transition);
            display: flex;
            align-items: center;
            gap: 4px;
        }

        .nav-links a:hover {
            color: var(--text-dark);
        }

        @media (max-width: 768px) {
            .nav-links { display: none; }
        }

        /* Hero Section */
        .hero {
            padding: 160px 0 60px;
            text-align: center;
            position: relative;
            background-color: var(--bg-white);
        }
        
        .hero-content {
            max-width: 900px;
            margin: 0 auto;
        }

        .hero h1 {
            font-size: clamp(3rem, 6vw, 4.5rem);
            font-weight: 800;
            line-height: 1.1;
            margin-bottom: 24px;
            color: var(--text-dark);
        }
        
        .hero h1 .highlight {
            color: var(--primary);
        }

        .hero p {
            font-size: 1.125rem;
            color: var(--text-gray);
            max-width: 700px;
            margin: 0 auto 40px;
        }

        .hero-btns {
            display: flex;
            gap: 16px;
            justify-content: center;
            margin-bottom: 40px;
        }
        
        @media (max-width: 500px) {
            .hero-btns { flex-direction: column; }
        }
        
        .works-with {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 16px;
            color: var(--text-gray);
            font-size: 0.875rem;
            margin-bottom: 60px;
        }
        
        .works-with-logos {
            display: flex;
            gap: 16px;
        }
        
        .works-with-logos i {
            color: var(--text-gray);
            width: 20px;
            opacity: 0.7;
        }

        /* Mockup */
        .hero-mockup-wrapper {
            position: relative;
            max-width: 1000px;
            margin: 0 auto;
            /* Fade out effect at the bottom */
            -webkit-mask-image: linear-gradient(to bottom, black 60%, transparent 100%);
            mask-image: linear-gradient(to bottom, black 60%, transparent 100%);
            height: 500px;
            overflow: hidden;
        }
        
        .mockup-layer {
            position: absolute;
            top: 0;
            left: 50%;
            transform: translateX(-50%);
            width: 100%;
            border-radius: var(--radius-lg);
            background-color: var(--bg-white);
            border: 1px solid var(--border-light);
            box-shadow: 0 10px 40px rgba(0,0,0,0.05);
        }
        
        .mockup-back-1 {
            width: 85%;
            top: 20px;
            height: 400px;
            opacity: 0.6;
            z-index: 1;
        }
        
        .mockup-back-2 {
            width: 92%;
            top: 40px;
            height: 420px;
            opacity: 0.8;
            z-index: 2;
        }
        
        .mockup-front {
            width: 100%;
            top: 60px;
            height: 450px;
            z-index: 3;
            display: flex;
            overflow: hidden;
            box-shadow: 0 20px 50px rgba(0,0,0,0.1);
        }
        
        /* Inner Mockup Styling (based on the image) */
        .mk-sidebar {
            width: 220px;
            border-right: 1px solid var(--border-light);
            padding: 24px 16px;
            background-color: var(--bg-white);
        }
        
        .mk-user {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 32px;
        }
        
        .mk-avatar {
            width: 32px;
            height: 32px;
            border-radius: 50%;
            background-color: var(--border-light);
        }
        
        .mk-nav-title {
            font-size: 0.75rem;
            color: var(--text-gray);
            font-weight: 600;
            margin-bottom: 12px;
            margin-top: 24px;
            text-transform: uppercase;
            letter-spacing: 0.05em;
        }
        
        .mk-nav-item {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 8px 12px;
            border-radius: var(--radius-sm);
            color: var(--text-gray);
            font-size: 0.875rem;
            font-weight: 500;
            margin-bottom: 4px;
        }
        
        .mk-nav-item.active {
            background-color: var(--primary-light);
            color: var(--primary);
        }
        
        .mk-main {
            flex: 1;
            padding: 24px;
            background-color: var(--bg-off-white);
        }
        
        .mk-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 24px;
        }
        
        .mk-title {
            font-size: 1.5rem;
            font-weight: 700;
        }
        
        .mk-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 16px;
        }
        
        .mk-card {
            background-color: var(--bg-white);
            border-radius: var(--radius-md);
            padding: 20px;
            border: 1px solid var(--border-light);
        }
        
        .mk-card-title {
            font-size: 0.875rem;
            color: var(--text-gray);
            font-weight: 600;
            margin-bottom: 16px;
        }
        
        .mk-stat {
            font-size: 2rem;
            font-weight: 700;
        }
        
        .mk-bar-chart {
            display: flex;
            align-items: flex-end;
            gap: 12px;
            height: 120px;
            margin-top: 16px;
            border-bottom: 1px solid var(--border-light);
        }
        
        .mk-bar {
            flex: 1;
            background-color: var(--primary);
            border-radius: 4px 4px 0 0;
        }

        /* Stats Section */
        .stats {
            padding: 40px 0 80px;
            border-bottom: 1px solid var(--border-light);
        }
        
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 24px;
            text-align: center;
        }
        
        @media (max-width: 768px) {
            .stats-grid { grid-template-columns: repeat(2, 1fr); gap: 40px; }
        }
        
        .stat-item h3 {
            font-size: 2.5rem;
            font-weight: 800;
            margin-bottom: 8px;
        }
        
        .stat-item p {
            color: var(--text-gray);
            font-size: 0.875rem;
            font-weight: 500;
        }

        /* Section Global Styles */
        .section {
            padding: 100px 0;
        }

        .section-header {
            text-align: center;
            max-width: 700px;
            margin: 0 auto 60px;
        }

        .section-header h2 {
            font-size: 2.5rem;
            font-weight: 800;
            margin-bottom: 16px;
        }

        .section-header p {
            color: var(--text-gray);
            font-size: 1.125rem;
        }

        /* Features / Advantage Grid */
        .features-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
            gap: 32px;
        }

        .feature-card {
            padding: 32px;
            border-radius: var(--radius-lg);
            background-color: var(--bg-white);
            border: 1px solid var(--border-light);
            transition: var(--transition);
        }

        .feature-card:hover {
            box-shadow: 0 10px 30px rgba(0,0,0,0.05);
            border-color: var(--primary);
        }

        .feature-icon {
            width: 48px;
            height: 48px;
            background-color: var(--primary-light);
            color: var(--primary);
            border-radius: var(--radius-sm);
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 24px;
        }

        .feature-card h3 {
            font-size: 1.25rem;
            margin-bottom: 12px;
        }

        .feature-card p {
            color: var(--text-gray);
            font-size: 0.95rem;
        }

        /* Testimonials */
        .testimonials {
            background-color: var(--bg-off-white);
        }
        
        .testi-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 24px;
        }
        
        @media (max-width: 900px) {
            .testi-grid { grid-template-columns: 1fr; }
        }
        
        .testi-card {
            background-color: var(--bg-white);
            padding: 32px;
            border-radius: var(--radius-md);
            border: 1px solid var(--border-light);
        }
        
        .testi-text {
            font-size: 1rem;
            color: var(--text-dark);
            margin-bottom: 24px;
            font-weight: 500;
        }
        
        .testi-author {
            display: flex;
            align-items: center;
            gap: 12px;
        }
        
        .testi-avatar {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background-color: var(--border-light);
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: 600;
            font-size: 0.875rem;
            color: var(--text-gray);
        }
        
        .testi-author-info h4 {
            font-size: 0.875rem;
            font-weight: 700;
        }
        
        .testi-author-info p {
            font-size: 0.75rem;
            color: var(--text-gray);
        }

        /* Pricing */
        .pricing-grid {
            display: flex;
            justify-content: center;
            gap: 24px;
            max-width: 900px;
            margin: 0 auto;
            flex-wrap: wrap;
        }

        .price-card {
            background-color: var(--bg-white);
            border: 1px solid var(--border-light);
            padding: 40px;
            border-radius: var(--radius-lg);
            flex: 1;
            min-width: 300px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.02);
            position: relative;
        }

        .price-card.popular {
            border: 2px solid var(--primary);
            box-shadow: 0 20px 40px rgba(0,102,255,0.1);
        }

        .popular-badge {
            position: absolute;
            top: -12px;
            left: 50%;
            transform: translateX(-50%);
            background-color: var(--primary);
            color: var(--bg-white);
            padding: 4px 16px;
            border-radius: var(--radius-full);
            font-size: 0.75rem;
            font-weight: 700;
        }

        .price-card h3 {
            font-size: 1.25rem;
            font-weight: 700;
            margin-bottom: 8px;
        }

        .price-card .desc {
            color: var(--text-gray);
            font-size: 0.875rem;
            margin-bottom: 24px;
            min-height: 40px;
        }

        .price {
            font-size: 3rem;
            font-weight: 800;
            margin-bottom: 24px;
            display: flex;
            align-items: baseline;
            gap: 4px;
        }

        .price span {
            font-size: 0.875rem;
            font-weight: 500;
            color: var(--text-gray);
        }

        .features-list {
            margin-bottom: 32px;
        }

        .features-list li {
            display: flex;
            align-items: center;
            gap: 12px;
            margin-bottom: 16px;
            color: var(--text-dark);
            font-size: 0.875rem;
            font-weight: 500;
        }

        .features-list i {
            color: var(--primary);
        }

        /* Final CTA */
        .final-cta {
            padding: 100px 0;
            text-align: center;
            background-color: var(--bg-off-white);
            border-top: 1px solid var(--border-light);
        }

        .final-cta h2 {
            font-size: clamp(2rem, 4vw, 3rem);
            margin-bottom: 32px;
            max-width: 700px;
            margin-left: auto;
            margin-right: auto;
        }

        /* Footer */
        footer {
            padding: 60px 0 40px;
            background-color: var(--bg-white);
        }

        .footer-grid {
            display: grid;
            grid-template-columns: 2fr 1fr 1fr 1fr;
            gap: 48px;
            margin-bottom: 40px;
        }
        
        @media (max-width: 768px) {
            .footer-grid { grid-template-columns: 1fr; }
        }

        .footer-col h4 {
            font-size: 0.95rem;
            font-weight: 700;
            margin-bottom: 20px;
        }

        .footer-col ul {
            display: flex;
            flex-direction: column;
            gap: 16px;
        }
        
        .footer-col a {
            color: var(--text-gray);
            font-size: 0.875rem;
            transition: var(--transition);
            font-weight: 500;
        }

        .footer-col a:hover {
            color: var(--text-dark);
        }

        .footer-bottom {
            padding-top: 24px;
            border-top: 1px solid var(--border-light);
            display: flex;
            justify-content: space-between;
            align-items: center;
            color: var(--text-gray);
            font-size: 0.875rem;
        }
        
        @media (max-width: 600px) {
            .footer-bottom { flex-direction: column; gap: 16px; text-align: center; }
        }

        /* Animations */
        .fade-up {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.5s ease-out, transform 0.5s ease-out;
        }

        .fade-up.visible {
            opacity: 1;
            transform: translateY(0);
        }
        
        .delay-1 { transition-delay: 0.1s; }
        .delay-2 { transition-delay: 0.2s; }

    ` }} />
      <Script 
        src="https://unpkg.com/lucide@latest" 
        onLoad={() => {
            if (window.lucide) {
                window.lucide.createIcons();
            }
        }}
      />
      
      <div className="landing-wrapper">
        

    {/**/}
    <nav>
        <div className="container">
            <div className="nav-container">
                <a href="#" className="logo">
                    <div className="logo-icon"><i data-lucide="target" style={{"width":"18px"}}></i></div>
                    ProspecTrack
                </a>
                <ul className="nav-links">
                    <li><a href="#probleme">Accueil</a></li>
                    <li><a href="#fonctionnalites">Fonctionnalités <i data-lucide="chevron-down" style={{"width":"14px"}}></i></a></li>
                    <li><a href="#">Blog</a></li>
                    <li><a href="#tarifs">Tarifs</a></li>
                    <li><a href="#">Contact</a></li>
                </ul>
                <div className="nav-cta" style={{"display":"flex","gap":"12px","alignItems":"center"}}>
                    <a href="/login" className="btn-text">S'inscrire</a>
                    <a href="/login" className="btn btn-primary">Réserver une démo</a>
                </div>
            </div>
        </div>
    </nav>

    {/**/}
    <section className="hero">
        <div className="container hero-content">
            <div className="fade-up">
                <div className="pill-badge">
                    <div className="icon-wrap"><i data-lucide="trending-up" style={{"width":"16px","marginRight":"8px"}}></i></div>
                    Optimisez vos relances de 30%
                </div>
                <h1>Ne perdez plus jamais un <br /><span className="highlight">Seul Prospect</span></h1>
                <p>Gérez vos prospects, suivez vos relances et optimisez vos ventes — tout cela depuis un tableau de bord intuitif conçu pour les freelances.</p>
                <div className="hero-btns">
                    <a href="/login" className="btn btn-primary">Commencer gratuitement</a>
                    <a href="/login" className="btn btn-outline">Voir la démo</a>
                </div>
                
                <div className="works-with" style={{ gap: '24px', fontWeight: 500 }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><i data-lucide="check-circle-2" style={{ width: '16px', color: 'var(--primary)' }}></i> Sans installation</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><i data-lucide="shield-check" style={{ width: '16px', color: 'var(--primary)' }}></i> Données sécurisées</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><i data-lucide="unlock" style={{ width: '16px', color: 'var(--primary)' }}></i> Sans engagement</span>
                </div>
            </div>

            {/**/}
            <div className="hero-mockup-wrapper fade-up delay-1">
                <div className="mockup-layer mockup-back-1"></div>
                <div className="mockup-layer mockup-back-2"></div>
                <div className="mockup-layer mockup-front">
                    {/**/}
                    <div className="mk-sidebar">
                        <div className="mk-user">
                            <div className="mk-avatar">
                                <i data-lucide="user" style={{"width":"16px","color":"var(--text-gray)"}}></i>
                            </div>
                            <div>
                                <div style={{"fontSize":"0.875rem","fontWeight":"700"}}>Alex Freelance</div>
                                <div style={{"fontSize":"0.75rem","color":"var(--text-gray)"}}>Admin</div>
                            </div>
                        </div>
                        
                        <div className="mk-nav-item active">
                            <i data-lucide="layout-dashboard" style={{"width":"16px"}}></i> Overview
                        </div>
                        
                        <div className="mk-nav-title">DAILY OPERATION</div>
                        <div className="mk-nav-item">
                            <i data-lucide="users" style={{"width":"16px"}}></i> Prospects <span style={{"background":"#EF4444","color":"white","fontSize":"10px","padding":"2px 6px","borderRadius":"10px","marginLeft":"auto"}}>5</span>
                        </div>
                        <div className="mk-nav-item">
                            <i data-lucide="calendar" style={{"width":"16px"}}></i> Relances
                        </div>
                        <div className="mk-nav-item">
                            <i data-lucide="message-square" style={{"width":"16px"}}></i> Messages IA
                        </div>
                        
                        <div className="mk-nav-title">ACCOUNTING</div>
                        <div className="mk-nav-item">
                            <i data-lucide="pie-chart" style={{"width":"16px"}}></i> Pipeline
                        </div>
                    </div>
                    
                    {/**/}
                    <div className="mk-main">
                        <div className="mk-header">
                            <div className="mk-title">Dashboard</div>
                            <div style={{"display":"flex","gap":"16px","alignItems":"center","color":"var(--text-gray)"}}>
                                <i data-lucide="search" style={{"width":"16px"}}></i>
                                <i data-lucide="bell" style={{"width":"16px"}}></i>
                                <div style={{"border":"1px solid var(--border-light)","padding":"4px 12px","borderRadius":"var(--radius-full)","fontSize":"0.75rem","fontWeight":"600","display":"flex","alignItems":"center","gap":"8px"}}>
                                    <i data-lucide="calendar" style={{"width":"12px"}}></i> Tue 12 March
                                </div>
                            </div>
                        </div>
                        
                        <div className="mk-grid">
                            <div className="mk-card" style={{"gridColumn":"span 1"}}>
                                <div style={{"display":"flex","justifyContent":"space-between"}}>
                                    <div>
                                        <div className="mk-card-title">Prospects actifs</div>
                                        <div className="mk-stat">126 <span style={{"fontSize":"0.75rem","color":"#10B981","fontWeight":"600"}}>↑ 20%</span></div>
                                    </div>
                                    <div>
                                        <div className="mk-card-title" style={{"marginBottom":"4px"}}>À relancer</div>
                                        <div className="mk-stat">36 <span style={{"fontSize":"0.75rem","color":"#EF4444","fontWeight":"600"}}>↓ 10%</span></div>
                                    </div>
                                </div>
                                
                                <div className="mk-bar-chart">
                                    <div className="mk-bar" style={{"height":"40%"}}></div>
                                    <div className="mk-bar" style={{"height":"80%"}}></div>
                                    <div className="mk-bar" style={{"height":"60%"}}></div>
                                    <div className="mk-bar" style={{"height":"100%"}}></div>
                                    <div className="mk-bar" style={{"height":"50%"}}></div>
                                </div>
                                <div style={{"display":"flex","justifyContent":"space-between","marginTop":"8px","fontSize":"0.75rem","color":"var(--text-gray)"}}>
                                    <span>Nov</span><span>Dec</span><span>Jan</span><span>Feb</span><span>Mar</span>
                                </div>
                            </div>
                            
                            <div className="mk-card" style={{"gridColumn":"span 1"}}>
                                <div className="mk-card-title">Taux de conversion</div>
                                {/**/}
                                <div style={{"height":"120px","display":"flex","alignItems":"flex-end","gap":"8px","borderBottom":"1px solid var(--border-light)","paddingBottom":"8px"}}>
                                    <div style={{"flex":"1","borderLeft":"1px dashed var(--border-light)","height":"100%","position":"relative"}}>
                                        <div style={{"width":"8px","height":"8px","background":"#10B981","borderRadius":"50%","position":"absolute","bottom":"20%","left":"-4px"}}></div>
                                        <div style={{"width":"8px","height":"8px","background":"var(--primary)","borderRadius":"50%","position":"absolute","bottom":"40%","left":"-4px"}}></div>
                                    </div>
                                    <div style={{"flex":"1","borderLeft":"1px dashed var(--border-light)","height":"100%","position":"relative"}}>
                                        <div style={{"width":"8px","height":"8px","background":"#10B981","borderRadius":"50%","position":"absolute","bottom":"50%","left":"-4px"}}></div>
                                        <div style={{"width":"8px","height":"8px","background":"var(--primary)","borderRadius":"50%","position":"absolute","bottom":"60%","left":"-4px"}}></div>
                                    </div>
                                    <div style={{"flex":"1","borderLeft":"1px dashed var(--border-light)","height":"100%","position":"relative"}}>
                                        <div style={{"width":"8px","height":"8px","background":"#10B981","borderRadius":"50%","position":"absolute","bottom":"70%","left":"-4px"}}></div>
                                    </div>
                                    <div style={{"flex":"1","borderLeft":"1px dashed var(--border-light)","height":"100%","position":"relative"}}>
                                        <div style={{"width":"8px","height":"8px","background":"#10B981","borderRadius":"50%","position":"absolute","bottom":"90%","left":"-4px"}}></div>
                                        <div style={{"width":"8px","height":"8px","background":"var(--primary)","borderRadius":"50%","position":"absolute","bottom":"80%","left":"-4px"}}></div>
                                    </div>
                                </div>
                                <div style={{"display":"flex","gap":"16px","marginTop":"16px","fontSize":"0.75rem","fontWeight":"600"}}>
                                    <div style={{"display":"flex","alignItems":"center","gap":"4px"}}><div style={{"width":"6px","height":"6px","background":"var(--primary)","borderRadius":"50%"}}></div> Cold Email</div>
                                    <div style={{"display":"flex","alignItems":"center","gap":"4px"}}><div style={{"width":"6px","height":"6px","background":"#10B981","borderRadius":"50%"}}></div> LinkedIn</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    {/**/}
    <section id="fonctionnalites" className="section">
        <div className="container">
            <div className="section-header fade-up">
                <h2>L'Avantage ProspecTrack</h2>
                <p>Optimisez vos processus, sécurisez vos clients et augmentez vos revenus avec notre solution tout-en-un.</p>
            </div>

            <div className="features-grid">
                <div className="feature-card fade-up">
                    <div className="feature-icon"><i data-lucide="layout-dashboard"></i></div>
                    <h3>Pipeline visuel</h3>
                    <p>Voyez instantanément où en est chaque prospect. Du premier contact à la signature, ne perdez jamais le fil de vos opportunités.</p>
                </div>

                <div className="feature-card fade-up delay-1">
                    <div className="feature-icon"><i data-lucide="bell"></i></div>
                    <h3>Rappels intelligents</h3>
                    <p>Soyez notifié exactement quand il faut relancer. L'application calcule le moment optimal pour maximiser vos chances de signature.</p>
                </div>

                <div className="feature-card fade-up delay-2">
                    <div className="feature-icon"><i data-lucide="bot"></i></div>
                    <h3>IA de personnalisation</h3>
                    <p>Générez des messages uniques basés sur l'historique de vos échanges. L'IA rédige, vous validez et envoyez d'un clic.</p>
                </div>

                <div className="feature-card fade-up">
                    <div className="feature-icon"><i data-lucide="pie-chart"></i></div>
                    <h3>Statistiques en temps réel</h3>
                    <p>Suivez votre taux de conversion, la valeur de votre pipeline et votre chiffre d'affaires potentiel en un coup d'œil.</p>
                </div>
                
                <div className="feature-card fade-up delay-1">
                    <div className="feature-icon"><i data-lucide="users"></i></div>
                    <h3>Centralisation totale</h3>
                    <p>Fini les informations éparpillées entre LinkedIn, vos emails et vos notes papiers. Tout est au même endroit.</p>
                </div>
                
                <div className="feature-card fade-up delay-2">
                    <div className="feature-icon"><i data-lucide="zap"></i></div>
                    <h3>Mise en route rapide</h3>
                    <p>Importez vos données depuis Excel en 1 clic et commencez à utiliser l'outil immédiatement sans configuration complexe.</p>
                </div>
            </div>
        </div>
    </section>

    {/**/}
    <section className="section testimonials">
        <div className="container">
            <div className="section-header fade-up">
                <h2>Approuvé par des centaines d'indépendants</h2>
                <p>Découvrez comment ProspecTrack a transformé leur façon de travailler.</p>
            </div>

            <div className="testi-grid">
                <div className="testi-card fade-up">
                    <div className="testi-text">"Je perdais au moins 2 contrats par mois par manque de suivi. ProspecTrack a rentabilisé mon année en une semaine."</div>
                    <div className="testi-author">
                        <div className="testi-avatar">AD</div>
                        <div className="testi-author-info">
                            <h4>Aminata D.</h4>
                            <p>Freelance SEO</p>
                        </div>
                    </div>
                </div>

                <div className="testi-card fade-up delay-1">
                    <div className="testi-text">"Fini le stress de 'qui je dois contacter aujourd'hui ?'. Tout est clair, net et précis. C'est l'outil qui me manquait."</div>
                    <div className="testi-author">
                        <div className="testi-avatar">TR</div>
                        <div className="testi-author-info">
                            <h4>Thomas R.</h4>
                            <p>Webdesigner</p>
                        </div>
                    </div>
                </div>

                <div className="testi-card fade-up delay-2">
                    <div className="testi-text">"Les messages générés par l'IA sont bluffants de naturel. J'ai doublé mon taux de réponse en 1 mois seulement."</div>
                    <div className="testi-author">
                        <div className="testi-avatar">KK</div>
                        <div className="testi-author-info">
                            <h4>Koffi K.</h4>
                            <p>Fondateur d'Agence</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    {/**/}
    <section id="tarifs" className="section">
        <div className="container">
            <div className="section-header fade-up">
                <h2>Des plans simples, sans surprise</h2>
                <p>Commencez gratuitement, évoluez selon vos besoins.</p>
            </div>

            <div className="pricing-grid">
                {/**/}
                <div className="price-card popular fade-up">
                    <div className="popular-badge">Le plus populaire</div>
                    <h3>Solo</h3>
                    <p className="desc">L'arsenal complet pour le freelance qui veut scaler.</p>
                    <div className="price">9€<span>/ mois</span></div>
                    
                    <ul className="features-list">
                        <li><i data-lucide="check"></i> <strong>Prospects illimités</strong></li>
                        <li><i data-lucide="check"></i> <strong>50 messages IA / mois</strong></li>
                        <li><i data-lucide="check"></i> Rappels intelligents</li>
                        <li><i data-lucide="check"></i> Statistiques avancées</li>
                    </ul>
                    
                    <a href="/login" className="btn btn-primary" style={{"width":"100%"}}>Commencer gratuitement</a>
                </div>

                {/**/}
                <div className="price-card fade-up delay-1">
                    <h3>Agence</h3>
                    <p className="desc">Pour les équipes qui ont besoin de collaborer.</p>
                    <div className="price">29€<span>/ mois</span></div>
                    
                    <ul className="features-list">
                        <li><i data-lucide="check"></i> Multi-utilisateurs (jusqu'à 5)</li>
                        <li><i data-lucide="check"></i> <strong>Messages IA illimités</strong></li>
                        <li><i data-lucide="check"></i> Export de données</li>
                        <li><i data-lucide="check"></i> Support prioritaire</li>
                    </ul>
                    
                    <a href="/login" className="btn btn-outline" style={{"width":"100%"}}>Contactez-nous</a>
                </div>
            </div>
        </div>
    </section>

    {/**/}
    <section className="final-cta">
        <div className="container fade-up">
            <h2>Prêt à optimiser vos relances ?</h2>
            <p style={{"color":"var(--text-gray)","marginBottom":"32px","maxWidth":"500px","marginLeft":"auto","marginRight":"auto"}}>Rejoignez les indépendants qui ne laissent plus filer aucun client et augmentez vos revenus dès aujourd'hui.</p>
            <a href="/login" className="btn btn-primary" style={{"padding":"16px 32px","fontSize":"1.125rem"}}>Commencer gratuitement</a>
        </div>
    </section>

    {/**/}
    <footer>
        <div className="container">
            <div className="footer-grid">
                <div className="footer-col">
                    <div className="logo" style={{"marginBottom":"16px"}}>
                        <div className="logo-icon"><i data-lucide="target" style={{"width":"16px"}}></i></div>
                        ProspecTrack
                    </div>
                    <p style={{"color":"var(--text-gray)","fontSize":"0.875rem","marginBottom":"24px"}}>Le mini-CRM conçu pour les freelances et petites agences. Ne perdez plus jamais de clients.</p>
                </div>
                <div className="footer-col">
                    <h4>Produit</h4>
                    <ul>
                        <li><a href="#fonctionnalites">Fonctionnalités</a></li>
                        <li><a href="#tarifs">Tarifs</a></li>
                        <li><a href="#">Intégrations</a></li>
                        <li><a href="#">Nouveautés</a></li>
                    </ul>
                </div>
                <div className="footer-col">
                    <h4>Entreprise</h4>
                    <ul>
                        <li><a href="#">À propos</a></li>
                        <li><a href="#">Carrières</a></li>
                        <li><a href="#">Blog</a></li>
                        <li><a href="#">Contact</a></li>
                    </ul>
                </div>
                <div className="footer-col">
                    <h4>Légal</h4>
                    <ul>
                        <li><a href="#">Conditions d'utilisation</a></li>
                        <li><a href="#">Confidentialité</a></li>
                        <li><a href="#">Cookies</a></li>
                    </ul>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2026 ProspecTrack. Tous droits réservés.</p>
                <div style={{"display":"flex","gap":"16px"}}>
                    <a href="#"><i data-lucide="twitter" style={{"width":"18px"}}></i></a>
                    <a href="#"><i data-lucide="linkedin" style={{"width":"18px"}}></i></a>
                    <a href="#"><i data-lucide="github" style={{"width":"18px"}}></i></a>
                </div>
            </div>
        </div>
    </footer>

    {/**/}
    

      </div>
    </>
  );
}
