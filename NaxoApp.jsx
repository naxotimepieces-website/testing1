"use client";
import { useState, useEffect, useRef } from "react";

// ═══════════════════════════════════════════
// SHARED: Brand, Data, Components
// ═══════════════════════════════════════════

const BRAND = {
  navy: "#1a2744", gold: "#c9a84c", cream: "#f5f0e8",
  warmWhite: "#faf8f4", charcoal: "#2a2a2a", stone: "#8a8172", deepNavy: "#0f1a30",
};

const WATCHES = [
  { id:1, brand:"Cartier", model:"Must de Cartier Tank", era:"1980s", price:1280, style:"Tank", condition:"Excellent", movement:"Quartz", case_size:"28×20mm", case_material:"Gold Vermeil", dial:"Checkered Gold", strap:"Alligator", desc:"An iconic Must de Cartier Tank with the rare checkered champagne dial. Vermeil case in excellent condition with original blue sapphire cabochon crown.", img:"https://images.unsplash.com/photo-1622434641406-a158123450f9?w=600&q=80", sold:false },
  { id:2, brand:"Seiko", model:"Asterisk Reverso", era:"1980s", price:580, style:"Dress", condition:"Near Mint", movement:"Quartz", case_size:"30×24mm", case_material:"Gold Plated", dial:"White Roman", strap:"Crocodile", desc:"A hidden gem from Seiko's JDM-only Asterisk line. Features a reversible case inspired by the Jaeger-LeCoultre Reverso.", img:"https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&q=80", sold:false },
  { id:3, brand:"Omega", model:"De Ville Quartz", era:"1970s", price:450, style:"Dress", condition:"Good", movement:"Quartz", case_size:"33mm", case_material:"Stainless Steel", dial:"White Roman", strap:"Lizard", desc:"A refined Omega De Ville from the height of the quartz revolution. Cushion-shaped case with a clean white dial.", img:"https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=600&q=80", sold:false },
  { id:4, brand:"Universal Genève", model:"White Shadow", era:"1960s", price:680, style:"Dress", condition:"Good", movement:"Automatic", case_size:"34mm", case_material:"Stainless Steel", dial:"Silver Sunburst", strap:"Milanese Mesh", desc:"The White Shadow was Universal Genève's ultra-thin automatic — a marvel of 1960s engineering.", img:"https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=600&q=80", sold:false },
  { id:5, brand:"Longines", model:"Octagonal", era:"1930s", price:950, style:"Art Deco", condition:"Restored", movement:"Manual Wind", case_size:"29mm", case_material:"Gold Filled", dial:"Black Enamel", strap:"Lizard", desc:"A stunning Art Deco Longines with an octagonal gold case and glossy black enamel dial.", img:"https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&q=80", sold:false },
  { id:6, brand:"Seiko", model:"Dolce Two-Tone", era:"1980s", price:320, style:"Dress", condition:"Excellent", movement:"Quartz", case_size:"32mm", case_material:"SS/Gold", dial:"Champagne", strap:"Integrated Bracelet", desc:"Seiko's Dolce line represented their finest dress quartz offerings for the Japanese market.", img:"https://images.unsplash.com/photo-1526045431048-f857369baa09?w=600&q=80", sold:false },
  { id:7, brand:"Cartier", model:"Must Tank Tricolore", era:"1980s", price:1450, style:"Tank", condition:"Good", movement:"Quartz", case_size:"28×20mm", case_material:"Gold Vermeil", dial:"Tricolor", strap:"Lizard", desc:"The iconic Trinity tricolor dial in the Must de Cartier Tank.", img:"https://images.unsplash.com/photo-1622434641406-a158123450f9?w=600&q=80", sold:true },
  { id:8, brand:"Omega", model:"Genève Blue", era:"1970s", price:520, style:"Dress", condition:"Excellent", movement:"Manual Wind", case_size:"35×30mm", case_material:"Stainless Steel", dial:"Deep Blue", strap:"Calf Leather", desc:"A striking Omega Genève with an unusual chunky case and deep blue dial.", img:"https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=600&q=80", sold:false },
  { id:9, brand:"Seiko", model:"King Seiko Hi-Beat", era:"1970s", price:780, style:"Sport", condition:"Excellent", movement:"Automatic", case_size:"36mm", case_material:"Gold Plated", dial:"Champagne", strap:"Lizard", desc:"The King Seiko 5626 Hi-Beat — a 28,800 bph workhorse that rivaled Swiss chronometers.", img:"https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&q=80", sold:false },
];

const ARTICLES = [
  { id:1, title:"The Seiko You Didn't Know About", subtitle:"How Seiko's JDM-only Asterisk line quietly rivalled the Jaeger-LeCoultre Reverso", category:"Deep Dive", date:"28 Mar 2026", readTime:"5 min", img:"https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800&q=80", featured:true, body:[
    {type:"text",content:"If you've ever browsed a vintage watch market in Singapore, you've probably walked past a Seiko Asterisk without knowing it. And that's exactly what makes it special."},
    {type:"heading",content:"The Reverso Connection"},
    {type:"text",content:"The parallels to Jaeger-LeCoultre's iconic Reverso are impossible to ignore. Both feature rectangular cases that flip to reveal a second face. But while the Reverso carries a five-figure price tag, the Asterisk was designed for the Tokyo salaryman — elegant, functional, and affordable."},
    {type:"text",content:"The Asterisk's case is gold-plated with a white dial featuring Roman numerals, housed in a slim profile that slides under a shirt cuff with ease."},
    {type:"heading",content:"Why It Matters Now"},
    {type:"text",content:"In a market obsessed with Rolex Submariners and Omega Speedmasters, the Asterisk represents genuine horological creativity from a brand that had nothing to prove. Today, they can still be found for under S$800 in good condition."},
  ]},
  { id:2, title:"Why Neo-Vintage Is the Smartest Entry Into Watches", subtitle:"Forget saving for a Submariner — here's why watches from the '70s to '90s are the sweet spot", category:"Opinion", date:"20 Mar 2026", readTime:"4 min", img:"https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=800&q=80", featured:false, body:[
    {type:"text",content:"There's a common trajectory in the watch world: you start by wanting a Rolex, realize you can't afford one, and either give up or buy a homage. But there's a third path — neo-vintage."},
    {type:"heading",content:"What Is Neo-Vintage?"},
    {type:"text",content:"Neo-vintage refers to watches from roughly the 1950s to the 1990s — old enough to have character and history, but recent enough to be reliable daily wearers. A beautiful Omega De Ville from the 1970s can be had for under S$500."},
  ]},
  { id:3, title:"Cartier Tank Must: A Buyer's Guide", subtitle:"Everything you need to know before buying your first Must de Cartier Tank", category:"Guide", date:"12 Mar 2026", readTime:"7 min", img:"https://images.unsplash.com/photo-1622434641406-a158123450f9?w=800&q=80", featured:false, body:[
    {type:"text",content:"The Cartier Tank is one of the most recognizable watch designs ever created. And the Must de Cartier line is the most accessible way to own a genuine piece of that legacy."},
    {type:"heading",content:"What to Look For"},
    {type:"text",content:"Case condition is everything. The vermeil finish wears over time, particularly on the edges. Check that the blue sapphire cabochon crown is intact and original."},
  ]},
  { id:4, title:"Behind the Booth: Our Katong Square Pop-Up", subtitle:"What it's really like running a 3-day watch pop-up in Singapore", category:"Behind the Scenes", date:"6 Mar 2026", readTime:"4 min", img:"https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80", featured:false, body:[
    {type:"text",content:"It's 7AM on a Friday morning and we're unloading four suitcases of watches at Katong Square. The Retro Factory pop-up starts in three hours."},
    {type:"heading",content:"The People"},
    {type:"text",content:"The best part of any pop-up is the conversations. The uncle who brings his vintage Seiko 5 and stays for an hour. The couple choosing matching Cartier Tanks. The student buying their first 'real' watch."},
  ]},
  { id:5, title:"5 Watches Under S$500 That Look Like a Million Bucks", subtitle:"Affordable neo-vintage picks that punch way above their weight", category:"Guide", date:"25 Feb 2026", readTime:"5 min", img:"https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=800&q=80", featured:false, body:[
    {type:"text",content:"You don't need deep pockets to wear something special. Here are five watches we regularly stock that deliver serious style and heritage."},
    {type:"heading",content:"1. Seiko Dolce (S$250–350)"},
    {type:"text",content:"Seiko's Japan-only dress line is criminally underrated. Thin cases, beautiful dials, and quiet refinement you'd expect from a watch costing three times as much."},
    {type:"heading",content:"2. Omega De Ville Quartz (S$350–500)"},
    {type:"text",content:"Omega's dress quartz watches from the late '70s and '80s offer Swiss luxury branding and genuinely elegant designs at a fraction of current Omega prices."},
  ]},
];

const MILESTONES = [
  {year:"2022",title:"The Spark",desc:"Two friends discover a shared love for vintage watches."},
  {year:"2023",title:"Naxo Is Born",desc:"Officially launches with hand-picked Seiko and Omega pieces."},
  {year:"2023",title:"First Pop-Up",desc:"Our debut pop-up draws a crowd of curious collectors."},
  {year:"2024",title:"100 Watches Sold",desc:"A milestone that proved this wasn't just a hobby."},
  {year:"2025",title:"500+ Watches",desc:"Collection expands to Cartier, Longines, JLC, and more."},
  {year:"2026",title:"Going Online",desc:"We launch naxotimepieces.com."},
];

// ─── Shared Components ───

function Reveal({children,delay=0}) {
  const ref=useRef(null); const[v,setV]=useState(false);
  useEffect(()=>{const obs=new IntersectionObserver(([e])=>{if(e.isIntersecting)setV(true)},{threshold:0.1});if(ref.current)obs.observe(ref.current);return()=>obs.disconnect();},[]);
  return <div ref={ref} style={{opacity:v?1:0,transform:v?"translateY(0)":"translateY(30px)",transition:`all 0.8s cubic-bezier(0.22,1,0.36,1) ${delay}s`}}>{children}</div>;
}

function Counter({end,suffix="",duration=2000}) {
  const[count,setCount]=useState(0);const ref=useRef(null);const started=useRef(false);
  useEffect(()=>{const obs=new IntersectionObserver(([e])=>{if(e.isIntersecting&&!started.current){started.current=true;const s=performance.now();const step=(n)=>{const p=Math.min((n-s)/duration,1);setCount(Math.floor(p*end));if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)}},{threshold:0.5});if(ref.current)obs.observe(ref.current);return()=>obs.disconnect();},[end,duration]);
  return <span ref={ref}>{count}{suffix}</span>;
}

function Nav({scrolled,currentPage,navigate}) {
  const links=["Home","Shop","About","Journal","Events","Contact"];
  return (
    <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:100,background:scrolled?"rgba(26,39,68,0.97)":"transparent",backdropFilter:scrolled?"blur(12px)":"none",transition:"all 0.5s cubic-bezier(0.22,1,0.36,1)",borderBottom:scrolled?`1px solid rgba(201,168,76,0.15)`:"none"}}>
      <div style={{maxWidth:1400,margin:"0 auto",padding:"0 40px",display:"flex",alignItems:"center",justifyContent:"space-between",height:scrolled?64:72,transition:"height 0.5s ease"}}>
        <a onClick={()=>navigate("home")} style={{cursor:"pointer",display:"flex",alignItems:"center"}}>
          <span style={{fontFamily:"'Playfair Display',serif",fontSize:20,fontWeight:700,color:BRAND.gold,letterSpacing:3}}>NAXO</span>
          <span style={{fontFamily:"'Cormorant Garamond',serif",fontSize:10,color:"rgba(255,255,255,0.45)",letterSpacing:4,textTransform:"uppercase",marginLeft:10,marginTop:2}}>Timepieces</span>
        </a>
        <div style={{display:"flex",gap:32,alignItems:"center"}}>
          {links.map(l=>{const key=l.toLowerCase();return(
            <a key={l} onClick={()=>navigate(key==="home"?"home":key)} style={{fontFamily:"'Cormorant Garamond',serif",fontSize:13,color:currentPage===(key==="home"?"home":key)?BRAND.gold:"rgba(255,255,255,0.65)",textDecoration:"none",letterSpacing:2.5,textTransform:"uppercase",cursor:"pointer",transition:"color 0.3s"}}
            onMouseEnter={e=>e.target.style.color=BRAND.gold} onMouseLeave={e=>{if(currentPage!==(key==="home"?"home":key))e.target.style.color="rgba(255,255,255,0.65)"}}>{l}</a>
          )})}
        </div>
      </div>
    </nav>
  );
}

function Footer({navigate}) {
  return (
    <footer style={{background:BRAND.navy,borderTop:`1px solid rgba(201,168,76,0.1)`,padding:"32px 0"}}>
      <div style={{maxWidth:1400,margin:"0 auto",padding:"0 40px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <a onClick={()=>navigate("home")} style={{cursor:"pointer"}}>
          <span style={{fontFamily:"'Playfair Display',serif",fontSize:16,color:BRAND.gold,letterSpacing:2}}>NAXO <span style={{fontFamily:"'Cormorant Garamond',serif",fontSize:10,color:"rgba(245,240,232,0.4)",letterSpacing:3}}>TIMEPIECES</span></span>
        </a>
        <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:12,color:"rgba(245,240,232,0.35)",letterSpacing:2}}>© 2026 Naxo Timepieces</div>
      </div>
    </footer>
  );
}

function PageHero({tag,title,titleGold,subtitle}) {
  const[loaded,setLoaded]=useState(false);useEffect(()=>{setTimeout(()=>setLoaded(true),100)},[]);
  return(
    <section style={{paddingTop:100,paddingBottom:60,background:`linear-gradient(160deg,${BRAND.deepNavy} 0%,${BRAND.navy} 60%,#1e3255 100%)`,position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",inset:0,opacity:0.03,backgroundImage:`linear-gradient(rgba(201,168,76,1) 1px,transparent 1px),linear-gradient(90deg,rgba(201,168,76,1) 1px,transparent 1px)`,backgroundSize:"80px 80px"}}/>
      <div style={{maxWidth:1400,margin:"0 auto",padding:"80px 40px 40px",position:"relative"}}>
        <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:12,color:BRAND.gold,letterSpacing:6,textTransform:"uppercase",marginBottom:24,opacity:loaded?1:0,transform:loaded?"translateY(0)":"translateY(20px)",transition:"all 0.8s ease 0.2s"}}>{tag}</div>
        <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(40px,5vw,64px)",color:BRAND.cream,fontWeight:700,lineHeight:1.08,margin:"0 0 24px",opacity:loaded?1:0,transform:loaded?"translateY(0)":"translateY(40px)",transition:"all 1s ease 0.4s"}} dangerouslySetInnerHTML={{__html:`${title} <span style="color:${BRAND.gold};font-style:italic">${titleGold}</span>`}}/>
        {subtitle&&<p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:20,color:"rgba(245,240,232,0.5)",maxWidth:480,lineHeight:1.7,opacity:loaded?1:0,transform:loaded?"translateY(0)":"translateY(30px)",transition:"all 0.8s ease 0.6s"}}>{subtitle}</p>}
      </div>
    </section>
  );
}

function GoldButton({children,onClick,ghost=false}) {
  return <button onClick={onClick} style={{fontFamily:"'Cormorant Garamond',serif",fontSize:14,letterSpacing:3,textTransform:"uppercase",background:ghost?"transparent":BRAND.gold,color:ghost?BRAND.cream:BRAND.navy,border:ghost?`1px solid rgba(245,240,232,0.25)`:"none",padding:"16px 36px",cursor:"pointer",fontWeight:600,transition:"all 0.3s"}}
  onMouseEnter={e=>{if(ghost){e.target.style.borderColor=BRAND.gold;e.target.style.color=BRAND.gold}else{e.target.style.background="#d4b45e"}}}
  onMouseLeave={e=>{if(ghost){e.target.style.borderColor="rgba(245,240,232,0.25)";e.target.style.color=BRAND.cream}else{e.target.style.background=BRAND.gold}}}>{children}</button>;
}

// ═══════════════════════════════════════════
// PAGE: HOME
// ═══════════════════════════════════════════

function HomePage({navigate}) {
  const[loaded,setLoaded]=useState(false);const[hovId,setHovId]=useState(null);const[sellHov,setSellHov]=useState(null);
  useEffect(()=>{setTimeout(()=>setLoaded(true),100)},[]);
  const featured=WATCHES.slice(0,6);

  return(<>
    {/* HERO */}
    <section style={{position:"relative",minHeight:"100vh",display:"flex",alignItems:"center",overflow:"hidden",background:`linear-gradient(135deg,${BRAND.deepNavy} 0%,${BRAND.navy} 50%,#1e3255 100%)`}}>
      <div style={{position:"absolute",inset:0,opacity:0.04,backgroundImage:`linear-gradient(rgba(201,168,76,1) 1px,transparent 1px),linear-gradient(90deg,rgba(201,168,76,1) 1px,transparent 1px)`,backgroundSize:"80px 80px"}}/>
      <div style={{maxWidth:1400,margin:"0 auto",padding:"140px 40px 80px",display:"grid",gridTemplateColumns:"1fr 1fr",gap:80,alignItems:"center",width:"100%"}}>
        <div>
          <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:13,color:BRAND.gold,letterSpacing:6,textTransform:"uppercase",marginBottom:32,opacity:loaded?1:0,transform:loaded?"translateY(0)":"translateY(20px)",transition:"all 0.8s ease 0.2s"}}>Est. 2023 — Singapore</div>
          <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(42px,5.5vw,78px)",fontWeight:700,color:BRAND.cream,lineHeight:1.05,margin:"0 0 32px",opacity:loaded?1:0,transform:loaded?"translateY(0)":"translateY(40px)",transition:"all 1s ease 0.4s"}}>Curating<br/><span style={{color:BRAND.gold,fontStyle:"italic"}}>Moments</span>,<br/>One Watch<br/>at a Time</h1>
          <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:20,color:"rgba(245,240,232,0.6)",lineHeight:1.7,maxWidth:420,marginBottom:48,opacity:loaded?1:0,transition:"all 0.8s ease 0.6s"}}>Neo-vintage timepieces from the 1950s to 1990s — sourced, authenticated, and restored with care in Singapore.</p>
          <div style={{display:"flex",gap:20,opacity:loaded?1:0,transition:"all 0.8s ease 0.8s"}}>
            <GoldButton onClick={()=>navigate("shop")}>Browse Collection</GoldButton>
            <GoldButton ghost onClick={()=>navigate("about")}>Our Story</GoldButton>
          </div>
        </div>
        <div style={{position:"relative",height:"70vh",minHeight:500,opacity:loaded?1:0,transform:loaded?"translateX(0)":"translateX(60px)",transition:"all 1.2s cubic-bezier(0.22,1,0.36,1) 0.5s"}}>
          <div style={{position:"absolute",top:"5%",right:0,width:"75%",height:"70%",background:`url('https://images.unsplash.com/photo-1622434641406-a158123450f9?w=800&q=80') center/cover`,filter:"sepia(0.15) contrast(1.05)"}}/>
          <div style={{position:"absolute",bottom:"5%",left:0,width:"55%",height:"45%",background:`url('https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&q=80') center/cover`,border:`3px solid ${BRAND.gold}`}}/>
          <div style={{position:"absolute",top:0,right:"8%",width:"70%",height:"65%",border:`1px solid rgba(201,168,76,0.3)`,transform:"translate(12px,-12px)",pointerEvents:"none"}}/>
        </div>
      </div>
      <div style={{position:"absolute",bottom:0,left:0,right:0,borderTop:`1px solid rgba(201,168,76,0.15)`,background:"rgba(15,26,48,0.6)",backdropFilter:"blur(8px)"}}>
        <div style={{maxWidth:1400,margin:"0 auto",padding:"24px 40px",display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:40}}>
          {[{n:500,s:"+",l:"Watches Sold"},{n:30,s:"+",l:"Pop-Ups Held"},{n:7,s:"",l:"Brands Curated"},{n:1000,s:"+",l:"Happy Collectors"}].map((s,i)=>(
            <div key={i} style={{textAlign:"center"}}><div style={{fontFamily:"'Playfair Display',serif",fontSize:32,color:BRAND.gold,fontWeight:700}}><Counter end={s.n} suffix={s.s}/></div><div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:12,color:"rgba(245,240,232,0.5)",letterSpacing:3,textTransform:"uppercase",marginTop:4}}>{s.l}</div></div>
          ))}
        </div>
      </div>
    </section>

    {/* FEATURED COLLECTION */}
    <section style={{background:BRAND.warmWhite,padding:"100px 0"}}>
      <div style={{maxWidth:1400,margin:"0 auto",padding:"0 40px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:60}}>
          <div>
            <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:12,color:BRAND.gold,letterSpacing:5,textTransform:"uppercase",marginBottom:12}}>The Collection</div>
            <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(36px,4vw,56px)",color:BRAND.navy,fontWeight:700,margin:0}}>Recently <span style={{fontStyle:"italic",color:BRAND.gold}}>Acquired</span></h2>
          </div>
          <a onClick={()=>navigate("shop")} style={{fontFamily:"'Cormorant Garamond',serif",fontSize:13,color:BRAND.navy,letterSpacing:3,textTransform:"uppercase",textDecoration:"none",borderBottom:`1px solid ${BRAND.gold}`,paddingBottom:4,cursor:"pointer"}}>View All →</a>
        </div>
        {/* Brand pills */}
        <div style={{display:"flex",gap:12,marginBottom:48,flexWrap:"wrap"}}>
          {["All","Seiko","Omega","Cartier","Longines","Universal Genève","Rolex"].map((cat,i)=>(
            <button key={cat} onClick={()=>navigate("shop")} style={{fontFamily:"'Cormorant Garamond',serif",fontSize:13,letterSpacing:2,textTransform:"uppercase",background:i===0?BRAND.navy:"transparent",color:i===0?BRAND.cream:BRAND.navy,border:`1px solid ${i===0?BRAND.navy:"rgba(26,39,68,0.2)"}`,padding:"10px 24px",cursor:"pointer",transition:"all 0.3s"}}>{cat}</button>
          ))}
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:24}}>
          {featured.map((w,i)=>(
            <div key={w.id} onMouseEnter={()=>setHovId(w.id)} onMouseLeave={()=>setHovId(null)} onClick={()=>navigate("shop")} style={{position:"relative",gridRow:i===0?"span 2":"span 1",cursor:"pointer",overflow:"hidden",background:BRAND.cream}}>
              <div style={{width:"100%",paddingBottom:i===0?"130%":"120%",background:`url('${w.img}') center/cover`,filter:"sepia(0.08)",transition:"transform 0.8s cubic-bezier(0.22,1,0.36,1)",transform:hovId===w.id?"scale(1.05)":"scale(1)"}}/>
              <div style={{position:"absolute",bottom:0,left:0,right:0,padding:"40px 24px 24px",background:"linear-gradient(transparent,rgba(15,26,48,0.85))"}}>
                <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:11,color:BRAND.gold,letterSpacing:3,textTransform:"uppercase",marginBottom:6}}>{w.era} · {w.style}</div>
                <div style={{fontFamily:"'Playfair Display',serif",fontSize:i===0?24:18,color:BRAND.cream,fontWeight:600}}>{w.brand}</div>
                <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:14,color:"rgba(245,240,232,0.7)",marginBottom:8}}>{w.model}</div>
                <div style={{fontFamily:"'Playfair Display',serif",fontSize:18,color:BRAND.gold,fontWeight:600}}>S${w.price.toLocaleString()}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* SELL YOUR WATCH */}
    <section style={{background:`linear-gradient(160deg,${BRAND.deepNavy} 0%,${BRAND.navy} 100%)`,padding:"100px 0",position:"relative",overflow:"hidden"}}>
      <div style={{maxWidth:1400,margin:"0 auto",padding:"0 40px",display:"grid",gridTemplateColumns:"1fr 1fr",gap:80,alignItems:"center",position:"relative"}}>
        <div>
          <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:12,color:BRAND.gold,letterSpacing:5,textTransform:"uppercase",marginBottom:20}}>Buy · Trade · Consign</div>
          <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(32px,4vw,52px)",color:BRAND.cream,fontWeight:700,lineHeight:1.1,margin:"0 0 24px"}}>Sell Us Your<br/><span style={{color:BRAND.gold,fontStyle:"italic"}}>Watch</span></h2>
          <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:18,color:"rgba(245,240,232,0.55)",lineHeight:1.8,marginBottom:40,maxWidth:440}}>Got a watch you're ready to part with? We buy, trade, and consign watches from brands like Seiko, Omega, Cartier, Rolex, and more. Fair prices, quick payment, no hassle.</p>
          <div style={{display:"flex",gap:16}}>
            <GoldButton onClick={()=>navigate("contact")}>Get a Quote</GoldButton>
            <GoldButton ghost onClick={()=>navigate("about")}>How It Works</GoldButton>
          </div>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:16}}>
          {[{icon:"◎",title:"Sell",desc:"Get a fair cash offer. No lowballing — we value your timepiece honestly."},{icon:"⇄",title:"Trade",desc:"Swap your current piece towards something new from our collection."},{icon:"◈",title:"Consign",desc:"Let us sell it for you. We handle photos, listing, and buyer communication."}].map((s,i)=>(
            <div key={s.title} onMouseEnter={()=>setSellHov(i)} onMouseLeave={()=>setSellHov(null)} style={{display:"flex",alignItems:"center",gap:24,padding:"28px 32px",background:sellHov===i?"rgba(201,168,76,0.08)":"rgba(245,240,232,0.03)",border:`1px solid ${sellHov===i?"rgba(201,168,76,0.3)":"rgba(245,240,232,0.06)"}`,transition:"all 0.4s",cursor:"pointer",transform:sellHov===i?"translateX(8px)":"translateX(0)"}}>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:28,color:BRAND.gold,width:48,textAlign:"center",flexShrink:0}}>{s.icon}</div>
              <div><div style={{fontFamily:"'Playfair Display',serif",fontSize:20,color:BRAND.cream,fontWeight:600,marginBottom:6}}>{s.title}</div><div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:15,color:"rgba(245,240,232,0.5)",lineHeight:1.6}}>{s.desc}</div></div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* ABOUT STRIP */}
    <section style={{background:BRAND.navy,padding:"100px 0",position:"relative"}}>
      <div style={{maxWidth:1400,margin:"0 auto",padding:"0 40px",display:"grid",gridTemplateColumns:"1fr 1fr",gap:80,alignItems:"center"}}>
        <div>
          <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:12,color:BRAND.gold,letterSpacing:5,textTransform:"uppercase",marginBottom:20}}>Our Story</div>
          <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(32px,3.5vw,48px)",color:BRAND.cream,fontWeight:700,lineHeight:1.15,margin:"0 0 28px"}}>Two Friends,<br/><span style={{color:BRAND.gold,fontStyle:"italic"}}>One Passion</span></h2>
          <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:18,color:"rgba(245,240,232,0.65)",lineHeight:1.8,marginBottom:32}}>What started as a shared obsession between two friends has grown into Naxo Timepieces — a trusted name in neo-vintage watches. We source, authenticate, and lovingly restore timepieces from the golden decades of watchmaking.</p>
          <GoldButton onClick={()=>navigate("about")}>Read Our Story</GoldButton>
        </div>
        <div style={{position:"relative"}}>
          <div style={{width:"100%",paddingBottom:"100%",background:`url('https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=700&q=80') center/cover`,filter:"sepia(0.12)"}}/>
        </div>
      </div>
    </section>

    {/* EVENTS */}
    <section style={{background:BRAND.cream,padding:"100px 0"}}>
      <div style={{maxWidth:1400,margin:"0 auto",padding:"0 40px"}}>
        <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:12,color:BRAND.gold,letterSpacing:5,textTransform:"uppercase",marginBottom:12}}>Pop-ups & Events</div>
        <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(32px,3.5vw,48px)",color:BRAND.navy,fontWeight:700,margin:"0 0 48px"}}>Meet Us <span style={{fontStyle:"italic",color:BRAND.gold}}>In Person</span></h2>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:24}}>
          {[{title:"The Retro Factory",date:"3–5 Apr 2026",loc:"Katong Square",note:"Free Sake"},{title:"Wine & Watches",date:"Coming Soon",loc:"TBA",note:"By Invite"}].map((ev,i)=>(
            <div key={i} onClick={()=>navigate("events")} style={{border:`1px solid rgba(26,39,68,0.12)`,padding:40,position:"relative",background:BRAND.warmWhite,cursor:"pointer",transition:"all 0.4s"}} onMouseEnter={e=>e.currentTarget.style.borderColor=BRAND.gold} onMouseLeave={e=>e.currentTarget.style.borderColor="rgba(26,39,68,0.12)"}>
              {ev.note&&<div style={{position:"absolute",top:16,right:16,background:BRAND.gold,padding:"6px 14px",fontFamily:"'Cormorant Garamond',serif",fontSize:10,color:BRAND.navy,letterSpacing:2,textTransform:"uppercase",fontWeight:700}}>{ev.note}</div>}
              <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:13,color:BRAND.stone,letterSpacing:3,textTransform:"uppercase",marginBottom:12}}>{ev.date}</div>
              <div style={{fontFamily:"'Playfair Display',serif",fontSize:28,color:BRAND.navy,fontWeight:700,marginBottom:8}}>{ev.title}</div>
              <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:16,color:BRAND.stone}}>{ev.loc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* JOURNAL */}
    <section style={{background:BRAND.warmWhite,padding:"100px 0"}}>
      <div style={{maxWidth:1400,margin:"0 auto",padding:"0 40px"}}>
        <div style={{display:"flex",alignItems:"center",gap:24,marginBottom:48}}>
          <div style={{flex:1,height:1,background:"linear-gradient(90deg,transparent,rgba(201,168,76,0.3),transparent)"}}/>
          <span style={{fontFamily:"'Cormorant Garamond',serif",fontSize:11,color:BRAND.stone,letterSpacing:5,textTransform:"uppercase"}}>From the Journal</span>
          <div style={{flex:1,height:1,background:"linear-gradient(90deg,transparent,rgba(201,168,76,0.3),transparent)"}}/>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:24}}>
          {ARTICLES.slice(0,3).map((a,i)=>(
            <div key={a.id} onClick={()=>navigate("journal")} style={{border:`1px solid rgba(26,39,68,0.08)`,background:BRAND.cream,cursor:"pointer",overflow:"hidden",transition:"all 0.4s"}} onMouseEnter={e=>{e.currentTarget.style.borderColor=BRAND.gold;e.currentTarget.style.transform="translateY(-4px)"}} onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(26,39,68,0.08)";e.currentTarget.style.transform="translateY(0)"}}>
              <div style={{position:"relative",overflow:"hidden"}}>
                <div style={{width:"100%",paddingBottom:"65%",background:`url('${a.img}') center/cover`,filter:"sepia(0.1)"}}/>
                <div style={{position:"absolute",bottom:0,left:0,right:0,height:"50%",background:`linear-gradient(transparent,${BRAND.cream})`}}/>
                <div style={{position:"absolute",top:16,left:16,background:"rgba(15,26,48,0.75)",backdropFilter:"blur(4px)",padding:"5px 14px",fontFamily:"'Cormorant Garamond',serif",fontSize:10,color:BRAND.gold,letterSpacing:3,textTransform:"uppercase"}}>{a.category}</div>
              </div>
              <div style={{padding:"0 28px 32px",marginTop:-32,position:"relative"}}>
                <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:22,color:BRAND.navy,fontWeight:600,lineHeight:1.3,margin:"0 0 16px"}}>{a.title}</h3>
                <div style={{display:"flex",justifyContent:"space-between"}}><span style={{fontFamily:"'Cormorant Garamond',serif",fontSize:13,color:BRAND.stone}}>{a.readTime} read</span><span style={{fontFamily:"'Cormorant Garamond',serif",fontSize:13,color:BRAND.navy,letterSpacing:2,textTransform:"uppercase"}}>Read →</span></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section style={{background:BRAND.deepNavy,padding:"100px 0",textAlign:"center",position:"relative"}}>
      <div style={{position:"absolute",inset:0,opacity:0.03,backgroundImage:`radial-gradient(circle at 2px 2px,${BRAND.gold} 1px,transparent 0)`,backgroundSize:"40px 40px"}}/>
      <div style={{maxWidth:600,margin:"0 auto",padding:"0 40px",position:"relative"}}>
        <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(32px,4vw,52px)",color:BRAND.cream,fontWeight:700,lineHeight:1.15,margin:"0 0 24px"}}>Found Your Next<br/><span style={{color:BRAND.gold,fontStyle:"italic"}}>Timepiece</span>?</h2>
        <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:18,color:"rgba(245,240,232,0.55)",lineHeight:1.7,marginBottom:40}}>DM us on Instagram, Telegram, or drop us a message. We're always happy to help you find the one.</p>
        <div style={{display:"flex",gap:16,justifyContent:"center"}}>
          <GoldButton onClick={()=>navigate("contact")}>Contact Us</GoldButton>
          <GoldButton ghost onClick={()=>navigate("shop")}>Browse Watches</GoldButton>
        </div>
      </div>
    </section>
  </>);
}

// ═══════════════════════════════════════════
// PAGE: SHOP
// ═══════════════════════════════════════════

function ShopPage({navigate}) {
  const[brand,setBrand]=useState("All");const[style,setStyle]=useState("All");const[sort,setSort]=useState("Newest");const[showSold,setShowSold]=useState(false);const[sel,setSel]=useState(null);const[q,setQ]=useState("");const[hovId,setHovId]=useState(null);
  const BRANDS=["All","Seiko","Omega","Cartier","Longines","Universal Genève"];const STYLES=["All","Dress","Tank","Sport","Art Deco"];
  let f=WATCHES.filter(w=>{if(brand!=="All"&&w.brand!==brand)return false;if(style!=="All"&&w.style!==style)return false;if(!showSold&&w.sold)return false;if(q){const s=q.toLowerCase();return(w.brand+w.model+w.era+w.style).toLowerCase().includes(s)}return true});
  if(sort==="Price: Low → High")f.sort((a,b)=>a.price-b.price);if(sort==="Price: High → Low")f.sort((a,b)=>b.price-a.price);

  return(<>
    <PageHero tag="The Collection" title="Our " titleGold="Catalog" subtitle="Browse our curated selection of neo-vintage timepieces."/>
    {/* Filters */}
    <section style={{background:BRAND.cream,borderBottom:`1px solid rgba(26,39,68,0.06)`,position:"sticky",top:64,zIndex:50}}>
      <div style={{maxWidth:1400,margin:"0 auto",padding:"16px 40px",display:"flex",alignItems:"center",gap:20,flexWrap:"wrap"}}>
        <input type="text" placeholder="Search..." value={q} onChange={e=>setQ(e.target.value)} style={{padding:"8px 14px",fontFamily:"'Cormorant Garamond',serif",fontSize:14,color:BRAND.navy,background:BRAND.warmWhite,border:`1px solid rgba(26,39,68,0.1)`,outline:"none",width:180,letterSpacing:1}}/>
        <div style={{width:1,height:28,background:"rgba(26,39,68,0.1)"}}/>
        {BRANDS.map(b=><button key={b} onClick={()=>setBrand(b)} style={{fontFamily:"'Cormorant Garamond',serif",fontSize:12,padding:"6px 14px",background:brand===b?BRAND.navy:"transparent",color:brand===b?BRAND.cream:BRAND.navy,border:`1px solid ${brand===b?BRAND.navy:"rgba(26,39,68,0.12)"}`,cursor:"pointer",transition:"all 0.2s"}}>{b}</button>)}
        <div style={{width:1,height:28,background:"rgba(26,39,68,0.1)"}}/>
        {STYLES.map(s=><button key={s} onClick={()=>setStyle(s)} style={{fontFamily:"'Cormorant Garamond',serif",fontSize:12,padding:"6px 14px",background:style===s?BRAND.navy:"transparent",color:style===s?BRAND.cream:BRAND.navy,border:`1px solid ${style===s?BRAND.navy:"rgba(26,39,68,0.12)"}`,cursor:"pointer",transition:"all 0.2s"}}>{s}</button>)}
        <div style={{flex:1}}/>
        <label style={{fontFamily:"'Cormorant Garamond',serif",fontSize:12,color:BRAND.stone,display:"flex",alignItems:"center",gap:6,cursor:"pointer"}}><input type="checkbox" checked={showSold} onChange={e=>setShowSold(e.target.checked)} style={{accentColor:BRAND.gold}}/>Sold</label>
        <select value={sort} onChange={e=>setSort(e.target.value)} style={{fontFamily:"'Cormorant Garamond',serif",fontSize:12,color:BRAND.navy,background:BRAND.warmWhite,border:`1px solid rgba(26,39,68,0.12)`,padding:"6px 10px",outline:"none",cursor:"pointer"}}>{["Newest","Price: Low → High","Price: High → Low"].map(o=><option key={o}>{o}</option>)}</select>
      </div>
    </section>
    {/* Grid */}
    <section style={{padding:"48px 0 100px",background:BRAND.warmWhite}}>
      <div style={{maxWidth:1400,margin:"0 auto",padding:"0 40px"}}>
        {f.length===0?<div style={{textAlign:"center",padding:"100px 0",fontFamily:"'Cormorant Garamond',serif",fontSize:20,color:BRAND.stone}}>No watches found — try adjusting filters</div>:
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:20}}>
          {f.map((w,i)=>(
            <div key={w.id} onMouseEnter={()=>setHovId(w.id)} onMouseLeave={()=>setHovId(null)} onClick={()=>setSel(w)} style={{position:"relative",cursor:"pointer",overflow:"hidden",background:BRAND.cream,gridRow:i%5===0?"span 2":"span 1"}}>
              <div style={{width:"100%",paddingBottom:i%5===0?"130%":"120%",position:"relative",overflow:"hidden"}}><div style={{position:"absolute",inset:0,background:`url('${w.img}') center/cover`,filter:"sepia(0.08)",transition:"transform 0.8s cubic-bezier(0.22,1,0.36,1)",transform:hovId===w.id?"scale(1.05)":"scale(1)"}}/>
              {w.sold&&<div style={{position:"absolute",inset:0,background:"rgba(15,26,48,0.35)",display:"flex",alignItems:"center",justifyContent:"center"}}><span style={{fontFamily:"'Playfair Display',serif",fontSize:18,color:BRAND.cream,letterSpacing:6,textTransform:"uppercase",padding:"10px 28px",border:"2px solid rgba(245,240,232,0.6)",fontWeight:700}}>Sold</span></div>}</div>
              <div style={{padding:"16px 16px 20px",borderTop:`1px solid rgba(201,168,76,${hovId===w.id?"0.4":"0.1"})`,transition:"border-color 0.4s"}}>
                <div style={{display:"flex",justifyContent:"space-between"}}><div><div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:10,color:BRAND.gold,letterSpacing:3,textTransform:"uppercase",marginBottom:4}}>{w.era} · {w.style}</div><div style={{fontFamily:"'Playfair Display',serif",fontSize:16,color:BRAND.navy,fontWeight:600}}>{w.brand}</div><div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:13,color:BRAND.stone,marginTop:2}}>{w.model}</div></div><div style={{fontFamily:"'Playfair Display',serif",fontSize:16,color:w.sold?BRAND.stone:BRAND.gold,fontWeight:600,textDecoration:w.sold?"line-through":"none"}}>S${w.price.toLocaleString()}</div></div>
              </div>
            </div>
          ))}
        </div>}
      </div>
    </section>
    {/* Sourcing CTA */}
    <section style={{background:BRAND.navy,padding:"60px 0"}}>
      <div style={{maxWidth:1400,margin:"0 auto",padding:"0 40px",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:24}}>
        <div><h3 style={{fontFamily:"'Playfair Display',serif",fontSize:28,color:BRAND.cream,fontWeight:700,margin:"0 0 8px"}}>Looking for something <span style={{color:BRAND.gold,fontStyle:"italic"}}>specific</span>?</h3><p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:16,color:"rgba(245,240,232,0.5)",margin:0}}>We source watches on request. Tell us what you're after.</p></div>
        <GoldButton onClick={()=>navigate("contact")}>Request a Watch</GoldButton>
      </div>
    </section>
    {/* Drawer */}
    {sel&&<><div onClick={()=>setSel(null)} style={{position:"fixed",inset:0,zIndex:200,background:"rgba(15,26,48,0.6)",backdropFilter:"blur(4px)",animation:"fadeIn 0.3s ease"}}/>
    <div style={{position:"fixed",top:0,right:0,bottom:0,zIndex:201,width:"min(680px,90vw)",background:BRAND.warmWhite,boxShadow:"-20px 0 60px rgba(0,0,0,0.3)",overflowY:"auto",animation:"slideIn 0.4s cubic-bezier(0.22,1,0.36,1)"}}>
      <button onClick={()=>setSel(null)} style={{position:"sticky",top:20,float:"right",marginRight:24,zIndex:10,background:BRAND.navy,border:"none",color:BRAND.cream,width:44,height:44,borderRadius:"50%",cursor:"pointer",fontSize:20,display:"flex",alignItems:"center",justifyContent:"center"}}>✕</button>
      <div style={{width:"100%",paddingBottom:"100%",position:"relative",background:BRAND.cream}}><div style={{position:"absolute",inset:0,background:`url('${sel.img}') center/cover`,filter:"sepia(0.08)"}}/></div>
      <div style={{padding:"40px 40px 60px"}}>
        <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:12,color:BRAND.gold,letterSpacing:4,textTransform:"uppercase",marginBottom:8}}>{sel.era} · {sel.style}</div>
        <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:36,color:BRAND.navy,fontWeight:700,margin:"0 0 4px"}}>{sel.brand}</h2>
        <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:20,color:BRAND.stone,margin:"0 0 24px"}}>{sel.model}</p>
        <div style={{fontFamily:"'Playfair Display',serif",fontSize:32,color:sel.sold?BRAND.stone:BRAND.gold,fontWeight:700,marginBottom:32,textDecoration:sel.sold?"line-through":"none"}}>S${sel.price.toLocaleString()}</div>
        <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:17,color:BRAND.charcoal,lineHeight:1.8,marginBottom:40}}>{sel.desc}</p>
        <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:11,color:BRAND.gold,letterSpacing:4,textTransform:"uppercase",marginBottom:16,paddingBottom:12,borderBottom:`1px solid rgba(201,168,76,0.2)`}}>Specifications</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"16px 32px",marginBottom:40}}>
          {[["Movement",sel.movement],["Case",sel.case_size],["Material",sel.case_material],["Dial",sel.dial],["Strap",sel.strap],["Condition",sel.condition]].map(([l,v])=><div key={l}><div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:11,color:BRAND.stone,letterSpacing:2,textTransform:"uppercase",marginBottom:4}}>{l}</div><div style={{fontFamily:"'Playfair Display',serif",fontSize:15,color:BRAND.navy,fontWeight:600}}>{v}</div></div>)}
        </div>
        {!sel.sold&&<GoldButton onClick={()=>navigate("contact")}>Enquire Now</GoldButton>}
      </div>
    </div></>}
  </>);
}

// ═══════════════════════════════════════════
// PAGE: ABOUT
// ═══════════════════════════════════════════

function AboutPage({navigate}) {
  return(<>
    <PageHero tag="Our Story" title="It Started With Two Watches &amp; a " titleGold="Friendship" subtitle="What began as two friends geeking out over forgotten Seikos has become Singapore's go-to destination for neo-vintage timepieces."/>
    {/* Story */}
    <section style={{background:BRAND.warmWhite,padding:"100px 0"}}><div style={{maxWidth:1400,margin:"0 auto",padding:"0 40px",display:"grid",gridTemplateColumns:"1fr 1fr",gap:80,alignItems:"center"}}>
      <Reveal><div style={{borderLeft:`3px solid ${BRAND.gold}`,paddingLeft:40}}><div style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(24px,2.5vw,36px)",color:BRAND.navy,fontWeight:600,lineHeight:1.4,fontStyle:"italic",marginBottom:32}}>"We fell in love with the idea that a beautifully made watch from 1970 could still turn heads — and cost less than a new smartwatch."</div><div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:14,color:BRAND.gold,letterSpacing:3,textTransform:"uppercase"}}>— The Founders</div></div></Reveal>
      <Reveal delay={0.2}><div><p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:18,color:BRAND.charcoal,lineHeight:1.85,marginBottom:24}}>It started the way most good things do — by accident. We were two friends who stumbled into the rabbit hole of vintage watches. One late night browsing Japanese auction sites turned into twenty.</p><p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:18,color:BRAND.charcoal,lineHeight:1.85}}>Naxo Timepieces was born from the belief that great watches shouldn't be gatekept. That you don't need to spend thousands to own something with genuine horological heritage.</p></div></Reveal>
    </div></section>
    {/* Timeline */}
    <section style={{background:BRAND.navy,padding:"100px 0",position:"relative"}}><div style={{position:"absolute",inset:0,opacity:0.03,backgroundImage:`radial-gradient(circle at 1.5px 1.5px,${BRAND.gold} 1px,transparent 0)`,backgroundSize:"32px 32px"}}/>
      <div style={{maxWidth:900,margin:"0 auto",padding:"0 40px",position:"relative"}}>
        <Reveal><div style={{textAlign:"center",marginBottom:64}}><div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:12,color:BRAND.gold,letterSpacing:5,textTransform:"uppercase",marginBottom:16}}>The Journey</div><h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(32px,3.5vw,48px)",color:BRAND.cream,fontWeight:700,margin:0}}>How We Got <span style={{fontStyle:"italic",color:BRAND.gold}}>Here</span></h2></div></Reveal>
        <div style={{position:"relative"}}><div style={{position:"absolute",left:"50%",top:0,bottom:0,width:1,background:"rgba(201,168,76,0.25)",transform:"translateX(-50%)"}}/>
          {MILESTONES.map((m,i)=>{const isL=i%2===0;return(<Reveal key={i} delay={i*0.08}><div style={{display:"grid",gridTemplateColumns:"1fr 50px 1fr",alignItems:"center",marginBottom:40}}>
            <div style={{textAlign:"right",paddingRight:28,opacity:isL?1:0}}>{isL&&<><div style={{fontFamily:"'Playfair Display',serif",fontSize:14,color:BRAND.gold,fontWeight:700,letterSpacing:2,marginBottom:6}}>{m.year}</div><div style={{fontFamily:"'Playfair Display',serif",fontSize:18,color:BRAND.cream,fontWeight:600,marginBottom:6}}>{m.title}</div><div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:14,color:"rgba(245,240,232,0.5)",lineHeight:1.6}}>{m.desc}</div></>}</div>
            <div style={{display:"flex",justifyContent:"center"}}><div style={{width:12,height:12,borderRadius:"50%",background:BRAND.navy,border:`2px solid ${BRAND.gold}`,zIndex:2}}/></div>
            <div style={{paddingLeft:28,opacity:isL?0:1}}>{!isL&&<><div style={{fontFamily:"'Playfair Display',serif",fontSize:14,color:BRAND.gold,fontWeight:700,letterSpacing:2,marginBottom:6}}>{m.year}</div><div style={{fontFamily:"'Playfair Display',serif",fontSize:18,color:BRAND.cream,fontWeight:600,marginBottom:6}}>{m.title}</div><div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:14,color:"rgba(245,240,232,0.5)",lineHeight:1.6}}>{m.desc}</div></>}</div>
          </div></Reveal>)})}
        </div>
      </div>
    </section>
    {/* Values */}
    <section style={{background:BRAND.warmWhite,padding:"100px 0"}}><div style={{maxWidth:1400,margin:"0 auto",padding:"0 40px"}}>
      <Reveal><div style={{textAlign:"center",marginBottom:64}}><div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:12,color:BRAND.gold,letterSpacing:5,textTransform:"uppercase",marginBottom:16}}>What We Stand For</div><h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(32px,3.5vw,48px)",color:BRAND.navy,fontWeight:700,margin:0}}>Our <span style={{fontStyle:"italic",color:BRAND.gold}}>Values</span></h2></div></Reveal>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:24}}>
        {[{i:"◎",t:"Authenticity First",d:"Every watch is carefully inspected and authenticated."},{i:"◈",t:"Curated, Not Mass",d:"We pick pieces with character and history."},{i:"◉",t:"Community Driven",d:"Built around real connections with watch lovers."},{i:"◇",t:"Accessible Luxury",d:"Heritage brands at fair prices."}].map((v,i)=>(
          <Reveal key={i} delay={i*0.1}><div style={{padding:"40px 28px",textAlign:"center",border:`1px solid rgba(26,39,68,0.06)`,background:BRAND.warmWhite}}>
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:32,color:BRAND.gold,marginBottom:20}}>{v.i}</div>
            <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:18,color:BRAND.navy,fontWeight:600,marginBottom:12}}>{v.t}</h3>
            <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:15,color:BRAND.stone,lineHeight:1.7}}>{v.d}</p>
          </div></Reveal>
        ))}
      </div>
    </div></section>
    {/* CTA */}
    <section style={{background:BRAND.deepNavy,padding:"80px 0",textAlign:"center"}}><div style={{maxWidth:600,margin:"0 auto",padding:"0 40px"}}>
      <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(28px,3.5vw,44px)",color:BRAND.cream,fontWeight:700,margin:"0 0 24px"}}>Ready to Find Your <span style={{color:BRAND.gold,fontStyle:"italic"}}>Next Watch</span>?</h2>
      <div style={{display:"flex",gap:16,justifyContent:"center"}}><GoldButton onClick={()=>navigate("shop")}>Browse Collection</GoldButton><GoldButton ghost onClick={()=>navigate("contact")}>Contact Us</GoldButton></div>
    </div></section>
  </>);
}

// ═══════════════════════════════════════════
// PAGE: JOURNAL
// ═══════════════════════════════════════════

function JournalPage({navigate}) {
  const[cat,setCat]=useState("All");const[reading,setReading]=useState(null);const[hovId,setHovId]=useState(null);
  const CATS=["All","Deep Dive","Guide","Behind the Scenes","Opinion"];
  const filtered=ARTICLES.filter(a=>cat==="All"||a.category===cat);

  if(reading) return(<>
    <section style={{paddingTop:64,background:BRAND.navy}}><div style={{width:"100%",height:"45vh",minHeight:300,background:`url('${reading.img}') center/cover`,filter:"sepia(0.1)",position:"relative"}}><div style={{position:"absolute",inset:0,background:"linear-gradient(transparent 40%,rgba(15,26,48,0.7) 100%)"}}/></div></section>
    <section style={{background:BRAND.warmWhite,padding:"60px 0 100px"}}><div style={{maxWidth:720,margin:"0 auto",padding:"0 40px"}}>
      <button onClick={()=>setReading(null)} style={{fontFamily:"'Cormorant Garamond',serif",fontSize:13,color:BRAND.gold,background:"none",border:"none",cursor:"pointer",letterSpacing:2,textTransform:"uppercase",marginBottom:40,padding:0}}>← Back to Journal</button>
      <div style={{display:"flex",gap:12,marginBottom:24}}><span style={{fontFamily:"'Cormorant Garamond',serif",fontSize:11,color:BRAND.navy,letterSpacing:3,textTransform:"uppercase",background:BRAND.cream,padding:"5px 14px",border:`1px solid rgba(26,39,68,0.08)`}}>{reading.category}</span><span style={{fontFamily:"'Cormorant Garamond',serif",fontSize:13,color:BRAND.stone}}>{reading.date} · {reading.readTime}</span></div>
      <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(32px,4vw,48px)",color:BRAND.navy,fontWeight:700,lineHeight:1.15,margin:"0 0 16px"}}>{reading.title}</h1>
      <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:19,color:BRAND.stone,fontStyle:"italic",margin:"0 0 48px"}}>{reading.subtitle}</p>
      <div style={{width:60,height:2,background:BRAND.gold,marginBottom:48}}/>
      {reading.body.map((b,i)=>b.type==="heading"?<h2 key={i} style={{fontFamily:"'Playfair Display',serif",fontSize:24,color:BRAND.navy,fontWeight:600,margin:"48px 0 20px"}}>{b.content}</h2>:<p key={i} style={{fontFamily:"'Cormorant Garamond',serif",fontSize:18,color:BRAND.charcoal,lineHeight:1.9,margin:"0 0 24px"}}>{b.content}</p>)}
      <div style={{display:"flex",justifyContent:"center",gap:8,margin:"60px 0 48px"}}>{[0,1,2].map(i=><div key={i} style={{width:6,height:6,borderRadius:"50%",background:BRAND.gold,opacity:0.4+i*0.2}}/>)}</div>
      <div style={{textAlign:"center"}}><GoldButton onClick={()=>setReading(null)}>Browse More Articles</GoldButton></div>
    </div></section>
  </>);

  return(<>
    <PageHero tag="Stories & Insights" title="The " titleGold="Journal" subtitle="Deep dives, buying guides, and behind-the-scenes stories from the world of neo-vintage watches."/>
    <section style={{background:BRAND.cream,borderBottom:`1px solid rgba(26,39,68,0.06)`,position:"sticky",top:64,zIndex:50}}>
      <div style={{maxWidth:1400,margin:"0 auto",padding:"16px 40px",display:"flex",gap:8,alignItems:"center"}}>
        {CATS.map(c=><button key={c} onClick={()=>setCat(c)} style={{fontFamily:"'Cormorant Garamond',serif",fontSize:13,letterSpacing:2,textTransform:"uppercase",padding:"8px 20px",background:cat===c?BRAND.navy:"transparent",color:cat===c?BRAND.cream:BRAND.navy,border:`1px solid ${cat===c?BRAND.navy:"rgba(26,39,68,0.12)"}`,cursor:"pointer",transition:"all 0.25s"}}>{c}</button>)}
        <div style={{flex:1}}/><span style={{fontFamily:"'Cormorant Garamond',serif",fontSize:13,color:BRAND.stone}}>{filtered.length} articles</span>
      </div>
    </section>
    <section style={{padding:"60px 0 100px",background:BRAND.warmWhite}}>
      <div style={{maxWidth:1400,margin:"0 auto",padding:"0 40px"}}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:24}}>
          {filtered.map((a,i)=>(
            <Reveal key={a.id} delay={i*0.06}><div onClick={()=>{setReading(a);window.scrollTo(0,0)}} onMouseEnter={()=>setHovId(a.id)} onMouseLeave={()=>setHovId(null)} style={{cursor:"pointer",overflow:"hidden",border:`1px solid ${hovId===a.id?"rgba(201,168,76,0.4)":"rgba(26,39,68,0.06)"}`,background:BRAND.cream,transition:"all 0.5s",transform:hovId===a.id?"translateY(-5px)":"translateY(0)"}}>
              <div style={{position:"relative",overflow:"hidden"}}><div style={{width:"100%",paddingBottom:"62%",background:`url('${a.img}') center/cover`,filter:"sepia(0.08)",transition:"transform 0.8s cubic-bezier(0.22,1,0.36,1)",transform:hovId===a.id?"scale(1.05)":"scale(1)"}}/><div style={{position:"absolute",bottom:0,left:0,right:0,height:"40%",background:`linear-gradient(transparent,${BRAND.cream})`}}/><div style={{position:"absolute",top:16,left:16,background:"rgba(15,26,48,0.7)",backdropFilter:"blur(4px)",padding:"4px 12px",fontFamily:"'Cormorant Garamond',serif",fontSize:10,color:BRAND.gold,letterSpacing:3,textTransform:"uppercase"}}>{a.category}</div></div>
              <div style={{padding:"0 24px 28px",marginTop:-20,position:"relative"}}><h3 style={{fontFamily:"'Playfair Display',serif",fontSize:20,color:BRAND.navy,fontWeight:600,lineHeight:1.3,margin:"0 0 10px"}}>{a.title}</h3><div style={{display:"flex",justifyContent:"space-between"}}><span style={{fontFamily:"'Cormorant Garamond',serif",fontSize:12,color:BRAND.stone}}>{a.date} · {a.readTime}</span><span style={{fontFamily:"'Cormorant Garamond',serif",fontSize:12,color:hovId===a.id?BRAND.gold:BRAND.navy,letterSpacing:2,textTransform:"uppercase",transition:"color 0.3s"}}>Read →</span></div></div>
            </div></Reveal>
          ))}
        </div>
      </div>
    </section>
  </>);
}

// ═══════════════════════════════════════════
// PAGE: EVENTS
// ═══════════════════════════════════════════

function EventsPage({navigate}) {
  const[expIdx,setExpIdx]=useState(null);
  const upcoming=[{title:"The Retro Factory",date:"3–5 Apr 2026",time:"10AM–10PM",loc:"Katong Square",addr:"865 Mountbatten Rd, Singapore 437844",note:"Free Sake",status:"now"},{title:"Wine & Watches",date:"26 Apr 2026",time:"7PM–10PM",loc:"TBA",addr:"",note:"By Invite",status:"soon"}];
  const past=[{title:"NUS Graduation Pop-Up",date:"Jan 2026",loc:"NUS Campus",recap:"Celebrating fresh grads with curated first-watch picks."},{title:"The Retro Factory — Dec",date:"Dec 2025",loc:"Katong Square",recap:"Our biggest holiday pop-up yet. Free sake, festive vibes."},{title:"Watch Fair @ Tiong Bahru",date:"Oct 2025",loc:"Tiong Bahru Market",recap:"A sunny Saturday alongside other vintage vendors."},{title:"The Retro Factory — Debut",date:"Jul 2025",loc:"Katong Square",recap:"The one that started it all. Completely sold out by Sunday."}];

  return(<>
    <PageHero tag="Pop-Ups & Events" title="Come See the " titleGold="Watches" subtitle="We believe watches should be seen, held, and tried on."/>
    {/* Upcoming */}
    <section style={{background:BRAND.warmWhite,padding:"80px 0 100px"}}><div style={{maxWidth:1400,margin:"0 auto",padding:"0 40px"}}>
      <Reveal><div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:12,color:BRAND.gold,letterSpacing:5,textTransform:"uppercase",marginBottom:16}}>What's Next</div><h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(28px,3vw,44px)",color:BRAND.navy,fontWeight:700,margin:"0 0 48px"}}>Upcoming <span style={{fontStyle:"italic",color:BRAND.gold}}>Events</span></h2></Reveal>
      <div style={{display:"flex",flexDirection:"column",gap:24}}>
        {upcoming.map((ev,i)=>(
          <Reveal key={i} delay={i*0.1}><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",background:BRAND.cream,border:`1px solid rgba(26,39,68,0.06)`}}>
            <div style={{padding:48,display:"flex",alignItems:"center",justifyContent:"center",background:BRAND.cream,minHeight:300}}>
              <div style={{textAlign:"center"}}><div style={{fontFamily:"'Playfair Display',serif",fontSize:64,color:BRAND.gold,fontWeight:700,lineHeight:1}}>{ev.date.split(" ")[0]}</div><div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:16,color:BRAND.stone,letterSpacing:2,marginTop:8}}>{ev.date.split(" ").slice(1).join(" ")}</div>
              {ev.note&&<div style={{marginTop:20,display:"inline-block",background:BRAND.gold,padding:"8px 20px",fontFamily:"'Cormorant Garamond',serif",fontSize:12,color:BRAND.navy,letterSpacing:2,textTransform:"uppercase",fontWeight:700}}>✦ {ev.note}</div>}</div>
            </div>
            <div style={{padding:"48px 40px",display:"flex",flexDirection:"column",justifyContent:"center"}}>
              <div style={{display:"inline-flex",alignItems:"center",gap:8,background:ev.status==="now"?"#2d6a4f":BRAND.gold,padding:"6px 16px",fontFamily:"'Cormorant Garamond',serif",fontSize:11,color:ev.status==="now"?"#fff":BRAND.navy,letterSpacing:3,textTransform:"uppercase",fontWeight:600,marginBottom:20,alignSelf:"flex-start"}}>
                {ev.status==="now"&&<span style={{width:8,height:8,borderRadius:"50%",background:"#6ee7a0",animation:"pulse 1.5s ease infinite"}}/>}{ev.status==="now"?"Happening Now":"Coming Soon"}
              </div>
              <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:32,color:BRAND.navy,fontWeight:700,margin:"0 0 20px"}}>{ev.title}</h3>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"16px 32px",marginBottom:24}}>
                <div><div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:10,color:BRAND.stone,letterSpacing:3,textTransform:"uppercase",marginBottom:4}}>Time</div><div style={{fontFamily:"'Playfair Display',serif",fontSize:16,color:BRAND.navy,fontWeight:600}}>{ev.time}</div></div>
                <div><div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:10,color:BRAND.stone,letterSpacing:3,textTransform:"uppercase",marginBottom:4}}>Venue</div><div style={{fontFamily:"'Playfair Display',serif",fontSize:16,color:BRAND.navy,fontWeight:600}}>{ev.loc}</div></div>
              </div>
              {ev.addr&&<div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:14,color:BRAND.stone}}>{ev.addr}</div>}
            </div>
          </div></Reveal>
        ))}
      </div>
    </div></section>
    {/* Past */}
    <section style={{background:BRAND.navy,padding:"100px 0",position:"relative"}}><div style={{position:"absolute",inset:0,opacity:0.03,backgroundImage:`radial-gradient(circle at 1.5px 1.5px,${BRAND.gold} 1px,transparent 0)`,backgroundSize:"32px 32px"}}/>
      <div style={{maxWidth:1400,margin:"0 auto",padding:"0 40px",position:"relative"}}>
        <Reveal><div style={{marginBottom:60}}><div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:12,color:BRAND.gold,letterSpacing:5,textTransform:"uppercase",marginBottom:16}}>Looking Back</div><h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(28px,3vw,44px)",color:BRAND.cream,fontWeight:700,margin:0}}>Past <span style={{fontStyle:"italic",color:BRAND.gold}}>Pop-Ups</span></h2></div></Reveal>
        <div style={{display:"flex",flexDirection:"column",gap:12}}>
          {past.map((ev,i)=>(
            <Reveal key={i} delay={i*0.06}><div onClick={()=>setExpIdx(expIdx===i?null:i)} style={{background:"rgba(245,240,232,0.04)",border:`1px solid rgba(201,168,76,${expIdx===i?"0.3":"0.08"})`,cursor:"pointer",transition:"all 0.4s",overflow:"hidden"}}>
              <div style={{display:"grid",gridTemplateColumns:"1fr 140px 160px 40px",alignItems:"center",padding:"22px 28px",gap:20}}>
                <h3 style={{fontFamily:"'Playfair Display',serif",fontSize:18,color:BRAND.cream,fontWeight:600,margin:0}}>{ev.title}</h3>
                <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:13,color:BRAND.gold,letterSpacing:2}}>{ev.date}</div>
                <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:13,color:"rgba(245,240,232,0.45)"}}>{ev.loc}</div>
                <div style={{fontFamily:"'Playfair Display',serif",fontSize:20,color:BRAND.gold,textAlign:"center",transform:expIdx===i?"rotate(45deg)":"rotate(0deg)",transition:"transform 0.3s"}}>+</div>
              </div>
              <div style={{maxHeight:expIdx===i?120:0,opacity:expIdx===i?1:0,transition:"all 0.5s cubic-bezier(0.22,1,0.36,1)",overflow:"hidden"}}>
                <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:15,color:"rgba(245,240,232,0.55)",lineHeight:1.7,padding:"0 28px 24px",margin:0,borderTop:`1px solid rgba(201,168,76,0.1)`,paddingTop:20}}>{ev.recap}</p>
              </div>
            </div></Reveal>
          ))}
        </div>
      </div>
    </section>
    {/* Event CTA */}
    <section style={{background:BRAND.deepNavy,padding:"80px 0",textAlign:"center",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",inset:0,opacity:0.04,backgroundImage:`radial-gradient(circle at 2px 2px,${BRAND.gold} 1px,transparent 0)`,backgroundSize:"40px 40px"}}/>
      <div style={{maxWidth:560,margin:"0 auto",padding:"0 40px",position:"relative"}}>
        <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(26px,3vw,40px)",color:BRAND.cream,fontWeight:700,lineHeight:1.2,margin:"0 0 20px"}}>Want Us at <span style={{color:BRAND.gold,fontStyle:"italic"}}>Your Event</span>?</h2>
        <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:17,color:"rgba(245,240,232,0.5)",marginBottom:36,lineHeight:1.7}}>We're open to collaborations — markets, corporate events, private viewings. Drop us a message.</p>
        <div style={{display:"flex",gap:16,justifyContent:"center"}}>
          {["Instagram","Telegram","WhatsApp"].map(p=>(
            <button key={p} style={{fontFamily:"'Cormorant Garamond',serif",fontSize:13,letterSpacing:2,textTransform:"uppercase",background:"transparent",color:BRAND.cream,border:`1px solid rgba(201,168,76,0.4)`,padding:"14px 28px",cursor:"pointer",fontWeight:600,transition:"all 0.3s"}}
            onMouseEnter={e=>{e.target.style.background=BRAND.gold;e.target.style.color=BRAND.navy;e.target.style.borderColor=BRAND.gold}}
            onMouseLeave={e=>{e.target.style.background="transparent";e.target.style.color=BRAND.cream;e.target.style.borderColor="rgba(201,168,76,0.4)"}}>{p}</button>
          ))}
        </div>
      </div>
    </section>
  </>);
}

// ═══════════════════════════════════════════
// PAGE: CONTACT
// ═══════════════════════════════════════════

function ContactPage({navigate}) {
  const[form,setForm]=useState({name:"",email:"",type:"",message:""});const[sent,setSent]=useState(false);const[hovCh,setHovCh]=useState(null);const[openFaq,setOpenFaq]=useState(null);
  const channels=[{name:"Instagram",handle:"@naxotimepieces",icon:"📷"},{name:"Telegram",handle:"@naxotimepieces",icon:"✈️"},{name:"WhatsApp",handle:"Chat with us",icon:"💬"},{name:"Email",handle:"hello@naxotimepieces.com",icon:"✉️"},{name:"Carousell",handle:"@naxotimepieces",icon:"🛒"}];
  const faqs=[{q:"Are your watches authentic?",a:"Yes — every watch is carefully inspected and authenticated. We stand behind everything we sell."},{q:"Do you ship internationally?",a:"On a case-by-case basis. Drop us a message with your location."},{q:"How does consignment work?",a:"Send us photos. We'll value, photograph, list, and sell. Competitive commission."},{q:"Do you do repairs?",a:"We work with trusted watchmakers for servicing, crystals, and straps."}];
  const inpStyle={width:"100%",padding:"14px 18px",fontFamily:"'Cormorant Garamond',serif",fontSize:15,color:BRAND.navy,background:BRAND.warmWhite,border:`1px solid rgba(26,39,68,0.12)`,outline:"none",letterSpacing:0.5};

  return(<>
    <PageHero tag="Get In Touch" title="Let's " titleGold="Talk Watches" subtitle="Whether you're looking for a specific piece, want to consign, or just want to geek out — we'd love to hear from you."/>
    {/* Channels */}
    <section style={{background:BRAND.warmWhite,padding:"80px 0"}}><div style={{maxWidth:900,margin:"0 auto",padding:"0 40px"}}>
      <Reveal><div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:12,color:BRAND.gold,letterSpacing:5,textTransform:"uppercase",marginBottom:16}}>Reach Us On</div><h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(28px,3vw,40px)",color:BRAND.navy,fontWeight:700,margin:"0 0 40px"}}>Our <span style={{fontStyle:"italic",color:BRAND.gold}}>Channels</span></h2></Reveal>
      <div style={{display:"flex",flexDirection:"column",gap:1,background:"rgba(26,39,68,0.06)"}}>
        {channels.map((ch,i)=>(
          <Reveal key={ch.name} delay={i*0.05}><div onMouseEnter={()=>setHovCh(i)} onMouseLeave={()=>setHovCh(null)} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"22px 32px",background:hovCh===i?BRAND.cream:BRAND.warmWhite,transition:"all 0.3s",cursor:"pointer"}}>
            <div style={{display:"flex",alignItems:"center",gap:20}}><span style={{fontSize:22,width:32,textAlign:"center"}}>{ch.icon}</span><span style={{fontFamily:"'Playfair Display',serif",fontSize:18,color:BRAND.navy,fontWeight:600}}>{ch.name}</span></div>
            <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:15,color:hovCh===i?BRAND.gold:BRAND.stone,transition:"color 0.3s"}}>{ch.handle} →</div>
          </div></Reveal>
        ))}
      </div>
    </div></section>
    {/* Form */}
    <section style={{background:BRAND.cream,padding:"100px 0"}}><div style={{maxWidth:1400,margin:"0 auto",padding:"0 40px",display:"grid",gridTemplateColumns:"1fr 1.2fr",gap:80,alignItems:"start"}}>
      <Reveal><div>
        <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:12,color:BRAND.gold,letterSpacing:5,textTransform:"uppercase",marginBottom:16}}>Send Us a Message</div>
        <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(28px,3vw,40px)",color:BRAND.navy,fontWeight:700,margin:"0 0 24px"}}>Enquiry <span style={{fontStyle:"italic",color:BRAND.gold}}>Form</span></h2>
        <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:17,color:BRAND.charcoal,lineHeight:1.8,marginBottom:40}}>Drop us a message and we'll get back to you within 24 hours.</p>
        <div style={{padding:"28px 32px",background:BRAND.warmWhite,border:`1px solid rgba(26,39,68,0.06)`}}>
          <div style={{fontFamily:"'Playfair Display',serif",fontSize:16,color:BRAND.navy,fontWeight:600,marginBottom:8}}>Visit Us — By Appointment</div>
          <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:15,color:BRAND.stone,lineHeight:1.7}}>Mu Templar Service Centre<br/>Far East Plaza, #02-20A<br/>14 Scotts Road, Singapore 228213</div>
        </div>
      </div></Reveal>
      <Reveal delay={0.15}><div style={{padding:"48px 44px",background:BRAND.warmWhite,border:`1px solid rgba(26,39,68,0.06)`}}>
        {sent?<div style={{textAlign:"center",padding:"40px 0"}}><div style={{fontSize:48,marginBottom:24}}>✦</div><h3 style={{fontFamily:"'Playfair Display',serif",fontSize:28,color:BRAND.navy,fontWeight:700,margin:"0 0 12px"}}>Message Sent</h3><p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:16,color:BRAND.stone}}>We'll get back to you within 24 hours.</p></div>:
        <><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:24,marginBottom:24}}>
          <div><label style={{fontFamily:"'Cormorant Garamond',serif",fontSize:11,color:BRAND.stone,letterSpacing:3,textTransform:"uppercase",marginBottom:8,display:"block"}}>Your Name</label><input type="text" placeholder="e.g. John" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} style={inpStyle}/></div>
          <div><label style={{fontFamily:"'Cormorant Garamond',serif",fontSize:11,color:BRAND.stone,letterSpacing:3,textTransform:"uppercase",marginBottom:8,display:"block"}}>Email</label><input type="email" placeholder="john@email.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} style={inpStyle}/></div>
        </div>
        <div style={{marginBottom:24}}><label style={{fontFamily:"'Cormorant Garamond',serif",fontSize:11,color:BRAND.stone,letterSpacing:3,textTransform:"uppercase",marginBottom:8,display:"block"}}>What's This About?</label><select value={form.type} onChange={e=>setForm({...form,type:e.target.value})} style={{...inpStyle,cursor:"pointer"}}><option value="">Select...</option>{["Interested in a watch","Looking to sell/consign","Sourcing request","Repair/servicing","Collaboration","General question"].map(t=><option key={t}>{t}</option>)}</select></div>
        <div style={{marginBottom:32}}><label style={{fontFamily:"'Cormorant Garamond',serif",fontSize:11,color:BRAND.stone,letterSpacing:3,textTransform:"uppercase",marginBottom:8,display:"block"}}>Message</label><textarea placeholder="Tell us what you're looking for..." rows={5} value={form.message} onChange={e=>setForm({...form,message:e.target.value})} style={{...inpStyle,resize:"vertical",minHeight:120}}/></div>
        <button onClick={()=>setSent(true)} style={{width:"100%",fontFamily:"'Cormorant Garamond',serif",fontSize:15,letterSpacing:3,textTransform:"uppercase",background:BRAND.gold,color:BRAND.navy,border:"none",padding:"18px 40px",cursor:"pointer",fontWeight:600,transition:"all 0.3s"}} onMouseEnter={e=>e.target.style.background="#d4b45e"} onMouseLeave={e=>e.target.style.background=BRAND.gold}>Send Enquiry</button></>}
      </div></Reveal>
    </div></section>
    {/* Location */}
    <section style={{background:BRAND.navy,padding:"100px 0",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",inset:0,opacity:0.03,backgroundImage:`radial-gradient(circle at 1.5px 1.5px,${BRAND.gold} 1px,transparent 0)`,backgroundSize:"32px 32px"}}/>
      <div style={{maxWidth:1400,margin:"0 auto",padding:"0 40px",position:"relative",display:"grid",gridTemplateColumns:"1fr 1fr",gap:60,alignItems:"center"}}>
        <Reveal><div>
          <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:12,color:BRAND.gold,letterSpacing:5,textTransform:"uppercase",marginBottom:16}}>Visit Us</div>
          <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(28px,3vw,44px)",color:BRAND.cream,fontWeight:700,margin:"0 0 32px",lineHeight:1.15}}>Our <span style={{fontStyle:"italic",color:BRAND.gold}}>Location</span></h2>
          <div style={{display:"inline-flex",alignItems:"center",gap:10,background:"rgba(201,168,76,0.12)",border:`1px solid rgba(201,168,76,0.25)`,padding:"10px 20px",marginBottom:32}}>
            <span style={{width:8,height:8,borderRadius:"50%",background:BRAND.gold}}/>
            <span style={{fontFamily:"'Cormorant Garamond',serif",fontSize:12,color:BRAND.gold,letterSpacing:3,textTransform:"uppercase",fontWeight:600}}>By Appointment Only</span>
          </div>
          <div style={{marginBottom:40}}>
            <div style={{fontFamily:"'Playfair Display',serif",fontSize:22,color:BRAND.cream,fontWeight:600,marginBottom:8}}>Mu Templar Service Centre</div>
            <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:16,color:"rgba(245,240,232,0.6)",lineHeight:1.8}}>Far East Plaza<br/>14 Scotts Road, #02-20A<br/>Singapore 228213</div>
          </div>
          <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:16,color:"rgba(245,240,232,0.45)",lineHeight:1.8,marginBottom:32,borderLeft:`2px solid rgba(201,168,76,0.3)`,paddingLeft:20}}>We operate out of Mu Templar Service Centre at Far East Plaza. Visits are by appointment only — drop us a DM on Instagram or Telegram to schedule a viewing.</p>
          <div style={{display:"flex",gap:12}}>
            <GoldButton onClick={()=>{}}>Book an Appointment</GoldButton>
            <GoldButton ghost onClick={()=>{}}>Get Directions</GoldButton>
          </div>
        </div></Reveal>
        <Reveal delay={0.15}><div style={{position:"relative",overflow:"hidden",border:`1px solid rgba(201,168,76,0.15)`}}>
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.7889!2d103.8313!3d1.3066!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da19a7d0e1e937%3A0x8c3b3e5c2d3a1b0c!2sFar%20East%20Plaza!5e0!3m2!1sen!2ssg!4v1700000000000!5m2!1sen!2ssg" width="100%" height="460" style={{border:0,display:"block",filter:"grayscale(0.6) contrast(1.1)"}} allowFullScreen="" loading="lazy" title="Location"/>
          <div style={{position:"absolute",bottom:20,left:20,right:20,background:"rgba(15,26,48,0.9)",backdropFilter:"blur(8px)",padding:"16px 24px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <div><div style={{fontFamily:"'Playfair Display',serif",fontSize:15,color:BRAND.cream,fontWeight:600}}>Mu Templar Service Centre</div><div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:12,color:"rgba(245,240,232,0.5)"}}>Far East Plaza #02-20A</div></div>
            <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:10,color:BRAND.gold,letterSpacing:3,textTransform:"uppercase",border:`1px solid rgba(201,168,76,0.3)`,padding:"6px 14px"}}>Appointment Only</div>
          </div>
        </div></Reveal>
      </div>
    </section>
    {/* FAQ */}
    <section style={{background:BRAND.warmWhite,padding:"100px 0"}}><div style={{maxWidth:800,margin:"0 auto",padding:"0 40px"}}>
      <Reveal><div style={{textAlign:"center",marginBottom:56}}><div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:12,color:BRAND.gold,letterSpacing:5,textTransform:"uppercase",marginBottom:16}}>Common Questions</div><h2 style={{fontFamily:"'Playfair Display',serif",fontSize:"clamp(28px,3vw,40px)",color:BRAND.navy,fontWeight:700,margin:0}}>Frequently <span style={{fontStyle:"italic",color:BRAND.gold}}>Asked</span></h2></div></Reveal>
      <div style={{display:"flex",flexDirection:"column",gap:8}}>
        {faqs.map((faq,i)=>(
          <Reveal key={i} delay={i*0.05}><div onClick={()=>setOpenFaq(openFaq===i?null:i)} style={{background:BRAND.cream,border:`1px solid ${openFaq===i?"rgba(201,168,76,0.3)":"rgba(26,39,68,0.06)"}`,cursor:"pointer",overflow:"hidden"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"20px 28px"}}><h3 style={{fontFamily:"'Playfair Display',serif",fontSize:17,color:BRAND.navy,fontWeight:600,margin:0}}>{faq.q}</h3><span style={{fontFamily:"'Playfair Display',serif",fontSize:20,color:BRAND.gold,transform:openFaq===i?"rotate(45deg)":"rotate(0)",transition:"transform 0.3s",flexShrink:0,marginLeft:16}}>+</span></div>
            <div style={{maxHeight:openFaq===i?200:0,opacity:openFaq===i?1:0,transition:"all 0.4s cubic-bezier(0.22,1,0.36,1)",overflow:"hidden"}}><p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:15,color:BRAND.stone,lineHeight:1.8,padding:"0 28px 24px",margin:0,borderTop:`1px solid rgba(26,39,68,0.06)`,paddingTop:20}}>{faq.a}</p></div>
          </div></Reveal>
        ))}
      </div>
    </div></section>
  </>);
}

// ═══════════════════════════════════════════
// MAIN APP — Router
// ═══════════════════════════════════════════

export default function NaxoApp() {
  const[page,setPage]=useState("home");const[scrolled,setScrolled]=useState(false);
  useEffect(()=>{const h=()=>setScrolled(window.scrollY>60);window.addEventListener("scroll",h);return()=>window.removeEventListener("scroll",h)},[]);
  const navigate=(p)=>{setPage(p);window.scrollTo(0,0)};
  const pages={home:HomePage,shop:ShopPage,about:AboutPage,journal:JournalPage,events:EventsPage,contact:ContactPage};
  const Page=pages[page]||HomePage;

  return(
    <div style={{background:BRAND.warmWhite,minHeight:"100vh"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600;1,700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&display=swap');
        *{margin:0;padding:0;box-sizing:border-box}
        html{scroll-behavior:smooth}
        ::selection{background:rgba(201,168,76,0.3);color:#1a2744}
        input::placeholder,textarea::placeholder{color:rgba(138,129,114,0.5)}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes slideIn{from{transform:translateX(100%)}to{transform:translateX(0)}}
        @keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.5;transform:scale(1.3)}}
      `}</style>
      <Nav scrolled={scrolled} currentPage={page} navigate={navigate}/>
      <Page navigate={navigate}/>
      <Footer navigate={navigate}/>
    </div>
  );
}
