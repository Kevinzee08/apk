import { useState, useEffect, useRef } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────
const SERVICES = [
  { id:1, title:"Video Production", category:"Multimedia", icon:"🎬", desc:"Produksi video profesional mulai dari konsep, shooting, hingga deliverable akhir dengan kualitas sinematik.", featured:true },
  { id:2, title:"Social Media Content", category:"Content", icon:"📱", desc:"Pembuatan konten kreatif untuk Instagram, TikTok, YouTube, dan platform media sosial lainnya.", featured:true },
  { id:3, title:"Professional Editing", category:"Editing", icon:"✂️", desc:"Post-production editing dengan color grading, motion graphics, dan sound design berkualitas broadcast.", featured:true },
  { id:4, title:"Brand Identity & Design", category:"Design", icon:"✏️", desc:"Desain identitas visual brand yang kuat, konsisten, dan memorable untuk bisnis Anda.", featured:true },
  { id:5, title:"Motion Graphics", category:"Multimedia", icon:"🎞️", desc:"Animasi dan motion graphics 2D/3D untuk iklan, explainer video, dan konten digital.", featured:false },
  { id:6, title:"Layout & Print Design", category:"Design", icon:"📰", desc:"Desain layout untuk majalah, brosur, katalog, dan materi cetak profesional lainnya.", featured:false },
];

const PORTFOLIO = [
  { id:1, title:"Kampanye Brand Kopi Nusantara", category:"Multimedia", client:"Kopi Nusantara Co.", year:2024, tags:["Video","Branding","Social Media"], featured:true, color:"#1a0a00", accent:"#ff6b2b", img:"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80" },
  { id:2, title:"Series Konten Kuliner", category:"Content", client:"FoodieTV Indonesia", year:2024, tags:["Content","YouTube","Instagram"], featured:true, color:"#0a1a00", accent:"#7bc142", img:"https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80" },
  { id:3, title:"Brand Identity Startup Fintech", category:"Design", client:"PayKita", year:2024, tags:["Branding","Logo","Design System"], featured:true, color:"#00091a", accent:"#00aaff", img:"https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=600&q=80" },
  { id:4, title:"Film Dokumenter", category:"Editing", client:"Narasi Pictures", year:2023, tags:["Editing","Color Grading","Film"], featured:true, color:"#1a0010", accent:"#ff2d78", img:"https://images.unsplash.com/photo-1536240478700-b869ad10e128?w=600&q=80" },
  { id:5, title:"Motion Graphics Iklan TV", category:"Multimedia", client:"Telkom Indonesia", year:2024, tags:["Motion Graphics","TVC","Animation"], featured:true, color:"#0d0a1a", accent:"#9b59b6", img:"https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80" },
  { id:6, title:"Majalah Digital Fashion", category:"Design", client:"MODA Magazine", year:2023, tags:["Layout","Magazine","Print"], featured:true, color:"#1a0a0a", accent:"#ff4757", img:"https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=600&q=80" },
  { id:7, title:"Konten TikTok Viral", category:"Content", client:"Wardah Cosmetics", year:2024, tags:["TikTok","Viral","Content"], featured:false, color:"#00101a", accent:"#00d2d3", img:"https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80" },
  { id:8, title:"Company Profile Video", category:"Editing", client:"Bank BRI", year:2023, tags:["Corporate","Video","Editing"], featured:false, color:"#0a1400", accent:"#ffd32a", img:"https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&q=80" },
];

const TEAM = [
  { id:1, name:"Rizky Aditya", role:"Creative Director", bio:"10+ tahun memimpin proyek multimedia nasional dan internasional.", ig:"#", ln:"#", initials:"RA", color:"#00aaff" },
  { id:2, name:"Sari Dewi", role:"Lead Video Editor", bio:"Spesialis color grading dan post-production untuk TVC dan film.", ig:"#", ln:"#", initials:"SD", color:"#ff2d78" },
  { id:3, name:"Bimo Prakoso", role:"Content Strategist", bio:"Ahli strategi konten digital dan viral marketing media sosial.", ig:"#", ln:"#", initials:"BP", color:"#7bc142" },
  { id:4, name:"Nadya Putri", role:"Brand Designer", bio:"Desainer brand identity dengan pengalaman di startup dan FMCG.", ig:"#", ln:"#", initials:"NP", color:"#ff6b2b" },
];

const TESTIMONIALS = [
  { id:1, name:"Andi Wijaya", role:"CEO", company:"Kopi Nusantara Co.", msg:"PixelForge mengubah brand kami secara total. Video kampanye mereka viral dan meningkatkan penjualan 300% dalam sebulan!", rating:5, initials:"AW", color:"#ff6b2b" },
  { id:2, name:"Mega Santoso", role:"Head of Digital", company:"Telkom Indonesia", msg:"Tim yang profesional dan kreatif. Motion graphics mereka benar-benar di atas ekspektasi kami.", rating:5, initials:"MS", color:"#00aaff" },
  { id:3, name:"Putri Ayu", role:"Brand Manager", company:"Wardah Cosmetics", msg:"Konten TikTok dari PixelForge membuat brand kami trending selama 2 minggu berturut-turut!", rating:5, initials:"PA", color:"#ff2d78" },
  { id:4, name:"Hendra Kurnia", role:"Director", company:"Narasi Pictures", msg:"Kualitas editing film dokumenter kami jauh melampaui standar yang biasa kami harapkan.", rating:5, initials:"HK", color:"#9b59b6" },
];

const MSGS = [
  { id:1, name:"Ahmad Fauzi", subject:"Konsultasi Video Marketing", time:"09:23", read:false },
  { id:2, name:"Lina Maharani", subject:"Budget Video Production", time:"Kemarin", read:false },
  { id:3, name:"PT Maju Bersama", subject:"Partnership Proposal", time:"Senin", read:true },
  { id:4, name:"Budi Santoso", subject:"Revisi Logo Brand", time:"Minggu", read:true },
];

// ─── ICONS ──────────────────────────────────────────────────────────────────
const Icon = ({ name, size = 20, color = "currentColor" }) => {
  const icons = {
    home: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>,
    grid: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M3 3h8v8H3zm10 0h8v8h-8zM3 13h8v8H3zm10 0h8v8h-8z"/></svg>,
    star: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01z"/></svg>,
    folder: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z"/></svg>,
    people: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>,
    msg: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>,
    send: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>,
    plus: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>,
    edit: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>,
    trash: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>,
    back: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>,
    eye: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>,
    check: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>,
    x: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>,
    arrow: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M8 5v14l11-7z"/></svg>,
    search: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>,
    lock: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/></svg>,
    user: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>,
    logout: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5-5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/></svg>,
    camera: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/></svg>,
    bell: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/></svg>,
    settings: <svg width={size} height={size} viewBox="0 0 24 24" fill={color}><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.57 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/></svg>,
  };
  return icons[name] || null;
};

// ─── SCREENS ────────────────────────────────────────────────────────────────

// HOME SCREEN
const HomeScreen = ({ onNavigate, isLoggedIn }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActiveIdx(i => (i + 1) % PORTFOLIO.filter(p => p.featured).length), 3000);
    return () => clearInterval(t);
  }, []);
  const featured = PORTFOLIO.filter(p => p.featured);

  return (
    <div style={{ height:"100%", overflowY:"auto", background:"#0a0c10" }}>
      {/* Hero */}
      <div style={{ position:"relative", padding:"24px 20px 0", background:"linear-gradient(160deg,#0a0c10 60%,#001428)" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:28 }}>
          <div>
            <div style={{ fontSize:9, letterSpacing:3, color:"#00aaff", fontWeight:700, textTransform:"uppercase", marginBottom:4 }}>Multimedia Agency</div>
            <div style={{ fontSize:22, fontWeight:800, color:"#fff", lineHeight:1.2 }}>Pixel<span style={{ color:"#00aaff" }}>Forge</span><br/>Studio</div>
          </div>
          <div style={{ display:"flex", gap:12 }}>
            <button onClick={() => onNavigate("search")} style={{ background:"rgba(255,255,255,0.07)", border:"none", borderRadius:12, width:38, height:38, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
              <Icon name="search" size={17} color="#aaa" />
            </button>
            <button onClick={() => onNavigate("notif")} style={{ background:"rgba(255,255,255,0.07)", border:"none", borderRadius:12, width:38, height:38, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", position:"relative" }}>
              <Icon name="bell" size={17} color="#aaa" />
              <span style={{ position:"absolute", top:8, right:8, width:7, height:7, background:"#ff2d78", borderRadius:"50%", border:"1.5px solid #0a0c10" }}/>
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div style={{ position:"relative", borderRadius:20, overflow:"hidden", height:200, marginBottom:20 }}>
          {featured.map((p, i) => (
            <div key={p.id} style={{ position:"absolute", inset:0, transition:"opacity 0.6s", opacity: i === activeIdx ? 1 : 0 }}>
              <img src={p.img} alt={p.title} style={{ width:"100%", height:"100%", objectFit:"cover" }}/>
              <div style={{ position:"absolute", inset:0, background:`linear-gradient(to top,${p.color}ee,transparent 50%)` }}/>
              <div style={{ position:"absolute", bottom:16, left:16, right:16 }}>
                <div style={{ fontSize:10, color:p.accent, fontWeight:700, textTransform:"uppercase", letterSpacing:2, marginBottom:4 }}>{p.category}</div>
                <div style={{ fontSize:15, fontWeight:700, color:"#fff", lineHeight:1.3 }}>{p.title}</div>
                <div style={{ fontSize:11, color:"rgba(255,255,255,0.6)", marginTop:2 }}>{p.client} · {p.year}</div>
              </div>
            </div>
          ))}
          {/* Dots */}
          <div style={{ position:"absolute", bottom:12, right:16, display:"flex", gap:5 }}>
            {featured.map((_, i) => (
              <button key={i} onClick={() => setActiveIdx(i)} style={{ width: i === activeIdx ? 18 : 6, height:6, borderRadius:3, background: i === activeIdx ? "#00aaff" : "rgba(255,255,255,0.3)", border:"none", cursor:"pointer", padding:0, transition:"all 0.3s" }}/>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10, padding:"0 20px 20px" }}>
        {[["8+","Proyek"],["4+","Klien"],["4","Kreator"],["24+","Awards"]].map(([n,l]) => (
          <div key={l} style={{ background:"rgba(255,255,255,0.04)", borderRadius:14, padding:"12px 6px", textAlign:"center", border:"1px solid rgba(255,255,255,0.06)" }}>
            <div style={{ fontSize:18, fontWeight:800, color:"#00aaff" }}>{n}</div>
            <div style={{ fontSize:10, color:"#666", marginTop:2 }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Services */}
      <div style={{ padding:"0 20px 20px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
          <div style={{ fontSize:15, fontWeight:700, color:"#fff" }}>Layanan Kami</div>
          <button onClick={() => onNavigate("services")} style={{ fontSize:11, color:"#00aaff", background:"none", border:"none", cursor:"pointer" }}>Semua →</button>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
          {SERVICES.filter(s => s.featured).map(s => (
            <div key={s.id} onClick={() => onNavigate("services")} style={{ background:"rgba(255,255,255,0.04)", borderRadius:16, padding:"14px 12px", border:"1px solid rgba(255,255,255,0.06)", cursor:"pointer" }}>
              <div style={{ fontSize:24, marginBottom:8 }}>{s.icon}</div>
              <div style={{ fontSize:12, fontWeight:700, color:"#fff", marginBottom:4 }}>{s.title}</div>
              <div style={{ fontSize:10, color:"#555", lineHeight:1.4 }}>{s.category}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Team teaser */}
      <div style={{ padding:"0 20px 20px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
          <div style={{ fontSize:15, fontWeight:700, color:"#fff" }}>Tim Kreatif</div>
          <button onClick={() => onNavigate("team")} style={{ fontSize:11, color:"#00aaff", background:"none", border:"none", cursor:"pointer" }}>Lihat →</button>
        </div>
        <div style={{ display:"flex", gap:12 }}>
          {TEAM.map(m => (
            <div key={m.id} style={{ flex:"0 0 auto", textAlign:"center" }}>
              <div style={{ width:54, height:54, borderRadius:"50%", background:m.color+"33", border:`2px solid ${m.color}55`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 6px", fontSize:16, fontWeight:700, color:m.color }}>{m.initials}</div>
              <div style={{ fontSize:10, color:"#ccc", fontWeight:600 }}>{m.name.split(" ")[0]}</div>
              <div style={{ fontSize:9, color:"#555" }}>{m.role.split(" ")[0]}</div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ margin:"0 20px 24px", background:"linear-gradient(135deg,#001f3d,#003366)", borderRadius:20, padding:20, textAlign:"center" }}>
        <div style={{ fontSize:13, fontWeight:700, color:"#fff", marginBottom:6 }}>Mari Wujudkan Ide Kreatif Anda</div>
        <div style={{ fontSize:11, color:"rgba(255,255,255,0.6)", marginBottom:14 }}>Ceritakan proyek Anda kepada kami</div>
        <button onClick={() => onNavigate("contact")} style={{ background:"#00aaff", color:"#fff", border:"none", borderRadius:12, padding:"10px 24px", fontSize:12, fontWeight:700, cursor:"pointer" }}>
          Hubungi Kami
        </button>
      </div>
    </div>
  );
};

// PORTFOLIO SCREEN
const PortfolioScreen = ({ onNavigate }) => {
  const cats = ["Semua", "Multimedia", "Content", "Design", "Editing"];
  const [active, setActive] = useState("Semua");
  const [detail, setDetail] = useState(null);
  const filtered = active === "Semua" ? PORTFOLIO : PORTFOLIO.filter(p => p.category === active);

  if (detail) return (
    <div style={{ height:"100%", overflowY:"auto", background:"#0a0c10" }}>
      <div style={{ position:"relative", height:220 }}>
        <img src={detail.img} alt={detail.title} style={{ width:"100%", height:"100%", objectFit:"cover" }}/>
        <div style={{ position:"absolute", inset:0, background:`linear-gradient(to bottom,transparent 30%,${detail.color}ff)` }}/>
        <button onClick={() => setDetail(null)} style={{ position:"absolute", top:16, left:16, background:"rgba(0,0,0,0.5)", border:"none", borderRadius:12, width:36, height:36, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", backdropFilter:"blur(10px)" }}>
          <Icon name="back" size={18} color="#fff" />
        </button>
        <div style={{ position:"absolute", bottom:16, left:20, right:20 }}>
          <div style={{ fontSize:10, color:detail.accent, fontWeight:700, textTransform:"uppercase", letterSpacing:2, marginBottom:4 }}>{detail.category}</div>
          <div style={{ fontSize:18, fontWeight:800, color:"#fff" }}>{detail.title}</div>
        </div>
      </div>
      <div style={{ padding:20 }}>
        <div style={{ display:"flex", gap:16, marginBottom:20 }}>
          <div style={{ flex:1, background:"rgba(255,255,255,0.04)", borderRadius:14, padding:"12px 14px" }}>
            <div style={{ fontSize:10, color:"#555", marginBottom:4 }}>KLIEN</div>
            <div style={{ fontSize:13, fontWeight:600, color:"#fff" }}>{detail.client}</div>
          </div>
          <div style={{ flex:1, background:"rgba(255,255,255,0.04)", borderRadius:14, padding:"12px 14px" }}>
            <div style={{ fontSize:10, color:"#555", marginBottom:4 }}>TAHUN</div>
            <div style={{ fontSize:13, fontWeight:600, color:"#fff" }}>{detail.year}</div>
          </div>
        </div>
        <div style={{ fontSize:13, color:"#aaa", lineHeight:1.7, marginBottom:20 }}>
          {PORTFOLIO.find(p => p.id === detail.id) && "Proyek multimedia profesional yang dikerjakan dengan dedikasi penuh. Kami menghadirkan kualitas terbaik dari konsep hingga deliverable akhir."}
        </div>
        <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
          {detail.tags.map(t => (
            <span key={t} style={{ background:detail.accent+"22", color:detail.accent, fontSize:11, fontWeight:600, padding:"5px 12px", borderRadius:20, border:`1px solid ${detail.accent}44` }}>{t}</span>
          ))}
        </div>
        <button onClick={() => onNavigate("contact")} style={{ marginTop:24, width:"100%", background:detail.accent, color:"#fff", border:"none", borderRadius:14, padding:"14px", fontSize:13, fontWeight:700, cursor:"pointer" }}>
          Diskusi Proyek Serupa
        </button>
      </div>
    </div>
  );

  return (
    <div style={{ height:"100%", overflowY:"auto", background:"#0a0c10" }}>
      <div style={{ padding:"20px 20px 14px", background:"#0a0c10", position:"sticky", top:0, zIndex:10, borderBottom:"1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ fontSize:20, fontWeight:800, color:"#fff", marginBottom:14 }}>Portfolio</div>
        <div style={{ display:"flex", gap:8, overflowX:"auto", paddingBottom:4 }}>
          {cats.map(c => (
            <button key={c} onClick={() => setActive(c)} style={{ flex:"0 0 auto", padding:"7px 16px", borderRadius:20, border: active === c ? "none" : "1px solid rgba(255,255,255,0.1)", background: active === c ? "#00aaff" : "rgba(255,255,255,0.04)", color: active === c ? "#fff" : "#666", fontSize:12, fontWeight:600, cursor:"pointer" }}>
              {c}
            </button>
          ))}
        </div>
      </div>
      <div style={{ padding:"14px 20px 20px", display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
        {filtered.map(p => (
          <div key={p.id} onClick={() => setDetail(p)} style={{ borderRadius:18, overflow:"hidden", cursor:"pointer", border:"1px solid rgba(255,255,255,0.06)", background:"#111318" }}>
            <div style={{ position:"relative", height:120 }}>
              <img src={p.img} alt={p.title} style={{ width:"100%", height:"100%", objectFit:"cover" }}/>
              <div style={{ position:"absolute", inset:0, background:`linear-gradient(to bottom,transparent 40%,#111318)` }}/>
              {p.featured && <div style={{ position:"absolute", top:8, right:8, background:"#00aaff", color:"#fff", fontSize:9, fontWeight:700, padding:"3px 8px", borderRadius:10 }}>★ TOP</div>}
            </div>
            <div style={{ padding:"10px 12px 12px" }}>
              <div style={{ fontSize:9, color:p.accent, fontWeight:700, textTransform:"uppercase", letterSpacing:1.5, marginBottom:4 }}>{p.category}</div>
              <div style={{ fontSize:12, fontWeight:700, color:"#fff", lineHeight:1.3, marginBottom:4 }}>{p.title}</div>
              <div style={{ fontSize:10, color:"#555" }}>{p.client}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// SERVICES SCREEN
const ServicesScreen = () => {
  const cats = ["Semua", "Multimedia", "Content", "Editing", "Design"];
  const [active, setActive] = useState("Semua");
  const [expanded, setExpanded] = useState(null);
  const filtered = active === "Semua" ? SERVICES : SERVICES.filter(s => s.category === active);
  const catColors = { Multimedia:"#00aaff", Content:"#7bc142", Editing:"#ff6b2b", Design:"#ff2d78" };

  return (
    <div style={{ height:"100%", overflowY:"auto", background:"#0a0c10" }}>
      <div style={{ padding:"20px 20px 14px", background:"#0a0c10", position:"sticky", top:0, zIndex:10, borderBottom:"1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ fontSize:20, fontWeight:800, color:"#fff", marginBottom:14 }}>Layanan</div>
        <div style={{ display:"flex", gap:8, overflowX:"auto" }}>
          {cats.map(c => (
            <button key={c} onClick={() => setActive(c)} style={{ flex:"0 0 auto", padding:"7px 16px", borderRadius:20, border: active === c ? "none" : "1px solid rgba(255,255,255,0.1)", background: active === c ? "#00aaff" : "rgba(255,255,255,0.04)", color: active === c ? "#fff" : "#666", fontSize:12, fontWeight:600, cursor:"pointer" }}>
              {c}
            </button>
          ))}
        </div>
      </div>
      <div style={{ padding:"14px 20px 24px" }}>
        {filtered.map(s => {
          const col = catColors[s.category] || "#00aaff";
          const isOpen = expanded === s.id;
          return (
            <div key={s.id} onClick={() => setExpanded(isOpen ? null : s.id)} style={{ background:"rgba(255,255,255,0.04)", borderRadius:18, padding:"16px", marginBottom:12, border:`1px solid ${isOpen ? col+"44" : "rgba(255,255,255,0.06)"}`, cursor:"pointer", transition:"all 0.2s" }}>
              <div style={{ display:"flex", alignItems:"center", gap:14 }}>
                <div style={{ width:48, height:48, borderRadius:16, background:col+"22", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>{s.icon}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:14, fontWeight:700, color:"#fff" }}>{s.title}</div>
                  <div style={{ fontSize:11, color:col, marginTop:3, fontWeight:600 }}>{s.category}</div>
                </div>
                <div style={{ color:"#555", transform: isOpen ? "rotate(90deg)" : "none", transition:"transform 0.2s", fontSize:18 }}>›</div>
              </div>
              {isOpen && (
                <div style={{ marginTop:14, paddingTop:14, borderTop:"1px solid rgba(255,255,255,0.06)" }}>
                  <p style={{ fontSize:12, color:"#aaa", lineHeight:1.7, margin:0 }}>{s.desc}</p>
                  {s.featured && <div style={{ marginTop:10, display:"inline-flex", alignItems:"center", gap:6, background:col+"22", color:col, fontSize:10, fontWeight:700, padding:"4px 12px", borderRadius:12 }}>
                    ★ Layanan Unggulan
                  </div>}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// TEAM SCREEN
const TeamScreen = () => {
  const [selected, setSelected] = useState(null);
  return (
    <div style={{ height:"100%", overflowY:"auto", background:"#0a0c10" }}>
      <div style={{ padding:"20px 20px 14px" }}>
        <div style={{ fontSize:20, fontWeight:800, color:"#fff", marginBottom:4 }}>Tim Kreatif</div>
        <div style={{ fontSize:12, color:"#555" }}>Orang-orang di balik karya terbaik PixelForge</div>
      </div>

      {/* Testimonial section */}
      <div style={{ padding:"0 20px 20px" }}>
        <div style={{ fontSize:14, fontWeight:700, color:"#fff", marginBottom:12 }}>👥 Anggota Tim</div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:24 }}>
          {TEAM.map(m => (
            <div key={m.id} onClick={() => setSelected(selected === m.id ? null : m.id)} style={{ background: selected === m.id ? m.color+"22" : "rgba(255,255,255,0.04)", borderRadius:20, padding:"18px 14px", textAlign:"center", border:`1px solid ${selected === m.id ? m.color+"66" : "rgba(255,255,255,0.06)"}`, cursor:"pointer", transition:"all 0.2s" }}>
              <div style={{ width:56, height:56, borderRadius:"50%", background:m.color+"33", border:`2.5px solid ${m.color}`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 10px", fontSize:18, fontWeight:800, color:m.color }}>{m.initials}</div>
              <div style={{ fontSize:13, fontWeight:700, color:"#fff", marginBottom:3 }}>{m.name}</div>
              <div style={{ fontSize:10, color:m.color, fontWeight:600, marginBottom: selected === m.id ? 12 : 0 }}>{m.role}</div>
              {selected === m.id && (
                <div style={{ fontSize:11, color:"#aaa", lineHeight:1.6, borderTop:"1px solid rgba(255,255,255,0.08)", paddingTop:10 }}>{m.bio}</div>
              )}
            </div>
          ))}
        </div>

        <div style={{ fontSize:14, fontWeight:700, color:"#fff", marginBottom:12 }}>⭐ Testimoni Klien</div>
        {TESTIMONIALS.map(t => (
          <div key={t.id} style={{ background:"rgba(255,255,255,0.04)", borderRadius:18, padding:16, marginBottom:12, border:"1px solid rgba(255,255,255,0.06)" }}>
            <div style={{ display:"flex", gap:12, marginBottom:10 }}>
              <div style={{ width:40, height:40, borderRadius:"50%", background:t.color+"33", border:`2px solid ${t.color}55`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700, color:t.color, flexShrink:0 }}>{t.initials}</div>
              <div>
                <div style={{ fontSize:13, fontWeight:700, color:"#fff" }}>{t.name}</div>
                <div style={{ fontSize:10, color:"#555" }}>{t.role} · {t.company}</div>
              </div>
              <div style={{ marginLeft:"auto", fontSize:11, color:"#f4c430" }}>{"⭐".repeat(t.rating)}</div>
            </div>
            <p style={{ fontSize:12, color:"#aaa", lineHeight:1.7, margin:0, fontStyle:"italic" }}>"{t.msg}"</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// CONTACT SCREEN
const ContactScreen = () => {
  const [form, setForm] = useState({ name:"", email:"", subject:"", message:"" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSend = () => {
    if (!form.name || !form.email || !form.message) return;
    setSending(true);
    setTimeout(() => { setSending(false); setSent(true); }, 1500);
  };

  if (sent) return (
    <div style={{ height:"100%", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", background:"#0a0c10", padding:32, textAlign:"center" }}>
      <div style={{ width:80, height:80, borderRadius:"50%", background:"#00aaff22", border:"2px solid #00aaff55", display:"flex", alignItems:"center", justifyContent:"center", marginBottom:20 }}>
        <Icon name="check" size={36} color="#00aaff" />
      </div>
      <div style={{ fontSize:20, fontWeight:800, color:"#fff", marginBottom:8 }}>Pesan Terkirim!</div>
      <div style={{ fontSize:13, color:"#555", lineHeight:1.7, marginBottom:28 }}>Terima kasih telah menghubungi kami. Tim PixelForge akan membalas dalam 1×24 jam.</div>
      <button onClick={() => { setSent(false); setForm({ name:"", email:"", subject:"", message:"" }); }} style={{ background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.1)", color:"#fff", borderRadius:14, padding:"12px 24px", fontSize:13, fontWeight:600, cursor:"pointer" }}>
        Kirim Pesan Lain
      </button>
    </div>
  );

  const inp = { background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.09)", borderRadius:14, padding:"13px 14px", color:"#fff", fontSize:13, width:"100%", boxSizing:"border-box", outline:"none" };

  return (
    <div style={{ height:"100%", overflowY:"auto", background:"#0a0c10" }}>
      <div style={{ padding:"20px 20px 0" }}>
        <div style={{ fontSize:20, fontWeight:800, color:"#fff", marginBottom:4 }}>Hubungi Kami</div>
        <div style={{ fontSize:12, color:"#555", marginBottom:20 }}>Ceritakan proyek Anda dan kami siap membantu</div>

        {/* Contact info */}
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:24 }}>
          {[["📍","Jakarta","Indonesia"],["📧","hello@","pixelforge.id"],["📞","+62 812","3456-7890"],["⏰","Mon-Fri","09:00-18:00"]].map(([ic,a,b]) => (
            <div key={a} style={{ background:"rgba(255,255,255,0.04)", borderRadius:14, padding:"12px 14px", border:"1px solid rgba(255,255,255,0.06)" }}>
              <div style={{ fontSize:18, marginBottom:4 }}>{ic}</div>
              <div style={{ fontSize:11, fontWeight:600, color:"#fff" }}>{a}</div>
              <div style={{ fontSize:10, color:"#555" }}>{b}</div>
            </div>
          ))}
        </div>

        <div style={{ fontSize:14, fontWeight:700, color:"#fff", marginBottom:14 }}>Kirim Pesan</div>

        <div style={{ marginBottom:12 }}>
          <input style={inp} placeholder="Nama Lengkap" value={form.name} onChange={e => setForm({...form, name:e.target.value})} />
        </div>
        <div style={{ marginBottom:12 }}>
          <input style={inp} placeholder="Email" type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} />
        </div>
        <div style={{ marginBottom:12 }}>
          <input style={inp} placeholder="Subjek" value={form.subject} onChange={e => setForm({...form, subject:e.target.value})} />
        </div>
        <div style={{ marginBottom:20 }}>
          <textarea style={{ ...inp, minHeight:110, resize:"none", fontFamily:"inherit" }} placeholder="Ceritakan proyek Anda..." value={form.message} onChange={e => setForm({...form, message:e.target.value})} />
        </div>

        <button onClick={handleSend} disabled={sending} style={{ width:"100%", background: sending ? "#005580" : "#00aaff", color:"#fff", border:"none", borderRadius:16, padding:"15px", fontSize:14, fontWeight:700, cursor: sending ? "default" : "pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:10, marginBottom:24 }}>
          {sending ? "Mengirim..." : <><Icon name="send" size={16} color="#fff" /> Kirim Pesan</>}
        </button>
      </div>
    </div>
  );
};

// DASHBOARD / ADMIN SCREEN
const DashboardScreen = ({ isLoggedIn, onLogin, onLogout }) => {
  const [tab, setTab] = useState("overview");
  const [loginData, setLoginData] = useState({ user:"", pass:"" });
  const [loginErr, setLoginErr] = useState("");
  const [msgs, setMsgs] = useState(MSGS);
  const [portfolios, setPortfolios] = useState(PORTFOLIO);
  const [showAdd, setShowAdd] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newCat, setNewCat] = useState("Multimedia");
  const [toast, setToast] = useState("");

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(""), 2500); };

  const handleLogin = () => {
    if (loginData.user === "admin" && loginData.pass === "admin123") { onLogin(); setLoginErr(""); }
    else setLoginErr("Username atau password salah");
  };

  const markRead = (id) => setMsgs(m => m.map(x => x.id === id ? {...x, read:true} : x));
  const deleteMsg = (id) => { setMsgs(m => m.filter(x => x.id !== id)); showToast("Pesan dihapus"); };
  const deletePortfolio = (id) => { setPortfolios(p => p.filter(x => x.id !== id)); showToast("Portfolio dihapus"); };
  const addPortfolio = () => {
    if (!newTitle) return;
    const colors = ["#00aaff","#ff2d78","#7bc142","#ff6b2b"];
    const col = colors[portfolios.length % 4];
    setPortfolios(p => [...p, { id:Date.now(), title:newTitle, category:newCat, client:"—", year:2025, tags:[newCat], featured:false, color:"#00091a", accent:col, img:`https://picsum.photos/seed/${Date.now()}/600/400` }]);
    setNewTitle(""); setShowAdd(false); showToast("Portfolio ditambahkan!");
  };

  const unread = msgs.filter(m => !m.read).length;

  if (!isLoggedIn) return (
    <div style={{ height:"100%", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", background:"#0a0c10", padding:28 }}>
      <div style={{ width:70, height:70, borderRadius:22, background:"#001f3d", border:"2px solid #003366", display:"flex", alignItems:"center", justifyContent:"center", marginBottom:20 }}>
        <Icon name="lock" size={28} color="#00aaff" />
      </div>
      <div style={{ fontSize:20, fontWeight:800, color:"#fff", marginBottom:4 }}>Admin Dashboard</div>
      <div style={{ fontSize:12, color:"#555", marginBottom:28 }}>Login untuk mengakses panel admin</div>
      {loginErr && <div style={{ background:"#ff2d7822", border:"1px solid #ff2d7855", color:"#ff2d78", fontSize:12, padding:"10px 16px", borderRadius:12, marginBottom:14, width:"100%", boxSizing:"border-box", textAlign:"center" }}>{loginErr}</div>}
      <div style={{ width:"100%", marginBottom:12 }}>
        <input style={{ background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.09)", borderRadius:14, padding:"13px 14px", color:"#fff", fontSize:13, width:"100%", boxSizing:"border-box", outline:"none" }} placeholder="Username" value={loginData.user} onChange={e => setLoginData({...loginData, user:e.target.value})} />
      </div>
      <div style={{ width:"100%", marginBottom:20 }}>
        <input style={{ background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.09)", borderRadius:14, padding:"13px 14px", color:"#fff", fontSize:13, width:"100%", boxSizing:"border-box", outline:"none" }} placeholder="Password" type="password" value={loginData.pass} onChange={e => setLoginData({...loginData, pass:e.target.value})} onKeyDown={e => e.key === "Enter" && handleLogin()} />
      </div>
      <button onClick={handleLogin} style={{ width:"100%", background:"#00aaff", color:"#fff", border:"none", borderRadius:16, padding:"14px", fontSize:14, fontWeight:700, cursor:"pointer", marginBottom:12 }}>
        Login
      </button>
      <div style={{ fontSize:11, color:"#444" }}>Hint: admin / admin123</div>
    </div>
  );

  const tabs = [
    { id:"overview", label:"Overview" },
    { id:"portfolio", label:"Portfolio" },
    { id:"messages", label:`Pesan${unread > 0 ? ` (${unread})` : ""}` },
  ];

  return (
    <div style={{ height:"100%", display:"flex", flexDirection:"column", background:"#0a0c10" }}>
      {/* Toast */}
      {toast && <div style={{ position:"absolute", top:60, left:"50%", transform:"translateX(-50%)", background:"#1a3a1a", border:"1px solid #2d6a2d", color:"#7bc142", fontSize:12, fontWeight:600, padding:"10px 20px", borderRadius:20, zIndex:999, whiteSpace:"nowrap" }}>{toast}</div>}

      {/* Header */}
      <div style={{ padding:"16px 20px 10px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <div>
          <div style={{ fontSize:17, fontWeight:800, color:"#fff" }}>Dashboard</div>
          <div style={{ fontSize:11, color:"#555" }}>Selamat datang, Admin 👋</div>
        </div>
        <button onClick={onLogout} style={{ background:"rgba(255,45,120,0.15)", border:"1px solid rgba(255,45,120,0.3)", borderRadius:12, width:36, height:36, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
          <Icon name="logout" size={16} color="#ff2d78" />
        </button>
      </div>

      {/* Tabs */}
      <div style={{ display:"flex", padding:"0 20px 10px", gap:8 }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{ flex:1, padding:"8px 4px", borderRadius:12, border:"none", background: tab === t.id ? "#00aaff" : "rgba(255,255,255,0.05)", color: tab === t.id ? "#fff" : "#555", fontSize:11, fontWeight:700, cursor:"pointer" }}>
            {t.label}
          </button>
        ))}
      </div>

      <div style={{ flex:1, overflowY:"auto", padding:"0 20px 20px" }}>
        {tab === "overview" && (
          <>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:20 }}>
              {[["🖼️", portfolios.length, "Portfolio", "#00aaff"],["📋", SERVICES.length, "Layanan", "#7bc142"],["👥", TEAM.length, "Tim", "#ff6b2b"],["✉️", unread, "Pesan Baru", "#ff2d78"]].map(([ic,n,l,c]) => (
                <div key={l} style={{ background:"rgba(255,255,255,0.04)", borderRadius:16, padding:"16px 14px", border:`1px solid ${c}22` }}>
                  <div style={{ fontSize:24, marginBottom:6 }}>{ic}</div>
                  <div style={{ fontSize:24, fontWeight:800, color:c }}>{n}</div>
                  <div style={{ fontSize:11, color:"#555" }}>{l}</div>
                </div>
              ))}
            </div>
            <div style={{ fontSize:13, fontWeight:700, color:"#fff", marginBottom:10 }}>Pesan Terbaru</div>
            {msgs.slice(0,3).map(m => (
              <div key={m.id} style={{ background:"rgba(255,255,255,0.04)", borderRadius:14, padding:"12px 14px", marginBottom:8, border:`1px solid ${m.read ? "rgba(255,255,255,0.05)" : "rgba(0,170,255,0.2)"}`, display:"flex", alignItems:"center", gap:10 }}>
                <div style={{ width:8, height:8, borderRadius:"50%", background: m.read ? "transparent" : "#00aaff", flexShrink:0, border: m.read ? "1px solid #333" : "none" }}/>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:12, fontWeight:600, color:"#fff" }}>{m.name}</div>
                  <div style={{ fontSize:11, color:"#555", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{m.subject}</div>
                </div>
                <div style={{ fontSize:10, color:"#444" }}>{m.time}</div>
              </div>
            ))}
          </>
        )}

        {tab === "portfolio" && (
          <>
            <button onClick={() => setShowAdd(!showAdd)} style={{ width:"100%", background:"#00aaff22", border:"1px dashed #00aaff55", color:"#00aaff", borderRadius:14, padding:"12px", fontSize:13, fontWeight:700, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:8, marginBottom:14 }}>
              <Icon name="plus" size={16} color="#00aaff" /> Tambah Portfolio
            </button>
            {showAdd && (
              <div style={{ background:"rgba(255,255,255,0.04)", borderRadius:16, padding:16, marginBottom:14, border:"1px solid rgba(255,255,255,0.08)" }}>
                <input style={{ background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:10, padding:"10px 12px", color:"#fff", fontSize:13, width:"100%", boxSizing:"border-box", marginBottom:10, outline:"none" }} placeholder="Judul Portfolio" value={newTitle} onChange={e => setNewTitle(e.target.value)} />
                <select style={{ background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:10, padding:"10px 12px", color:"#fff", fontSize:13, width:"100%", boxSizing:"border-box", marginBottom:12, outline:"none" }} value={newCat} onChange={e => setNewCat(e.target.value)}>
                  {["Multimedia","Content","Design","Editing"].map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <div style={{ display:"flex", gap:8 }}>
                  <button onClick={addPortfolio} style={{ flex:1, background:"#00aaff", color:"#fff", border:"none", borderRadius:10, padding:"10px", fontSize:12, fontWeight:700, cursor:"pointer" }}>Simpan</button>
                  <button onClick={() => setShowAdd(false)} style={{ flex:1, background:"rgba(255,255,255,0.06)", color:"#aaa", border:"none", borderRadius:10, padding:"10px", fontSize:12, cursor:"pointer" }}>Batal</button>
                </div>
              </div>
            )}
            {portfolios.map(p => (
              <div key={p.id} style={{ background:"rgba(255,255,255,0.04)", borderRadius:14, padding:"12px 14px", marginBottom:8, display:"flex", alignItems:"center", gap:12, border:"1px solid rgba(255,255,255,0.05)" }}>
                <div style={{ width:44, height:44, borderRadius:12, overflow:"hidden", flexShrink:0 }}>
                  <img src={p.img} alt={p.title} style={{ width:"100%", height:"100%", objectFit:"cover" }}/>
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontSize:12, fontWeight:700, color:"#fff", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{p.title}</div>
                  <div style={{ fontSize:10, color:p.accent }}>{p.category} · {p.year}</div>
                </div>
                <button onClick={() => deletePortfolio(p.id)} style={{ background:"rgba(255,45,120,0.15)", border:"none", borderRadius:10, width:32, height:32, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
                  <Icon name="trash" size={14} color="#ff2d78" />
                </button>
              </div>
            ))}
          </>
        )}

        {tab === "messages" && (
          <>
            {msgs.length === 0 && <div style={{ textAlign:"center", padding:"40px 0", color:"#444", fontSize:13 }}>Tidak ada pesan</div>}
            {msgs.map(m => (
              <div key={m.id} onClick={() => markRead(m.id)} style={{ background:"rgba(255,255,255,0.04)", borderRadius:14, padding:"14px", marginBottom:8, border:`1px solid ${m.read ? "rgba(255,255,255,0.05)" : "rgba(0,170,255,0.25)"}`, cursor:"pointer" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:6 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                    {!m.read && <div style={{ width:8, height:8, borderRadius:"50%", background:"#00aaff", flexShrink:0 }}/>}
                    <div style={{ fontSize:13, fontWeight: m.read ? 500 : 700, color:"#fff" }}>{m.name}</div>
                  </div>
                  <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                    <div style={{ fontSize:10, color:"#444" }}>{m.time}</div>
                    <button onClick={e => { e.stopPropagation(); deleteMsg(m.id); }} style={{ background:"rgba(255,45,120,0.15)", border:"none", borderRadius:8, width:26, height:26, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
                      <Icon name="trash" size={12} color="#ff2d78" />
                    </button>
                  </div>
                </div>
                <div style={{ fontSize:12, color:"#aaa" }}>{m.subject}</div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
};

// ─── MAIN APP ────────────────────────────────────────────────────────────────
export default function PixelForgeApp() {
  const [screen, setScreen] = useState("home");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const navItems = [
    { id:"home", label:"Beranda", icon:"home" },
    { id:"portfolio", label:"Portfolio", icon:"folder" },
    { id:"services", label:"Layanan", icon:"star" },
    { id:"team", label:"Tim", icon:"people" },
    { id:"dashboard", label:"Admin", icon:"grid" },
  ];

  const screens = {
    home: <HomeScreen onNavigate={setScreen} isLoggedIn={isLoggedIn} />,
    portfolio: <PortfolioScreen onNavigate={setScreen} />,
    services: <ServicesScreen />,
    team: <TeamScreen />,
    contact: <ContactScreen />,
    dashboard: <DashboardScreen isLoggedIn={isLoggedIn} onLogin={() => setIsLoggedIn(true)} onLogout={() => setIsLoggedIn(false)} />,
  };

  return (
    <div style={{ display:"flex", alignItems:"center", justifyContent:"center", minHeight:"100vh", background:"#050508", fontFamily:"'DM Sans', 'Segoe UI', system-ui, sans-serif", padding:"20px 0" }}>
      <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />

      {/* Phone Frame */}
      <div style={{ width:390, height:780, background:"#111318", borderRadius:48, boxShadow:"0 0 0 10px #1a1d24, 0 0 0 12px #0d0f14, 0 60px 120px rgba(0,0,0,0.9), 0 0 80px rgba(0,170,255,0.08)", position:"relative", overflow:"hidden", display:"flex", flexDirection:"column" }}>

        {/* Status bar */}
        <div style={{ height:44, background:"#0a0c10", display:"flex", alignItems:"center", justifyContent:"space-between", padding:"0 24px", flexShrink:0 }}>
          <div style={{ fontSize:12, fontWeight:700, color:"#fff" }}>9:41</div>
          <div style={{ width:120, height:28, background:"#000", borderRadius:14, position:"absolute", left:"50%", transform:"translateX(-50%)" }}/>
          <div style={{ display:"flex", gap:6, alignItems:"center" }}>
            <div style={{ width:14, height:8, border:"1.5px solid #fff", borderRadius:2, position:"relative" }}><div style={{ position:"absolute", left:1, top:1, bottom:1, width:"70%", background:"#7bc142", borderRadius:1 }}/></div>
            <svg width="14" height="10" viewBox="0 0 14 10" fill="#fff"><path d="M7 2.5C4.5 2.5 2.3 3.6.9 5.4l1.4 1.3C3.3 5.3 5 4.5 7 4.5s3.7.8 4.7 2.2l1.4-1.3C11.7 3.6 9.5 2.5 7 2.5zm0-2.5C3.7 0 .8 1.5-.5 3.8l1.5 1.3C2.3 3 4.5 2 7 2s4.7 1 6 2.8l1.5-1.3C13.2 1.5 10.3 0 7 0zm0 5c-1.4 0-2.6.6-3.5 1.5L5 8c.5-.6 1.2-1 2-1s1.5.4 2 1l1.5-1.5C9.6 5.6 8.4 5 7 5z"/></svg>
            <svg width="5" height="10" viewBox="0 0 5 10" fill="#fff"><rect width="5" height="10" rx="1"/></svg>
          </div>
        </div>

        {/* Screen content */}
        <div style={{ flex:1, overflow:"hidden", position:"relative" }}>
          {screens[screen] || screens.home}
        </div>

        {/* Bottom nav */}
        <div style={{ height:76, background:"rgba(10,12,16,0.97)", borderTop:"1px solid rgba(255,255,255,0.06)", display:"flex", alignItems:"center", paddingBottom:8, flexShrink:0, backdropFilter:"blur(20px)" }}>
          {navItems.map(item => {
            const active = screen === item.id;
            return (
              <button key={item.id} onClick={() => setScreen(item.id)} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4, background:"none", border:"none", cursor:"pointer", padding:"8px 0", position:"relative" }}>
                {item.id === "dashboard" && isLoggedIn && <div style={{ position:"absolute", top:4, right:"25%", width:7, height:7, borderRadius:"50%", background:"#7bc142", border:"1.5px solid #0a0c10" }}/>}
                <div style={{ opacity: active ? 1 : 0.4, transform: active ? "scale(1.15)" : "scale(1)", transition:"all 0.2s", color: active ? "#00aaff" : "#fff" }}>
                  <Icon name={item.icon} size={20} color={active ? "#00aaff" : "#fff"} />
                </div>
                <div style={{ fontSize:9, fontWeight: active ? 700 : 500, color: active ? "#00aaff" : "#555", letterSpacing:.5 }}>{item.label}</div>
                {active && <div style={{ position:"absolute", bottom:0, width:16, height:2, background:"#00aaff", borderRadius:1 }}/>}
              </button>
            );
          })}
        </div>

        {/* Home indicator */}
        <div style={{ height:5, background:"#0a0c10", display:"flex", alignItems:"center", justifyContent:"center" }}>
          <div style={{ width:100, height:3, background:"rgba(255,255,255,0.2)", borderRadius:2 }}/>
        </div>
      </div>
    </div>
  );
}
