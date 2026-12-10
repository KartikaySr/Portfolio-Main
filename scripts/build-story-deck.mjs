import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const sourcePath = path.join(rootDir, 'The Last Boring Slide (Copy).html');
const outputPath = path.join(rootDir, 'public', 'the-last-boring-portfolio.html');

let html = fs.readFileSync(sourcePath, 'utf8');

function replaceExact(target, replacement, label) {
  const parts = html.split(target);
  if (parts.length !== 2) {
    throw new Error(`[build-story-deck] Expected exactly 1 match for "${label}", found ${parts.length - 1}`);
  }
  html = parts[0] + replacement + parts[1];
}

// 1. Document title & subtle postMessage bridge styles
replaceExact(
  '<title>The Last Boring Slide (Copy)</title>',
  '<title>Kartikay Srivastava — River View · 3D Interactive Portfolio</title><link rel="icon" type="image/svg+xml" href="/favicon.svg">',
  'document title'
);

// 2. Scene 1 (office): Breaking out of the flat resume / boring slide
replaceExact(
  't.fillText("AI Progress (Projected)",385,128)',
  't.fillText("Engineering Output (Shipped)",385,128)',
  'office mini-chart title'
);
replaceExact(
  't.fillText(String(2020+h*10),80+h*124,528)',
  't.fillText(String(2022+h),80+h*124,528)',
  'office mini-chart years'
);
replaceExact(
  't.fillText("Series 1",370,564)',
  't.fillText("Systems",370,564)',
  'office mini-chart legend'
);
replaceExact(
  'W3("Better.",u=>Ln("displayBold",u))',
  'W3("Build.",u=>Ln("displayBold",u))',
  'office 3D word SDF'
);
replaceExact(
  'let f=i.text("I can fix it.",{x:160,y:540,size:170,font:"textBold",color:"#101216",tracking:-.035,valign:"middle"})',
  'let f=i.text("Watch the build.",{x:160,y:540,size:152,font:"textBold",color:"#101216",tracking:-.035,valign:"middle"})',
  'office world 0 text'
);
replaceExact(
  'return d.rect=()=>[136,436,830,206],d',
  'return d.rect=()=>[136,436,1220,206],d',
  'office world 0 rect'
);
replaceExact(
  'function Y3(i){let{gfx:t,view:e}=i,n={word:W3("Build.",u=>Ln("displayBold",u))}',
  'function Y3(i){let{gfx:t,view:e}=i,_mkCard=(src,tag,accent,x,y,w,h)=>{let q=q3(640,400);q.g.fillStyle="#0b0e16";q.g.fillRect(0,0,640,400);q.g.strokeStyle=accent;q.g.lineWidth=6;q.g.strokeRect(3,3,634,394);q.t.needsUpdate=!0;let m=new Qn({x,y,w,h,tex:q.t,order:2}),im=new Image();im.crossOrigin="anonymous";im.onload=()=>{let g=q.g;g.fillStyle="#0b0e16";g.fillRect(0,0,640,400);let sc=Math.max(628/im.width,388/im.height),dw=im.width*sc,dh=im.height*sc;g.save();g.beginPath();g.rect(6,6,628,388);g.clip();g.drawImage(im,(640-dw)*.5,(400-dh)*.3,dw,dh);let gr=g.createLinearGradient(0,250,0,394);gr.addColorStop(0,"rgba(8,10,16,0)");gr.addColorStop(1,"rgba(8,10,16,0.92)");g.fillStyle=gr;g.fillRect(6,250,628,144);g.fillStyle=accent;g.font="bold 21px Arial, sans-serif";g.fillText(tag,24,368);g.restore();g.strokeStyle=accent;g.lineWidth=6;g.strokeRect(3,3,634,394);q.t.needsUpdate=!0};im.src=src;return m},n={word:W3("Build.",u=>Ln("displayBold",u))}',
  'office Marvel rapid-flip photo helper'
);
replaceExact(
  'let h=i.text("Better.",{x:150,y:800,size:400,font:"textBold",color:"#0c0d0f",tracking:-.055,valign:"base"});u.add(h);',
  'let h=i.text("Ship.",{x:150,y:800,size:390,font:"textBold",color:"#0c0d0f",tracking:-.055,valign:"base"}),_c1=_mkCard("/assets/story/rising-rajasthan.webp","JAIPUR \\u201924 \\u00B7 RISING RAJASTHAN PODIUM","#b9ff4a",1160,130,610,380);u.add(_c1,h);',
  'office world 1 Marvel frame'
);
replaceExact(
  'let f=i.text("Better.",{x:960,y:560,size:560,font:"serifIt",color:"#0b2346",align:"center",valign:"middle",tracking:-.03})',
  'let _c2a=_mkCard("/assets/story/fracht-nairobi.webp","NAIROBI \\u201925 \\u00B7 FRACHT FIELD OPS","#38bdf8",120,165,450,280),_c2b=_mkCard("/assets/story/iit-roorkee.webp","IIT ROORKEE \\u201925 \\u00B7 BITBYBIT TOP 4","#b9ff4a",1350,635,450,280);u.add(_c2a,_c2b);let f=i.text("Systems.",{x:960,y:560,size:430,font:"serifIt",color:"#0b2346",align:"center",valign:"middle",tracking:-.03})',
  'office world 2 Marvel frames'
);
replaceExact(
  'let f=i.text("better.",{x:960,y:540,size:210,font:"pixel",color:"#0d3b2a",align:"center",valign:"middle"})',
  'let _c4a=_mkCard("/assets/story/tata-tribute.webp","CLEAN ENERGY EXPO \\u00B7 TATA POWER","#f5bd45",140,86,470,295),_c4b=_mkCard("/assets/story/amit-jain.webp","ET SUMMIT \\u00B7 WITH AMIT JAIN","#ffd60a",1310,86,470,295);u.add(_c4a,_c4b);let f=i.text("tested.",{x:960,y:600,size:200,font:"pixel",color:"#0d3b2a",align:"center",valign:"middle"})',
  'office world 4 Marvel frame'
);
replaceExact(
  'let d=i.text("better",{x:960,y:540,size:330,font:"jb",color:"#ffffff",align:"center",valign:"middle",tracking:-.04});u.add(d);',
  'let _c5a=_mkCard("/assets/story/shantanu-naidu.webp","JAIPUR \\u00B7 WITH SHANTANU NAIDU","#c49cff",110,96,440,275),_c5b=_mkCard("/assets/story/sanjeev-kapoor.webp","ET SUMMIT \\u00B7 WITH SANJEEV KAPOOR","#ffc45d",1370,695,440,275),_c5c=_mkCard("/assets/story/jecrc-incubation.webp","JECRC INCUBATION \\u00B7 1,500+ STUDENTS","#38bdf8",1370,96,440,275);u.add(_c5a,_c5b,_c5c);let d=i.text("shipped",{x:960,y:540,size:276,font:"jb",color:"#ffffff",align:"center",valign:"middle",tracking:-.04});u.add(d);',
  'office world 5 Marvel frames'
);
replaceExact(
  'let f=i.text("BETTER",{x:960,y:560,size:980,font:"anton",color:"#15110a",align:"center",valign:"middle",tracking:0})',
  'let f=i.text("BUILD",{x:960,y:560,size:980,font:"anton",color:"#15110a",align:"center",valign:"middle",tracking:0})',
  'office world 3 text'
);
replaceExact(
  '"better than better than better than better than better"',
  '"evidence over hype · bounded AI · full-stack systems"',
  'office world 5 background code'
);
replaceExact(
  'let f="better ".repeat(80)',
  'let f="build. ".repeat(80)',
  'office world 6 ring word'
);
replaceExact(
  'wA=["Introduction","Benefits and challenges","Best practices","Next steps","Questions"]',
  'wA=["CS & Systems Foundations","3 Cross-Border Roles","6 Verifiable Case Studies","33 Evidenced Skills","Curriculum Vitae & Contact"]',
  'office bullets'
);
replaceExact(
  'id:"office",title:"The Future of AI"',
  'id:"office",title:"01 · River View — Kartikay Srivastava"',
  'office scene title'
);
replaceExact(
  `notes:[\`Hello. This is a talk about the future of AI.\n(Say it flatly. Let the slide be boring. Wait.)\`,\`Here is the agenda. We will start with an introduction, then look at benefits and challenges...\n(Read the bullets out loud, slowly. Then press next and stop talking.)\`,"Do not touch anything. Let the deck work. Pick up again when the chart is on screen."]`,
  `notes:["I am Kartikay Srivastava — a Software Engineer specializing in full-stack systems, backend architecture, and bounded applied AI. Most portfolios hand you a static list of bullets.","Systems foundations, three cross-border engineering and operations roles, six verifiable architectures, thirty-three technical skills, sixteen credentials. Clear on paper — flat on a slide.","Press next and let the slide open into the live engineering work."]`,
  'office speaker notes'
);
replaceExact(
  'c=i.text("The Future of AI",{x:960,y:450,size:96,font:"arial",color:"#000000",align:"center",valign:"middle"}),u=i.text("An Overview",{x:960,y:590,size:44,font:"arial",color:"#7f7f7f",align:"center",valign:"middle"});a.add(c,u);',
  'c=i.text("Kartikay Srivastava",{x:960,y:532,size:90,font:"arial",color:"#000000",align:"center",valign:"middle"}),u=i.text("Software Engineer  ·  Full-Stack Systems & Applied AI",{x:960,y:636,size:40,font:"arial",color:"#68707d",align:"center",valign:"middle"});let _pr=q3(440,440);_pr.g.fillStyle="#ffffff";_pr.g.fillRect(0,0,440,440);_pr.g.beginPath();_pr.g.arc(220,220,196,0,Math.PI*2);_pr.g.fillStyle="#0d2233";_pr.g.fill();_pr.t.needsUpdate=!0;let _pMesh=new Qn({x:842,y:208,w:236,h:236,tex:_pr.t,order:2});{let _im=new Image();_im.crossOrigin="anonymous";_im.onload=()=>{let g2=_pr.g;g2.fillStyle="#ffffff";g2.fillRect(0,0,440,440);g2.save();g2.beginPath();g2.arc(220,220,196,0,Math.PI*2);g2.clip();let grd=g2.createRadialGradient(220,145,24,220,220,204);grd.addColorStop(0,"#1c5678");grd.addColorStop(1,"#081521");g2.fillStyle=grd;g2.fillRect(0,0,440,440);let sw=Math.min(_im.width,_im.height),sx=(_im.width-sw)*.5,sy=Math.max(0,_im.height*.02);g2.drawImage(_im,sx,sy,sw,sw,24,24,392,392);g2.restore();g2.beginPath();g2.arc(220,220,196,0,Math.PI*2);g2.strokeStyle="#3f6fb5";g2.lineWidth=5;g2.stroke();g2.beginPath();g2.arc(220,220,207,0,Math.PI*2);g2.strokeStyle="rgba(56,189,248,0.45)";g2.lineWidth=2.5;g2.stroke();_pr.t.needsUpdate=!0};_im.src="/assets/portrait-420.webp"}a.add(_pMesh,c,u);',
  'office cover slide portrait and text'
);
replaceExact(
  'function lt(Z){return Z<1.9?"Agenda":Z<2.5?"Agenda".slice(0,Math.max(0,6-Math.floor((Z-1.9)*12))):Z<4.6?L("This slide is bad.",2.5,Z)||" ":Z<7.4?"This slide is bad.":Z<8?"This slide is bad.".slice(0,Math.max(0,18-Math.floor((Z-7.4)*34)))||" ":L("I can fix it.",8,Z,20)||" "}',
  'function lt(Z){return Z<1.9?"Agenda":Z<2.5?"Agenda".slice(0,Math.max(0,6-Math.floor((Z-1.9)*12))):Z<4.6?L("Static slides lie.",2.5,Z)||" ":Z<7.4?"Static slides lie.":Z<8?"Static slides lie.".slice(0,Math.max(0,18-Math.floor((Z-7.4)*34)))||" ":L("Watch the build.",8,Z,20)||" "}',
  'office live typing sequence'
);

// 3. Shared Chart & Scene 2 (tower): Engineering Trajectory 2019 -> 2027
replaceExact(
  'label:"GPT-4, 4 minutes"',
  'label:"JECRC · B.Tech AI & ML"',
  'tower milestone 1'
);
replaceExact(
  'label:"o3, 2 hours"',
  'label:"Samatrix · 10K+ rows"',
  'tower milestone 2'
);
replaceExact(
  'label:"Opus 4.5, 4.9 hours"',
  'label:"Fracht Kenya · Ops"',
  'tower milestone 3'
);
replaceExact(
  'label:"Opus 4.6, 12 hours"',
  'label:"Nexus ML · 0.88 F1"',
  'tower milestone 4'
);
replaceExact(
  'label:"Mythos Preview, 17 hours"',
  'label:"AetherQ & CodeAmbers"',
  'tower milestone 5'
);
replaceExact(
  'label:"GPT-6 Astra, 40 hours"',
  'label:"Grids Apps · GridForge"',
  'tower milestone 6'
);
replaceExact(
  'i.fillText(f===1?"1 hour":f+" hours",110,u(f)-13)',
  'i.fillText(f===1?"1 layer":f+" layers",110,u(f)-13)',
  'chart base y-axis labels'
);
replaceExact(
  'i.fillText("How long a task AI can finish on its own",107,116)',
  'i.fillText("Scope of systems designed, tested, and shipped",107,116)',
  'chart main heading'
);
replaceExact(
  'i.fillText("METR, 50% success, linear scale",110,178)',
  'i.fillText("Kartikay Srivastava · 2019 foundations to 2027 engineering trajectory",110,178)',
  'chart subheading'
);
replaceExact(
  'id:"tower",title:"The real chart"',
  'id:"tower",title:"02 · Engineering Trajectory"',
  'tower scene title'
);
replaceExact(
  'beats:[{dur:4,hold:4,delay:1.8,page:"21"},{dur:5,hold:4,page:"34"},{dur:7,hold:4,page:"55"},{dur:9,hold:6,page:"89"}]',
  'beats:[{dur:4,hold:4,delay:1.8,page:"CS CORE"},{dur:5,hold:4,page:"10K+"},{dur:7,hold:4,page:"236"},{dur:9,hold:6,page:"2027"}]',
  'tower HUD beats'
);
replaceExact(
  'notes:["METR measures how long a task AI can finish on its own, half the time. GPT-4 could manage about four minutes of work. This is a linear scale, so nearly everything is on the floor.","In April 2025, o3 reached two hours. In November 2025, Opus 4.5 reached 4.9 hours and the line left the slide. Source: METR time horizons, 50 percent success.","February 2026, Opus 4.6, twelve hours. April, Mythos Preview, seventeen. METR reported GPT-6 Astra at about forty hours in November 2026, and puts the recent doubling time at 3.6 months. Be honest about the error bars: for forty hours the range is 13 to 2,645, because the test is running out of long tasks.","The dashed part is only the trend continued, not a measurement: 200 hours in July 2027. Look down. Everything before 2025 is at the very bottom."]',
  'notes:["Every reliable system rests on fundamentals: algorithms, object-oriented architecture, databases, operating systems, and computer networks across B.Tech CSE (AI & ML) at JECRC University.","In summer 2025 the work moved into live operations: Python & Pandas validation pipelines over 10,000+ operational records at Samatrix Consulting, followed by international logistics workflow analysis on-site at Fracht Kenya in Nairobi.","Across 2025–2026 came distributed full-stack engineering and REST APIs at Grids Apps LLC, alongside six systems: Nexus Fraud Intelligence, AetherQ, CodeAmbers, Finandrome AI, GridForge-AI, and MindineersOS.","Graduating in 2027 — open to European and global engineering roles where architectural rigor and execution matter."]',
  'tower speaker notes'
);
replaceExact(
  'Rt!==40&&Dt(Rt+" hours",62,"text"',
  'Rt!==40&&Dt(Rt+" modules",62,"text"',
  'tower 3D altitude tick labels'
);
replaceExact(
  `V=i.text(\`It left\nthe slide in\nNovember 2025.\`,{x:110,y:400,size:80,font:"display",color:"#ffffff",leading:1.16,tracking:-.02,valign:"middle"}),ft=i.text(\`Doubling every\n3.6 months.\`,{x:110,y:250,size:100,font:"display",color:"#ffffff",leading:1.14,tracking:-.02,valign:"middle"}),nt=i.text("METR, November 2026",{x:114,y:412,size:28,font:"text",color:"#ffffff",valign:"middle"}),Mt=i.text(\`200 hours.\nJuly 2027, if the\ntrend just holds.\`,{x:110,y:590,size:80,font:"display",color:"#ffffff",leading:1.18,tracking:-.02,valign:"middle"}),Et=i.text("Everything before 2025 is at the very bottom.",{x:114,y:784,size:34,font:"text",color:"#ffffff",valign:"middle"})`,
  `V=i.text(\`From coursework\nto live operations\nin 2025.\`,{x:110,y:400,size:78,font:"display",color:"#ffffff",leading:1.16,tracking:-.02,valign:"middle"}),ft=i.text(\`Six systems.\nThree roles.\`,{x:110,y:250,size:96,font:"display",color:"#ffffff",leading:1.14,tracking:-.02,valign:"middle"}),nt=i.text("Grids Apps LLC · Fracht Kenya · Samatrix Consulting",{x:114,y:412,size:28,font:"text",color:"#ffffff",valign:"middle"}),Mt=i.text(\`Class of 2027.\nFull-stack, backend,\nand bounded AI.\`,{x:110,y:590,size:76,font:"display",color:"#ffffff",leading:1.18,tracking:-.02,valign:"middle"}),Et=i.text("Every CS fundamental sits at the base of this climb.",{x:114,y:784,size:34,font:"text",color:"#ffffff",valign:"middle"})`,
  'tower kinetic overlays'
);

// 4. Scene 3 (boat): Data in Practice — Samatrix & Fracht Kenya (Cutting loose from toy assumptions)
replaceExact(
  'id:"boat",title:"Anchor"',
  'id:"boat",title:"03 · Real-World Data"',
  'boat scene title'
);
replaceExact(
  'beats:[{dur:4,delay:2.2,hold:2.5,page:"233"},{dur:6,hold:3.5,page:"610"},{dur:6,hold:5,page:"1,597"}]',
  'beats:[{dur:4,delay:2.2,hold:2.5,page:"S01"},{dur:6,hold:3.5,page:"10,000+"},{dur:6,hold:5,page:"S02"}]',
  'boat HUD beats'
);
replaceExact(
  'notes:["This is how most of us forecast. We look at today, and we assume tomorrow will be about the same. Calm sea, small boat.","Psychologists call it anchoring. The sea is AI progress, and it keeps rising. The chain is exactly as long as it was when we first made up our minds, so it pulls us under.","You cannot make the chain longer fast enough. You can only let go of it."]',
  'notes:["Notebook demos assume calm water: clean CSVs, predictable schemas, and zero operational drift.","At Samatrix Consulting (cleaning & validating 10,000+ operational records in Python & Pandas) and Fracht Kenya in Nairobi (auditing international logistics data capture), real workflows proved messy. Fragile assumptions pull software under.","Cut loose from happy-path demos. Build validation gates, explicit states, and resilient pipelines."]',
  'boat speaker notes'
);
replaceExact(
  `ft=V(\`Your gut expects tomorrow\nto look like today.\`,{x:120,y:208,size:80,leading:1.2}),nt=V("That is an anchor.",{x:120,y:640,size:82}),Mt=V("Let go.",{x:120,y:244,size:164,valign:"middle"})`,
  `ft=V(\`Toy demos assume\nclean data forever.\`,{x:120,y:208,size:80,leading:1.2}),nt=V("Messy ops sink fragile code.",{x:120,y:640,size:74}),Mt=V("Ship resilient.",{x:120,y:244,size:132,valign:"middle"})`,
  'boat kinetic overlays'
);

// 5. Scene 4 (loop): Grids Apps LLC & CodeAmbers — The Full-Stack Engineering Loop
replaceExact(
  'id:"loop",title:"The loop"',
  'id:"loop",title:"04 · Full-Stack Loop"',
  'loop scene title'
);
replaceExact(
  'beats:[{dur:4,hold:4,delay:1.8,page:"2,584"},{dur:4,hold:5,page:"4,181"},{dur:4,hold:5,page:"10,946"},{dur:10,hold:7,page:"75,025"}]',
  'beats:[{dur:4,hold:4,delay:1.8,page:"API"},{dur:4,hold:5,page:"IDE"},{dur:4,hold:5,page:"RLS"},{dur:10,hold:7,page:"S03"}]',
  'loop HUD beats'
);
replaceExact(
  'notes:["Start with the plain fact. In May 2026, Anthropic said Claude wrote over 80 percent of the code it merged.","Code is only the first part. By Anthropic\'s own measure, Claude led under 1 percent of its AI research in February 2026 and 26 percent in August. The fan has 26 blades. The sliver is one.","METR looked at Anthropic in November 2026 and put progress at about twice the old rate, mostly thanks to AI. The small wheel turns exactly twice for each turn of the big one.","And then it closes. Each version helps build the next one, and each step takes less time than the last. Let it run."]',
  'notes:["At Grids Apps LLC (Jul 2026–Present), Kartikay ships full-stack features and REST APIs in React and Node.js across web and Android lifecycles with a distributed team.","In CodeAmbers, chat, code editor, terminal, and live preview share one TypeScript monorepo — backed by Express REST routes, WebSockets, and server-authoritative Supabase Postgres with Row-Level Security.","Across the portfolio, 33 skills span 6 groups: Languages, Frontend, Backend & APIs, Data & AI, Engineering tools, and CS Foundations.","Each shipped architecture feeds the next — faster iteration, tighter contracts, cleaner deployments."]',
  'loop speaker notes'
);
replaceExact(
  `v=x("AI now writes the code.",{x:112,y:148,size:112,font:"display",color:"#151412",valign:"middle",tracking:-.02}),m=x("Claude wrote over 80% of the code Anthropic merged. May 2026.",{x:118,y:262,size:32,font:"textMed",color:"#151412",valign:"middle"}),g=x("And leads 26% of the research.",{x:112,y:148,size:88,font:"display",color:"#292ba3",valign:"middle",tracking:-.02}),b=x("Share of Anthropic's AI research led by Claude, its own measure.",{x:118,y:262,size:32,font:"textMed",color:"#292ba3",valign:"middle"}),y=x("under 1%",{x:190,y:404,size:50,font:"display",color:"#ef4129",valign:"middle"}),S=x("February 2026",{x:192,y:460,size:28,font:"textMed",color:"#292ba3",valign:"middle"}),M=x("26%",{x:888,y:560,size:190,font:"displayBold",color:"#f4efe3",align:"center",valign:"middle",tracking:-.03}),w=x("August 2026",{x:888,y:694,size:30,font:"textMed",color:"#f4efe3",align:"center",valign:"middle"}),E=x(\`So the next one comes\ntwice as fast.\`,{x:112,y:214,size:108,font:"display",color:"#151412",valign:"middle",tracking:-.02,leading:1.14}),T=x("METR on Anthropic, November 2026: about 2x the old rate, mostly thanks to AI.",{x:118,y:386,size:32,font:"textMed",color:"#151412",valign:"middle"})`,
  `v=x("Design. API. Data. Ship.",{x:112,y:148,size:104,font:"display",color:"#151412",valign:"middle",tracking:-.02}),m=x("Grids Apps LLC · Software Engineer Intern · React, Node.js, REST APIs & Android.",{x:118,y:262,size:31,font:"textMed",color:"#151412",valign:"middle"}),g=x("CodeAmbers: live cloud IDE.",{x:112,y:148,size:84,font:"display",color:"#292ba3",valign:"middle",tracking:-.02}),b=x("Next.js editor, terminal & preview + Express API, WebSockets & Supabase RLS.",{x:118,y:262,size:31,font:"textMed",color:"#292ba3",valign:"middle"}),y=x("06 groups",{x:190,y:404,size:46,font:"display",color:"#ef4129",valign:"middle"}),S=x("Full lifecycle",{x:192,y:460,size:28,font:"textMed",color:"#292ba3",valign:"middle"}),M=x("33",{x:888,y:560,size:190,font:"displayBold",color:"#f4efe3",align:"center",valign:"middle",tracking:-.03}),w=x("Verified skills",{x:888,y:694,size:30,font:"textMed",color:"#f4efe3",align:"center",valign:"middle"}),E=x(\`Frontend and backend\nturn in lockstep.\`,{x:112,y:214,size:102,font:"display",color:"#151412",valign:"middle",tracking:-.02,leading:1.14}),T=x("TypeScript, Python, React, Next.js, FastAPI, PostgreSQL & Docker in production habits.",{x:118,y:386,size:31,font:"textMed",color:"#151412",valign:"middle"})`,
  'loop kinetic overlays'
);
replaceExact(
  `P=i.text(\`The next version builds\nthe next version.\`,{x:112,y:946,size:94,font:"display",color:"#151412",valign:"middle",tracking:-.02,leading:1.13})`,
  `P=i.text(\`Every shipped system sharpens\nthe next architecture.\`,{x:112,y:946,size:84,font:"display",color:"#151412",valign:"middle",tracking:-.02,leading:1.13})`,
  'loop closing overlay'
);

// 6. Scene 5 (swarm): MindineersOS — 150+ Plugins & Shared Agent Runtime
// Also upgrade r5() screen vocabulary so the 3D monitors & token river display real portfolio modules!
replaceExact(
  's="aeiou",a="bcdfglmnprstv",r,l=()=>{let v="",m=1+(r()*3|0);for(let g=0;g<m;g++)v+=a[r()*a.length|0]+s[r()*s.length|0]+(r()<.3?a[r()*a.length|0]:"");return v}',
  's=["React","Rust","Tauri","FastAPI","Next.js","Node.js","Python","pgvector","Postgres","Supabase","SQLite","Drizzle","Hono","Bun","Turbo","Docker","SHAP","AetherQ","Nexus","GridForge","Finandrome","CodeAmbers","Mindineers","outbox","plugin","verify","audit","schema","policy","stream","runtime","router","SELECT","WAL"],r,l=()=>s[r()*s.length|0]',
  'swarm 3D monitor vocabulary'
);
replaceExact(
  'f=i.text("Since this slide opened they have thought for",{x:t+4,y:e,size:36,font:"text",color:"#e9e2d4"}),h=i.text("years.",{x:t+600,y:e+60,size:210*.36,font:"display",color:"#fbf6ec"})',
  'f=i.text("Simulated runtime dispatches across the plugin surface",{x:t+4,y:e,size:34,font:"text",color:"#e9e2d4"}),h=i.text("ops.",{x:t+600,y:e+60,size:210*.36,font:"display",color:"#fbf6ec"})',
  'swarm odometer caption'
);
replaceExact(
  'id:"swarm",title:"A country of them"',
  'id:"swarm",title:"05 · MindineersOS"',
  'swarm scene title'
);
replaceExact(
  'beats:[{dur:4,hold:3,delay:1.6,page:"121,393"},{dur:6,hold:4,page:"832,040"},{dur:7,hold:4,page:"2,178,309"},{dur:8,hold:8,page:"39,088,169"}]',
  'beats:[{dur:4,hold:3,delay:1.6,page:"CORE"},{dur:6,hold:4,page:"150+"},{dur:7,hold:4,page:"BUN · TS"},{dur:8,hold:8,page:"OPEN SRC"}]',
  'swarm HUD beats'
);
replaceExact(
  'notes:["This is one of them, working alone.","Now thirty thousand at the same time. That is the number of agents at work inside Anthropic in August 2026.","In September 2026 OpenAI said about ten thousand agents, working together for 88 hours, settled the Navier-Stokes Millennium problem, with the proof checked in Lean. In November, Levent Alp\\xF6ge of Anthropic, working with Claude, released seventeen million lines of proof of the Riemann hypothesis. The Lean and Mathlib groups certified it. No person has read and understood the whole thing.","This one is an illustration. A million of them at fifty times human speed is about a year and a half of thinking every second. Let the counter run while you talk."]',
  'notes:["A single tool or prompt is easy to wire up in isolation.","MindineersOS scales that into a plugin-oriented agent operating system: an architecture survey spanning 150+ plugins and provider integrations across a TypeScript, Bun, Turbo, React, Hono, Drizzle, and PostgreSQL monorepo.","Plugins register actions, providers, services, routes, and events under shared extension contracts — bridging CLI, operator dashboards, local runtimes, and cloud surfaces with PostgreSQL and pgvector persistence.","To keep a 150+ plugin surface reliable, MindineersOS pairs model-provider-neutral orchestration with governance tooling, scenario evaluation, and benchmark suites."]',
  'swarm speaker notes'
);
replaceExact(
  `E=i.text("One.",{x:120,y:540,size:128,font:"display",valign:"middle",color:"#fbf6ec"}),T=i.text("30,000 at once.",{x:120,y:92,size:108,font:"display",color:"#fbf6ec"}),_=i.text("Agents at work inside Anthropic, August 2026",{x:126,y:226,size:32,font:"text",color:"#cfc8ba"}),R=i.text(\`10,000 of them, 88 hours:\nNavier\\u2013Stokes.\`,{x:120,y:92,size:82,font:"display",color:"#fbf6ec",leading:1.16}),L=i.text("OpenAI says it settles the Millennium Prize problem. September 2026",{x:125,y:304,size:32,font:"text",color:"#cfc8ba"}),k=i.text(\`17 million lines of proof:\nRiemann.\`,{x:120,y:92,size:82,font:"display",color:"#fbf6ec",leading:1.16}),P=i.text("Claude with Levent Alp\\xF6ge. Proof certified in Lean, November 2026",{x:125,y:304,size:32,font:"text",color:"#cfc8ba"}),C=i.text(\`Now a million of them,\nfifty times your speed.\`,{x:120,y:84,size:78,font:"display",color:"#fbf6ec",leading:1.16}),A=i.text("illustration",{x:125,y:1004,size:26,font:"text",color:"#b9b2a4",valign:"middle"})`,
  `E=i.text("One agent.",{x:120,y:540,size:118,font:"display",valign:"middle",color:"#fbf6ec"}),T=i.text("150+ plugins.",{x:120,y:92,size:106,font:"display",color:"#fbf6ec"}),_=i.text("MindineersOS · Shared agent runtime across CLI, dashboards & cloud",{x:126,y:226,size:32,font:"text",color:"#cfc8ba"}),R=i.text(\`Actions, providers, routes,\nand events.\`,{x:120,y:92,size:80,font:"display",color:"#fbf6ec",leading:1.16}),L=i.text("TypeScript · Bun · Turbo · React · Hono · Drizzle · PostgreSQL",{x:125,y:304,size:32,font:"text",color:"#cfc8ba"}),k=i.text(\`Scenario runner &\nbenchmark suites.\`,{x:120,y:92,size:80,font:"display",color:"#fbf6ec",leading:1.16}),P=i.text("Governance & evaluation across local and cloud execution bridges",{x:125,y:304,size:32,font:"text",color:"#cfc8ba"}),C=i.text(\`MindineersOS:\nmodular by architecture.\`,{x:120,y:84,size:76,font:"display",color:"#fbf6ec",leading:1.16}),A=i.text("github.com/KartikaySr/MindineersOS · open-source platform",{x:125,y:1004,size:26,font:"text",color:"#b9b2a4",valign:"middle"})`,
  'swarm kinetic overlays'
);

// 7. Scene 6 (dominoes): GridForge-AI — 14-Stage Evidence Chain, 236 Tests, 3,995 Telemetry Records
replaceExact(
  'id:"dominoes",title:"Thirty steps"',
  'id:"dominoes",title:"06 · GridForge-AI"',
  'dominoes scene title'
);
replaceExact(
  'beats:[{dur:4,hold:3,delay:1.4,page:"433,494,437"},{dur:14,hold:4,page:"1,134,903,170"},{dur:5,hold:1.2,page:"7,778,742,049"}]',
  'beats:[{dur:4,hold:3,delay:1.4,page:"14 STAGES"},{dur:14,hold:4,page:"236 TESTS"},{dur:5,hold:1.2,page:"3,995 ROWS"}]',
  'dominoes HUD beats'
);
replaceExact(
  'notes:["Here is why people who study this expect it to be sudden. Suppose each AI can build the next one, and the next one is only one and a half times better. That does not sound like much.","A real domino can knock over one that is one and a half times its size. The first is a centimetre tall. Ten steps later it is thirty-eight centimetres. Twenty steps, twenty-two metres. Step thirty is 1.28 kilometres, taller than any building on Earth.","Nothing changed between the steps. Same push, same ratio, thirty times."]',
  'notes:["In energy infrastructure, an unverified AI recommendation cannot touch dispatch directly. GridForge-AI models an edge-first energy-intelligence simulation with a React/Tauri desktop shell, Rust supervisor, and Python/FastAPI runtime.","Every operational decision moves through a 14-stage evidence chain: telemetry quality gates, explicit unknown/degraded states, human authorization separated from recommendations, SQLite WAL outbox, and idempotent offline sync.","A recorded local simulation processed 3,995 synthetic telemetry records, backed by 236 passing local tests across Python, TypeScript, and Rust."]',
  'dominoes speaker notes'
);
replaceExact(
  `Et=i.text(\`Say each AI builds\na successor\n1.5 times better.\`,{x:118,y:104,size:76,font:"display",color:Mt,leading:1.2}),at=[[1,"1 cm",0],[10,"38 cm",9],[20,"22 m",19],[30,"1.3 km",29]].map(([Q,Lt,yt])=>({k:yt,a:i.text(String(Q),{x:118,y:96,size:236,font:"display",color:Mt,leading:1}),b:i.text(Lt,{x:128,y:336,size:72,font:"display",color:Mt,leading:1})})),rt=i.text("Thirty steps.",{x:118,y:130,size:98,font:"display",color:Mt})`,
  `Et=i.text(\`Every grid action\nneeds a traceable\nevidence chain.\`,{x:118,y:104,size:74,font:"display",color:Mt,leading:1.2}),at=[["01","Telemetry gate",0],["14","Evidence stages",9],["236","Passing tests",19],["3,995","Synthetic records",29]].map(([Q,Lt,yt])=>({k:yt,a:i.text(String(Q),{x:118,y:96,size:184,font:"display",color:Mt,leading:1}),b:i.text(Lt,{x:124,y:304,size:64,font:"display",color:Mt,leading:1})})),rt=i.text("GridForge-AI.",{x:118,y:130,size:96,font:"display",color:Mt})`,
  'dominoes kinetic overlays'
);

// 8. Scene 7 (calendar): 2023–2027 Education, Internships & Milestones
replaceExact(
  'id:"calendar",title:"2027"',
  'id:"calendar",title:"07 · 2023–2027 Timeline"',
  'calendar scene title'
);
replaceExact(
  'beats:[{dur:3.5,hold:2.5,delay:.9,page:"20,365,011,074"},{dur:6,hold:3,page:"365,435,296,162"},{dur:6,hold:4,page:"10,610,209,857,723"},{dur:6,hold:4,page:"1.3 \\xD7 10^15"}]',
  'beats:[{dur:3.5,hold:2.5,delay:.9,page:"2023–2027"},{dur:6,hold:3,page:"6 SYSTEMS"},{dur:6,hold:4,page:"3 ROLES"},{dur:6,hold:4,page:"2027"}]',
  'calendar HUD beats'
);
replaceExact(
  'notes:["This is 2027 on the wall. Three hundred and sixty five days, and the printer gave every one of them the same size.","Now size each day by how much AI progress happens in it, next to a day in 2025. In this run it is about 1.7 on the first of January, 6 by the middle of February, 40 on 12 April, a thousand by 1 July. January to March turn into lint. June does not fit. This is one modelled run, not a measurement.","In the example run from the AI Futures Project, November 2026 update, 12 April is the day AI beats the best human researchers, and 1 July is superintelligence. It is one published run, and the authors\\u2019 own medians are later: May to August 2027 for the superhuman researcher. If someone asks how 200-hour tasks and superintelligence can land in the same month: the tower was the old trend continued, this is a model where AI speeds up its own progress.","And it keeps going. At a thousand times the pace, one July day holds more than a year of 2025. Let that day open."]',
  'notes:["2027 marks graduation in Computer Science & Engineering (AI & ML) at JECRC University. On paper, every semester looks identical.","Measure the timeline by shipped engineering instead: validating 10,000+ rows at Samatrix, auditing international logistics on-site in Nairobi at Fracht Kenya, and building distributed full-stack features at Grids Apps LLC.","Alongside roles: 1st Place at E-Cell IIT Bombay’s National Entrepreneurship Challenge 2024, Top 4 at IIT Roorkee’s BitByBit 48h Hackathon, and operations leadership for 1,500+ students at JECRC Incubation Centre.","Four years of structured execution — ready to contribute from day one."]',
  'calendar speaker notes'
);
replaceExact(
  `k=L("2027",{size:176,valign:"middle",raster:1.3,tracking:-.02}),P=L("Every day the same size.",{size:70,valign:"middle",raster:1.3}),C=L(\`Now size each day\nby how much happens in it.\`,{size:68,valign:"middle",leading:1.16,raster:1.3}),A=i.text("12 April: AI that beats the best human researchers",{size:44,font:"textMed",color:Ec,valign:"middle"}),N=i.text("1 July: superintelligence",{size:60,font:"textMed",color:Ec,align:"right",valign:"middle"}),G=i.text(\`One example run, AI Futures Project, November 2026.\nIts authors\\u2019 own medians are later.\`,{x:100,y:992,size:34,font:"text",color:Ec,valign:"middle",leading:1.22}),B=i.text("Then a year fits in a day.",{x:960,y:648,size:84,align:"center",valign:"middle",color:Ec}),ot=i.text("illustration",{x:960,y:730,size:28,font:"text",align:"center",valign:"middle",color:Ec})`,
  `k=L("2027",{size:176,valign:"middle",raster:1.3,tracking:-.02}),P=L("B.Tech CSE · AI & ML.",{size:66,valign:"middle",raster:1.3}),C=L(\`From systems foundations\nto cross-border engineering.\`,{size:62,valign:"middle",leading:1.16,raster:1.3}),A=i.text("2025: Samatrix (10K+ rows) & Fracht Kenya (Nairobi)",{size:42,font:"textMed",color:Ec,valign:"middle"}),N=i.text("2026: Grids Apps SDE Intern",{size:56,font:"textMed",color:Ec,align:"right",valign:"middle"}),G=i.text(\`JECRC University (2023–2027) · NEC 2024 Winner (IIT Bombay)\nBitByBit Top 4 (IIT Roorkee) · Incubation Ops Lead (1,500+ students)\`,{x:100,y:992,size:32,font:"text",color:Ec,valign:"middle",leading:1.22}),B=i.text("Four years built into day one.",{x:960,y:648,size:80,align:"center",valign:"middle",color:Ec}),ot=i.text("India · Nairobi · Distributed Engineering · Open to Europe & Global",{x:960,y:730,size:28,font:"text",align:"center",valign:"middle",color:Ec})`,
  'calendar kinetic overlays'
);

// 9. Scene 8 (lamp): Nexus Fraud Intelligence, Explainable AI & 16 Credentials
replaceExact(
  'id:"lamp",title:"How far you can see"',
  'id:"lamp",title:"08 · Nexus & Signal"',
  'lamp scene title'
);
replaceExact(
  'beats:[{dur:4.5,hold:3,delay:1.6,page:"1.6 \\xD7 10^19"},{dur:7,hold:4,page:"4.1 \\xD7 10^26"},{dur:11,hold:8,page:"8.9 \\xD7 10^40"}]',
  'beats:[{dur:4.5,hold:3,delay:1.6,page:"85,443 TX"},{dur:7,hold:4,page:"0.88 F1"},{dur:11,hold:8,page:"90% PREC"}]',
  'lamp HUD beats'
);
replaceExact(
  'notes:["Forget test scores. Intelligence is how far you can see. This is one person, with one lantern, in the dark. Everything inside the pool you can think about. Everything outside it is not there.","Now light the brightest lantern anyone ever carried. Einstein. Look at how much more of the field he lights. Almost nothing. Now everyone alive, all eight billion of us, together. It is beautiful. It is also still night.","So what does it look like when the sun comes up? All of this was always here. What we called the world was one small fold in it."]',
  'notes:["In imbalanced fraud detection, a raw probability score is a single lantern in the dark: out of 85,443 test transactions in Nexus Fraud Intelligence, only 148 are actual fraud cases.","Add SHAP per-transaction explanations alongside classical classifier comparisons (scikit-learn, XGBoost, LightGBM, CatBoost, Random Forest): reported test evaluation reaches 0.88 F1, 90% precision, and 86% recall.","When explainability, evaluation discipline, and 16 verified credentials (Google Cloud, DeepLearning.AI, NPTEL Top 2%, Samatrix, Udemy) come together, analysts see the entire landscape clearly."]',
  'lamp speaker notes'
);
replaceExact(
  `l=i.text(\`Intelligence is\nhow far you can see.\`,{x:130,y:150,size:78,font:"display",leading:1.28,color:"#fff3e2"}),c=i.text("You",{x:0,y:0,size:46,font:"textMed",valign:"middle",color:"#fff6ea"}),u=i.text("Einstein",{x:0,y:0,size:46,font:"textMed",valign:"middle",color:"#fff6ea"}),f=i.text("Everyone alive",{x:130,y:150,size:104,font:"display",color:"#fff3e2"}),h=i.text("Superintelligence",{x:130,y:962,size:92,font:"display",valign:"middle"})`,
  `l=i.text(\`85,443 transactions.\n148 fraud cases.\`,{x:130,y:150,size:78,font:"display",leading:1.28,color:"#fff3e2"}),c=i.text("Raw score",{x:0,y:0,size:44,font:"textMed",valign:"middle",color:"#fff6ea"}),u=i.text("SHAP factors",{x:0,y:0,size:44,font:"textMed",valign:"middle",color:"#fff6ea"}),f=i.text("0.88 F1 · 90% precision",{x:130,y:150,size:92,font:"display",color:"#fff3e2"}),h=i.text("Nexus · Explainable AI",{x:130,y:962,size:86,font:"display",valign:"middle"})`,
  'lamp kinetic overlays'
);

// 10. Scene 9 (selectall): Full-Stack Arsenal, 6 Domains & 16 Credentials
replaceExact(
  'id:"selectall",title:"Select all"',
  'id:"selectall",title:"09 · Full-Stack Arsenal"',
  'selectall scene title'
);
replaceExact(
  'beats:[{dur:6,delay:3.1,hold:3,page:"3.5 \\xD7 10^52"},{dur:7,hold:2.5,page:"10^80"},{dur:12,hold:6,page:"\\u221E"}]',
  'beats:[{dur:6,delay:3.1,hold:3,page:"6 DOMAINS"},{dur:7,hold:2.5,page:"33 SKILLS"},{dur:12,hold:6,page:"16 CREDS"}]',
  'selectall HUD beats'
);
replaceExact(
  'notes:["Up to now it has only been editing screens. Then it gets hands: robots, factories, factories that build factories. Farming economies doubled about every thousand years. Ours doubles about every twenty.","Once machines build the machines, the doubling time falls to a year, then to a month. That is not a new law of physics. It is what any copying process does when nothing holds it back. This part is my speculation, not a published forecast.","And there is a great deal of room. Everything our civilisation uses is about one part in twenty trillion of what the Sun puts out. So: select all."]',
  'notes:["Great product engineering connects every layer: Python, TypeScript, JavaScript, Java, SQL, and C++ across interfaces, services, and data stores.","On the surface: React, Next.js, Tailwind, and Tauri desktop shells. Underneath: Node.js, Express, FastAPI, REST APIs, WebSockets, Rust supervisors, PostgreSQL, Supabase, pgvector, and SQLite.","Backed by 16 verified credentials across Google Cloud, DeepLearning.AI, Google, Amazon, IIT Roorkee NPTEL (Top 2% Soft Skills), E-Cell IIT Bombay, and Cognizance — full-stack capability end to end."]',
  'selectall speaker notes'
);
replaceExact(
  `u=i.text("Then it gets hands.",{x:118,y:150,size:100,valign:"middle"}),f=i.text(\`Farming economies doubled every thousand years.\nOurs, every twenty.\`,{x:118,y:150,size:58,valign:"middle",leading:1.45}),h=i.text("Then every year.",{x:110,y:486,size:76,valign:"middle"}),d=i.text("Then every month.",{x:110,y:592,size:76,valign:"middle"}),p=i.text("illustration",{x:114,y:676,size:28,font:"text",color:"#b9b2a4",valign:"middle"}),x=i.text(\`We use one part\nin twenty trillion\nof the Sun.\`,{x:110,y:540,size:74,valign:"middle",leading:1.3}),v=i.text("Select all.",{x:108,y:668,size:112,valign:"middle"})`,
  `u=i.text("Across every layer.",{x:118,y:150,size:96,valign:"middle"}),f=i.text(\`Python · TypeScript · Java · Rust · SQL · C++\nReact · Next.js · Node.js · FastAPI · PostgreSQL\`,{x:118,y:150,size:54,valign:"middle",leading:1.45}),h=i.text("Edge to cloud.",{x:110,y:486,size:76,valign:"middle"}),d=i.text("RAG to SQL policy.",{x:110,y:592,size:76,valign:"middle"}),p=i.text("33 skills · 6 engineering groups · 16 credentials",{x:114,y:676,size:28,font:"text",color:"#b9b2a4",valign:"middle"}),x=i.text(\`Interfaces, APIs,\ndata stores, and\nbounded AI.\`,{x:110,y:540,size:74,valign:"middle",leading:1.3}),v=i.text("Full stack.",{x:108,y:668,size:112,valign:"middle"})`,
  'selectall kinetic overlays'
);

// 11. Scene 10 (aim): AetherQ — Governed Natural-Language SQL & RAG Boundaries
replaceExact(
  'id:"aim",title:"Aim"',
  'id:"aim",title:"10 · AetherQ Governance"',
  'aim scene title'
);
replaceExact(
  'beats:[{dur:5,delay:1.2,hold:3,page:"\\u221E"},{dur:5,hold:3.5,page:"\\u221E"},{dur:Oo,hold:3.5,page:"\\u221E"},{dur:5,hold:5,page:"\\u221E"}]',
  'beats:[{dur:5,delay:1.2,hold:3,page:"RAG"},{dur:5,hold:3.5,page:"SELECT"},{dur:Oo,hold:3.5,page:"pgvector"},{dur:5,hold:5,page:"RLS"}]',
  'aim HUD beats'
);
replaceExact(
  'notes:["Everything so far assumed one thing: that it aims where we meant it to. Alignment is the question of what it actually wants.","Suppose we get it almost right. One degree off. At ten metres that is seventeen centimetres. Every demo and every test happens at ten metres.","But the same degree keeps going. At the Moon you miss by about 6,700 kilometres, almost two whole Moons. At the nearest star you miss by 4,700 times the distance from the Earth to the Sun. It is only geometry: the tangent of one degree times the distance.","And for a system that can stop us from changing it, there may be no second try."]',
  'notes:["Kartikay’s first engineering question: how can AI systems stay useful while enforcing strict data and execution boundaries?","Suppose an LLM-generated query is one degree off. In a ten-row sandbox demo, nobody notices.","At warehouse scale, that one-degree drift becomes leaked tenant data, runaway joins, or destructive SQL. That is why AetherQ combines pgvector semantic RAG with a defense-in-depth SQL policy.","Parsed allow-listed SELECT statements, a read-only warehouse role, row & time limits, private Supabase storage, and fail-closed quotas — because production data has no Undo."]',
  'aim speaker notes'
);
replaceExact(
  `v=i.text(\`What does\nit want?\`,{x:120,y:250,size:112,font:"display",color:p,valign:"middle",leading:1.16}),m=i.text(\`Miss by\none degree.\`,{x:120,y:240,size:88,font:"display",color:p,valign:"middle",leading:1.16}),g=i.text("10 metres: 17 cm",{x:0,y:0,size:36,font:"monoMed",color:x,valign:"middle"}),b=i.text("The Moon: 6,700 km",{x:0,y:0,size:38,font:"monoMed",color:p,align:"center",valign:"middle"}),y=i.text("The nearest star: 4,700 times the distance to the Sun",{x:960,y:900,size:34,font:"monoMed",color:p,align:"center",valign:"middle"}),S=i.text("There is no undo.",{x:960,y:850,size:96,font:"display",color:p,align:"center",valign:"middle"})`,
  `v=i.text(\`Useful AI needs\nhard boundaries.\`,{x:120,y:250,size:98,font:"display",color:p,valign:"middle",leading:1.16}),m=i.text(\`Unchecked by\none degree.\`,{x:120,y:240,size:84,font:"display",color:p,valign:"middle",leading:1.16}),g=i.text("Sandbox demo: 17 cm",{x:0,y:0,size:34,font:"monoMed",color:x,valign:"middle"}),b=i.text("Warehouse SQL: leaked tenant rows",{x:0,y:0,size:36,font:"monoMed",color:p,align:"center",valign:"middle"}),y=i.text("AetherQ: allow-listed SELECT · read-only role · row & time limits · RLS",{x:960,y:900,size:32,font:"monoMed",color:p,align:"center",valign:"middle"}),S=i.text("Fail closed. Verify first.",{x:960,y:850,size:88,font:"display",color:p,align:"center",valign:"middle"})`,
  'aim kinetic overlays'
);

// 12. Scene 11 (futures): Finandrome AI — Interactive Draggable Split World (Black-box vs Evidence-Backed)
replaceExact(
  'id:"futures",title:"Two aims"',
  'id:"futures",title:"11 · Finandrome AI"',
  'futures scene title'
);
replaceExact(
  'beats:[{dur:5,hold:6,delay:1.2,page:"\\u221E"},{dur:4,hold:5,page:"\\u221E"},{dur:5,hold:8,page:"\\u221E"}]',
  'beats:[{dur:5,hold:6,delay:1.2,page:"04 VIEWS"},{dur:4,hold:5,page:"05 AI FLOWS"},{dur:5,hold:8,page:"06 ROLES"}]',
  'futures HUD beats'
);
replaceExact(
  'notes:["Same bay, same power. Both of these were built by the same superintelligence. On the left its aim was slightly off. On the right it was true. You can drag the line.","On the tenth of November 2026 the AI Futures Project, the people who wrote these forecasts, asked for a pause.","It is not decided yet. Hold on this one. You can drag the other world back in if someone asks."]',
  'notes:["Same underlying models, two completely different engineering outcomes. Drag the vertical divider left and right: on the left is opaque automation; on the right is evidence-backed architecture.","In Finandrome AI (Angular, Java, Fineract), lending operations connect intake, versioned documents, deterministic credit review, 4 reconciled analytics views, 5 evidence-backed AI capabilities, and 6 role boundaries.","AI assists; authorized humans decide; core accounting stays auditable. Drag the divider anytime to compare both worlds."]',
  'futures speaker notes'
);
replaceExact(
  `R=i.text("Same power.",{x:120,y:148,size:76,font:"display",valign:"middle"}),L=i.text("Different aim.",{x:1100,y:148,size:76,font:"display",valign:"middle"}),k=i.text(\`The forecasters are\nasking for a pause.\`,{x:120,y:144,size:72,font:"display",valign:"middle",leading:1.17}),P=i.text("AI Futures Project, 10 November 2026",{x:123,y:262,size:32,font:"text",valign:"middle"}),C=i.text(\`It is not\ndecided yet.\`,{x:120,y:160,size:90,font:"display",valign:"middle",leading:1.14})`,
  `R=i.text("Opaque AI.",{x:120,y:148,size:74,font:"display",valign:"middle"}),L=i.text("Evidence-backed.",{x:1100,y:148,size:74,font:"display",valign:"middle"}),k=i.text(\`Authorized humans decide.\nEvery answer cites proof.\`,{x:120,y:144,size:68,font:"display",valign:"middle",leading:1.17}),P=i.text("Finandrome AI · Angular, Java & Fineract · 4 views · 5 AI flows · 6 roles",{x:123,y:262,size:30,font:"text",valign:"middle"}),C=i.text(\`Architecture\nmakes it trustworthy.\`,{x:120,y:160,size:82,font:"display",valign:"middle",leading:1.14})`,
  'futures kinetic overlays'
);

// 13. Scene 12 (pile): The Engineering Cut — All 11 Worlds on One Curve
replaceExact(
  'id:"pile",title:"You are here"',
  'id:"pile",title:"12 · The Engineering Cut"',
  'pile scene title'
);
replaceExact(
  `notes:[\`That was the whole talk, on one curve. Now we go back down it.\n(Wait for the ride to stop.) This is today.\`,"Look up. Everything in this talk is in that wall, and the wall starts a few steps in front of us. From down here it still looks flat. That is what the bottom of an exponential looks like."]`,
  `notes:["Every chapter you just flew through — JECRC foundations, Samatrix, Fracht Kenya, Grids Apps LLC, MindineersOS, GridForge-AI, Nexus, CodeAmbers, AetherQ, and Finandrome AI — lives on this single curve.","Look up at the wall ahead: six case studies, three roles, sixteen credentials, and an engineering habit built for what comes next."]`,
  'pile speaker notes'
);
replaceExact(
  `C=i.text("You are here.",{x:130,y:210,size:108,font:"display",color:"#10182a"}),A=i.text(" ",{x:136,y:350,size:36,font:"text",color:"#2b3446"}),N=i.text(\`This is\nthe flat part.\`,{x:130,y:240,size:108,font:"display",color:"#ffffff"})`,
  `C=i.text("Kartikay Srivastava.",{x:130,y:210,size:96,font:"display",color:"#10182a"}),A=i.text(" ",{x:136,y:350,size:34,font:"text",color:"#2b3446"}),N=i.text(\`Still just\nday one.\`,{x:130,y:240,size:108,font:"display",color:"#ffffff"})`,
  'pile kinetic overlays'
);
replaceExact(
  'A.set(`${j.getDate()} ${e6[j.getMonth()]} ${j.getFullYear()}`)',
  'A.set("Jaipur, India · Software Engineer (AI & ML) · Class of 2027")',
  'pile subtitle line'
);
replaceExact(
  'for(let U=Eh.length;U<Eh.length+16;U++){let j=x(U,0);j.material=v}',
  '{let _sf=["/assets/story/rising-rajasthan.webp","/assets/story/fracht-nairobi.webp","/assets/story/iit-roorkee.webp","/assets/story/jecrc-incubation.webp","/assets/story/tata-tribute.webp","/assets/story/amit-jain.webp","/assets/story/shantanu-naidu.webp","/assets/story/sanjeev-kapoor.webp"],_tl=new ba;for(let U=Eh.length;U<Eh.length+16;U++){if(U<Eh.length+8){let _m=x(U,1);_tl.load(_sf[U-Eh.length],J=>{J.colorSpace=Mn;J.anisotropy=8;_m.material.uniforms.tA.value=J})}else{let j=x(U,0);j.material=v}}}',
  'pile golden-hour 3D story photo monument frames in front of camera'
);

// 14. Scene 13 (questions): Finale — Let's Build Something Real
replaceExact(
  'id:"questions",title:"Any questions?"',
  'id:"questions",title:"13 · Let\'s Build"',
  'questions scene title'
);
replaceExact(
  `notes:[\`Any questions?\n(Back to the dull template. Let people think it is over.)\`,"(Press next and look at the screen, not at the room.)",\`Leave it up. That is the question the whole talk comes down to: something is going to be able to edit the world, and we have to be able to say what we want.\n(After a few seconds the slide tilts by one degree.)\`]`,
  `notes:["Back to a quiet white frame — only now you have seen the architecture underneath.","Press next to type Kartikay’s direct email, or open the Story Pro Evidence & Résumé drawer below.","One degree of care changes where the whole system lands. Let’s build something real together."]`,
  'questions speaker notes'
);
replaceExact(
  'let h=i.text("Any questions?",{x:960,y:420,size:96,font:"arial",color:"#000000",align:"center",valign:"middle"})',
  'let h=i.text("Let\u2019s build something real.",{x:960,y:420,size:86,font:"arial",color:"#000000",align:"center",valign:"middle"})',
  'questions main heading'
);
replaceExact(
  'm="I have one.",g="What do you want?"',
  'm="kartikaymg57@gmail.com",g="What shall we ship next?"',
  'questions typed finale strings'
);
replaceExact(
  'R=_<.9?m.slice(0,Math.max(0,m.length-Math.floor(_*22)))',
  'R=_<.9?m.slice(0,Math.max(0,m.length-Math.floor(_*26)))',
  'questions backspace speed for 22-char email'
);

// 15. Upgrade preloader text, interaction modes (PPT / Video / Cursor), shortcuts & postMessage bridge
replaceExact(
  'u.innerHTML="<p>Opening presentation</p><div><i></i></div>"',
  'u.innerHTML="<p>Opening River View · 3D Engine</p><div><i></i></div>"',
  'preloader label'
);
replaceExact(
  'f.tx=dt,f.ty=Kt,f.px=Ot,f.py=Ut',
  'let _cm=window.__riverMode==="cursor"?1.85:1;f.tx=Math.max(-1.85,Math.min(1.85,dt*_cm)),f.ty=Math.max(-1.85,Math.min(1.85,Kt*_cm)),f.px=Ot,f.py=Ut',
  'cursor spatial parallax boost'
);
replaceExact(
  'if(Math.abs(I)<12&&Math.abs(et)<12&&performance.now()-pt<600){if(gt.button===2)return;st.advance()}}),i.addEventListener("contextmenu",gt=>{gt.preventDefault(),st.back()})',
  'if(Math.abs(I)<12&&Math.abs(et)<12&&performance.now()-pt<600){if(gt.button===2||window.__riverMode==="cursor")return;if(window.__riverMode==="video"){st.setAuto(!st.auto);return}st.advance()}}),i.addEventListener("contextmenu",gt=>{gt.preventDefault(),window.__riverMode==="cursor"||st.back()})',
  'mode-aware click and contextmenu handling'
);
replaceExact(
  'S==="f"||S==="F"?document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{}):S==="a"||S==="A"?(i.setAuto(!i.auto),u(i.auto?"Playing by itself":"Manual")):S==="m"||S==="M"?(i.mute(),u(i.muted?"Sound off":"Sound on")):S==="n"||S==="N"?d():S==="p"||S==="P"?v():S==="o"||S==="O"?p():S==="?"||S==="h"||S==="H"?x():S==="."||S==="b"||S==="B"?i.toggleBlack():S==="Escape"&&(s&&p(),a&&x())',
  'S==="f"||S==="F"?(window.parent!==window?window.parent.postMessage({type:"story-pro:shortcut",key:"f"},window.location.origin):document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})):S==="a"||S==="A"?(i.setAuto(!i.auto),u(i.auto?"Video playback on":"Manual control")):S==="m"||S==="M"?(i.mute(),u(i.muted?"Sound muted":"Sound active")):S==="n"||S==="N"?(window.parent!==window?window.parent.postMessage({type:"story-pro:shortcut",key:"n"},window.location.origin):d()):S==="p"||S==="P"?v():S==="o"||S==="O"?(window.parent!==window?window.parent.postMessage({type:"story-pro:shortcut",key:"o"},window.location.origin):p()):S==="e"||S==="E"?(window.parent!==window&&window.parent.postMessage({type:"story-pro:shortcut",key:"e"},window.location.origin)):S==="r"||S==="R"?(window.parent!==window&&window.parent.postMessage({type:"story-pro:shortcut",key:"r"},window.location.origin)):S==="?"||S==="h"||S==="H"?(window.parent!==window?window.parent.postMessage({type:"story-pro:shortcut",key:"?"},window.location.origin):x()):S==="."||S==="b"||S==="B"?i.toggleBlack():S==="Escape"&&(window.parent!==window&&window.parent.postMessage({type:"story-pro:shortcut",key:"Escape"},window.location.origin),s&&p(),a&&x())',
  'embedded shortcut bridge'
);

const bridgeScript = `<script>
(function(){
  var SAFE_ORIGIN = window.location.origin;
  window.__riverMode = 'ppt';
  window.__execCut = false;
  var EXEC_SCENES = [0, 1, 4, 5, 12];

  function computeProgress(d) {
    try {
      var list = d.R || [];
      var n = list.length || 13;
      if (d.trans) {
        var tr = d.trans;
        var p = tr.reverse ? 1 - tr.p : tr.p;
        var aPos = (tr.reverse ? tr.to : tr.from) + (tr.reverse ? 0 : 0.88);
        var bPos = (tr.reverse ? tr.from + 0.88 : tr.to);
        return Math.max(0, Math.min(1, (aPos + (bPos - aPos) * p) / n));
      }
      var idx = d.cur >= 0 ? d.cur : 0;
      var w = list[idx];
      if (!w || !w.s || !w.def) return idx / n;
      var bIdx = w.s.beat || 0;
      var bCount = Math.max(1, w.s.n || 1);
      var bDef = w.def.beats[bIdx] || { dur: 4, hold: 3 };
      var tot = (bDef.delay || 0) + (bDef.dur || 1) + (bDef.hold !== undefined ? bDef.hold : 3);
      var sub = d.auto && tot > 0
        ? Math.min(1, (w.s._since[bIdx] || 0) / tot)
        : Math.min(1, w.s.p[bIdx] || 0);
      var span = idx === n - 1 ? 1 : 0.88;
      return Math.max(0, Math.min(1, (idx + ((bIdx + sub) / bCount) * span) / n));
    } catch (e) {
      return 0;
    }
  }

  function emitState() {
    var d = window.__deck;
    if (!d || typeof d.info !== 'function') return;
    try {
      var info = d.info();
      var sc = d.scenes && d.scenes[info.index];
      window.parent.postMessage({
        type: 'story-pro:state',
        scene: info.scene,
        index: info.index,
        beat: info.beat,
        beatCount: sc && sc.beats ? sc.beats.length : 1,
        total: d.scenes ? d.scenes.length : 13,
        title: info.title,
        notes: info.notes,
        auto: !!d.auto,
        muted: !!d.muted,
        mode: window.__riverMode || 'ppt',
        execCut: !!window.__execCut,
        progress: computeProgress(d)
      }, SAFE_ORIGIN);
    } catch (e) {}
  }

  var poll = setInterval(function(){
    var d = window.__deck;
    if (d && d.on && window.ready) {
      clearInterval(poll);
      d.on('move', function() {
        if (window.__execCut && d.auto && !d.trans) {
          var cur = d.cur;
          if (EXEC_SCENES.indexOf(cur) === -1) {
            var nextTarget = 12;
            for (var k = 0; k < EXEC_SCENES.length; k++) {
              if (EXEC_SCENES[k] > cur) { nextTarget = EXEC_SCENES[k]; break; }
            }
            setTimeout(function() {
              d.jump(nextTarget, 0);
              d.setAuto(true);
              emitState();
            }, 24);
            return;
          }
        }
        emitState();
      });
      d.on('auto', function() {
        if (!d.auto && d.cur >= 12) window.__execCut = false;
        emitState();
      });
      d.on('mute', emitState);
      emitState();
      window.parent.postMessage({ type: 'story-pro:ready' }, SAFE_ORIGIN);
    }
  }, 80);

  setInterval(function(){
    var d = window.__deck;
    if (d && window.ready && (d.auto || d.trans || window.__riverMode === 'video')) {
      emitState();
    }
  }, 110);

  var lastMove = 0;
  window.addEventListener('pointermove', function(ev) {
    var now = Date.now();
    if (now - lastMove > 90 && window.parent !== window) {
      lastMove = now;
      var nx = (ev.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      var ny = 1 - (ev.clientY / Math.max(1, window.innerHeight)) * 2;
      window.parent.postMessage({
        type: 'story-pro:activity',
        mx: Math.round(nx * 100) / 100,
        my: Math.round(ny * 100) / 100
      }, SAFE_ORIGIN);
    }
  }, { passive: true });

  var wheelAcc = 0;
  var lastWheelStep = 0;
  window.addEventListener('wheel', function(ev) {
    if (window.__riverMode !== 'cursor') return;
    var d = window.__deck;
    if (!d || !window.ready) return;
    ev.preventDefault();
    var delta = Math.abs(ev.deltaY) >= Math.abs(ev.deltaX) ? ev.deltaY : ev.deltaX;
    var now = Date.now();
    if (now - lastWheelStep < 380) return;
    wheelAcc += delta;
    if (Math.abs(wheelAcc) > 42) {
      lastWheelStep = now;
      var dir = wheelAcc > 0 ? 1 : -1;
      wheelAcc = 0;
      if (dir > 0) d.advance();
      else d.back();
      setTimeout(emitState, 16);
    }
  }, { passive: false });

  window.addEventListener('message', function(ev) {
    if (ev.origin !== SAFE_ORIGIN || ev.source !== window.parent) return;
    var msg = ev && ev.data;
    var d = window.__deck;
    if (!msg || msg.type !== 'story-pro:cmd' || !d) return;
    if (d.ctx && d.ctx.audio && d.ctx.audio.unlock) {
      try { d.ctx.audio.unlock(); } catch (e) {}
    }
    if (msg.cmd === 'advance') d.advance();
    else if (msg.cmd === 'back') d.back();
    else if (msg.cmd === 'jump') {
      d.jump(msg.target, msg.beat || 0);
      if (msg.keepAuto && !d.auto) d.setAuto(true);
    }
    else if (msg.cmd === 'auto') d.setAuto(msg.value !== undefined ? msg.value : !d.auto);
    else if (msg.cmd === 'mute') d.mute(msg.value !== undefined ? msg.value : !d.muted);
    else if (msg.cmd === 'setMode') {
      var m = msg.mode || 'ppt';
      window.__riverMode = m;
      if (m !== 'video') window.__execCut = false;
      if (m === 'video') {
        var info = d.info();
        var sc = d.scenes && d.scenes[info.index];
        var bLen = sc && sc.beats ? sc.beats.length : 1;
        if (info.index >= (d.scenes.length - 1) && info.beat >= bLen - 1) {
          d.jump(0, 0);
          setTimeout(function() { d.setAuto(true); emitState(); }, 60);
        } else {
          d.setAuto(msg.play !== undefined ? !!msg.play : true);
        }
      } else {
        if (d.auto) d.setAuto(false);
      }
    }
    else if (msg.cmd === 'replayVideo') {
      window.__riverMode = 'video';
      window.__execCut = false;
      d.jump(0, 0);
      setTimeout(function() { d.setAuto(true); emitState(); }, 60);
    }
    else if (msg.cmd === 'execCut') {
      window.__riverMode = 'video';
      window.__execCut = true;
      d.jump(0, 2);
      setTimeout(function() { d.setAuto(true); emitState(); }, 60);
    }
    else if (msg.cmd === 'focus') {
      var st = document.getElementById('stage');
      if (st) st.focus();
    }
    setTimeout(emitState, 16);
  });
})();
</script>
</body></html>`;

replaceExact('</body></html>', bridgeScript, 'postMessage bridge injection');

fs.writeFileSync(outputPath, html, 'utf8');
console.log(`[build-story-deck] Successfully generated ${outputPath} (${(html.length / 1024 / 1024).toFixed(2)} MB)`);
