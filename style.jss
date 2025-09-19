/* style.css
   Simpel, modern, dan responsif.
   Simpan sebagai style.css di folder yang sama dengan index.html
*/

:root{
  --bg:#fff9f3;
  --accent:#f6c464;
  --accent-dark:#e6a94a;
  --muted:#6b6b6b;
  --brand:#6b2e0c;
  --card:#fff;
  --max-width:1100px;
  --shadow: 0 6px 20px rgba(27,27,27,0.08);
  --radius:12px;
  --glass: rgba(255,255,255,0.6);
  font-family: 'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial;
}

*{box-sizing:border-box}
html,body{height:100%}
body{
  margin:0;
  background:linear-gradient(180deg,#fffaf0 0%, #fff9f3 100%);
  color:#222;
  -webkit-font-smoothing:antialiased;
  -moz-osx-font-smoothing:grayscale;
  line-height:1.5;
  font-size:16px;
}

/* Container */
.container{
  width:90%;
  max-width:var(--max-width);
  margin:0 auto;
  padding:40px 0;
}

/* Header */
.site-header{
  position:sticky;
  top:0;
  z-index:1000;
  background:#fff;
  border-bottom:1px solid rgba(0,0,0,0.04);
  box-shadow: 0 2px 10px rgba(10,10,10,0.02);
}
.header-inner{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:16px;
  padding:14px 0;
}
.brand .logo{display:flex;gap:12px;align-items:center}
.logo-emoji{font-size:34px}
.brand h1{font-family:'Playfair Display';margin:0;font-size:20px;color:var(--brand)}
.brand h1 span{font-weight:700;color:var(--accent-dark)}
.brand small{display:block;color:var(--muted);font-size:12px}

/* Nav */
.nav-list{list-style:none;margin:0;padding:0;display:flex;gap:18px;align-items:center}
.nav-list a{color:#333;text-decoration:none;font-weight:600;font-size:14px}
.actions{display:flex;gap:12px;align-items:center}
.btn{border:0;padding:10px 14px;border-radius:10px;cursor:pointer;font-weight:600}
.btn-cta{background:transparent;color:var(--brand);border:1px solid rgba(0,0,0,0.06)}
.btn-primary{background:var(--brand);color:#fff}
.btn-secondary{background:#fff;color:var(--brand);border:1px solid rgba(0,0,0,0.06)}
.btn-sm{padding:8px 10px;font-size:14px;border-radius:8px}
.hamburger{display:none;background:transparent;border:0;font-size:22px}

/* HERO */
.hero{padding:60px 0;background:linear-gradient(180deg, rgba(246,196,100,0.08), rgba(255,255,255,0));}
.hero-inner{display:flex;gap:28px;align-items:center;justify-content:space-between}
.hero-left{flex:1}
.hero-right{flex:1;display:flex;justify-content:center}
.hero h2{margin:0;color:var(--accent-dark);font-size:18px;font-weight:700}
.hero h3{margin:6px 0 14px;font-size:32px;color:var(--brand);font-family:'Playfair Display'}
.hero p{color:var(--muted);max-width:560px}
.hero-cta{display:flex;gap:12px;margin-top:18px}
.hero-badges{display:flex;gap:10px;margin-top:18px;list-style:none;padding:0}
.hero-badges li{background:#fff;padding:8px 12px;border-radius:999px;border:1px solid rgba(0,0,0,0.04);font-size:13px;color:var(--muted)}

/* Product shot */
.product-shot img{width:100%;max-width:420px;border-radius:16px;box-shadow:var(--shadow);object-fit:cover}

/* ABOUT */
.about{padding:40px 0}
.about-grid{display:grid;grid-template-columns:1fr 1fr;gap:28px;align-items:center}
.about-image img{width:100%;border-radius:14px;box-shadow:var(--shadow);object-fit:cover}
.about-content h3{margin:0 0 12px;color:var(--brand);font-family:'Playfair Display'}
.features{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-top:18px}
.feature{background:#fff;padding:12px;border-radius:10px;box-shadow: 0 6px 18px rgba(20,20,20,0.04)}
.feature strong{display:block;color:var(--brand);margin-bottom:6px}

/* PRODUCTS */
.section-title{font-size:20px;color:var(--brand);margin-bottom:6px;font-family:'Playfair Display'}
.section-sub{color:var(--muted);margin-bottom:18px}

.product-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.product-card{background:var(--card);border-radius:12px;overflow:hidden;box-shadow:var(--shadow);display:flex;flex-direction:column}
.product-card img{width:100%;height:180px;object-fit:cover}
.product-body{padding:14px;flex:1;display:flex;flex-direction:column;justify-content:space-between}
.product-meta{display:flex;justify-content:space-between;align-items:center;margin-top:12px}
.price{color:var(--brand);font-weight:700}

/* TESTIMONIAL / CAROUSEL */
.testimoni{background:linear-gradient(180deg, rgba(255,255,255,0.6), rgba(255,255,255,0.8))}
.carousel{position:relative;padding:24px}
.carousel-track{display:flex;gap:20px;transition:transform 0.45s ease}
.testimonial{min-width:300px;background:#fff;border-radius:12px;padding:18px;box-shadow:var(--shadow)}
.testimonial p{margin:0 0 10px;color:var(--muted);font-style:italic}
.testimonial cite{color:var(--brand);font-weight:600}
.carousel-controls{position:absolute;right:18px;top:12px;display:flex;gap:8px}
.carousel-btn{background:var(--brand);color:#fff;border:0;padding:8px 10px;border-radius:8px;cursor:pointer}

/* BLOG */
.blog-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:16px}
.blog-card{background:#fff;padding:18px;border-radius:12px;box-shadow:var(--shadow)}
.read-more{display:inline-block;margin-top:8px;color:var(--accent-dark);font-weight:700}

/* CTA FINAL */
.cta-final{padding:40px 0}
.cta-box{background:linear-gradient(90deg,#fff8f0, #fff);padding:28px;border-radius:12px;display:flex;flex-direction:column;align-items:center;text-align:center;box-shadow:var(--shadow)}
.cta-actions{display:flex;gap:12px;margin-top:14px}

/* Footer */
.site-footer{background:#0b0b0b;color:#fff;padding:28px 0;margin-top:40px}
.footer-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;align-items:start}
.site-footer h4{margin-top:0}
.socials a{display:inline-block;background:rgba(255,255,255,0.06);padding:8px 10px;margin-right:8px;border-radius:8px;color:#fff;text-decoration:none}
.footer-bottom{text-align:center;color:rgba(255,255,255,0.6);padding:12px 0;margin-top:18px}

/* Responsive */
@media (max-width:900px){
  .about-grid{grid-template-columns:1fr}
  .product-grid{grid-template-columns:repeat(2,1fr)}
  .nav-list{display:none}
  .hamburger{display:inline-block}
  .hero-inner{flex-direction:column-reverse;gap:18px}
  .container{padding:20px}
}

@media (max-width:600px){
  .product-grid{grid-template-columns:1fr}
  .blog-grid{grid-template-columns:1fr}
  .features{grid-template-columns:1fr}
  .carousel-track{overflow:hidden}
  .carousel .testimonial{min-width:100%}
}
