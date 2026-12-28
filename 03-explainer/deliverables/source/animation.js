// Draws the whole film. drawFrame(ctx, t) paints the frame at t seconds; nothing is random.
(() => {
const C = window.CONFIG, T = C.text, W = 1920, H = 1080;
const DURATION = 30;

// ── colour ──
const hex = h => [1,3,5].map(i => parseInt(h.slice(i,i+2),16));
const mix = (a,b,k) => { const x=hex(a),y=hex(b); return '#'+x.map((v,i)=>Math.round(v+(y[i]-v)*k).toString(16).padStart(2,'0')).join(''); };
const G=C.colors.green, Y=C.colors.yellow, P=C.colors.paper;
const G_DARK=mix(G,'#000000',.28), G_SOFT=mix(P,G,.12), G_MID=mix(P,G,.24), G_LITE=mix(G,'#ffffff',.10), G_TEXT2=mix(G,P,.18);
const Y_DARK=mix(Y,'#a86a00',.38), Y_SOFT=mix(P,Y,.38), WHITE='#ffffff';

// ── numbers ──
const STEP=10, up = a => Math.ceil(a/STEP)*STEP, spare = a => up(a)-a;
const pays=C.payments, hi=C.heroPayment, hero=pays[hi];
const sum = (a,f)=>a.reduce((s,x)=>s+f(x),0);
const spent=sum(pays,p=>p.amount), daily=sum(pays,p=>spare(p.amount)), goal=daily*C.days;
const bad=pays.find(p=>!Number.isInteger(p.amount)||spare(p.amount)===0);
if(bad)throw new Error(`config.js: "${bad.name}" must be a whole number that does not end in 0, so there is spare change to save.`);
const rs = n => '₹'+Math.round(n).toLocaleString('en-IN');
const vars={pay:rs(hero.amount),round:rs(up(hero.amount)),save:rs(spare(hero.amount)),spent:rs(spent),daily:rs(daily),goal:rs(goal),goalName:C.goalName};
const fill = s => s.replace(/\{(\w+)\}/g,(m,k)=>vars[k]??m);

// ── easing ──
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), P01=(t,a,b)=>cl((t-a)/(b-a)), lerp=(a,b,k)=>a+(b-a)*k;
const out=x=>1-(1-x)**3, inn=x=>x**3, io=x=>x<.5?4*x**3:1-(-2*x+2)**3/2;
const back=(x,s=1.7)=>x<=0?0:x>=1?1:1+(s+1)*(x-1)**3+s*(x-1)**2;
const bounce=x=>{const n=7.5625,d=2.75;if(x<1/d)return n*x*x;if(x<2/d)return n*(x-=1.5/d)*x+.75;if(x<2.5/d)return n*(x-=2.25/d)*x+.9375;return n*(x-=2.625/d)*x+.984375;};
const rnd=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x);};

let c;
const at=(x,y,s,f,r=0)=>{ if(s<=0.001)return; c.save();c.translate(x,y);if(r)c.rotate(r);c.scale(s,s);f();c.restore(); };
const alpha=(a,f)=>{ if(a<=0)return; c.save();c.globalAlpha*=a;f();c.restore(); };
const rr=(x,y,w,h,r,col)=>{c.beginPath();c.roundRect(x,y,w,h,r);if(col){c.fillStyle=col;c.fill();}};
const circ=(x,y,r,col)=>{c.beginPath();c.arc(x,y,Math.max(0,r),0,7);if(col){c.fillStyle=col;c.fill();}};
const setF=(size,w=700)=>{c.font=`${w} ${size}px ${C.font}`;c.letterSpacing=(size>60?-size*.010:0)+'px';};
function txt(s,x,y,size,col,{align='center',w=700,max=0}={}){
  setF(size,w); if(max){const m=c.measureText(s).width; if(m>max){size*=max/m;setF(size,w);}}
  c.textAlign=align;c.textBaseline='alphabetic';c.fillStyle=col;c.fillText(s,x,y+size*.36); return c.measureText(s).width;
}
// Headline: words rise in one by one, leave together. *x* gets a marker stroke.
function headline(t,str,x,y,size,{tin,tout=99,align='left',dark=false,max=900}){
  if(t<tin||t>tout+.35)return;
  const lines=fill(str).split('|').map(l=>{ let on=false; return l.split(' ').map(w=>{
    const st=w.startsWith('*'); if(st){on=true;w=w.slice(1);} const h=on; const m=w.match(/^(.*)\*(\W*)$/); let tail='';
    if(m){w=m[1];tail=m[2];on=false;} return {w,h,tail};});});
  const measure=()=>{setF(size);return lines.map(l=>{const sp=size*.25;let X=0;l.forEach(o=>{o.x=X;o.wd=c.measureText(o.w).width;X+=o.wd+(o.tail?c.measureText(o.tail).width:0)+sp;});return X-sp;});};
  let ws=measure();const mw=Math.max(...ws); if(mw>max){size*=max/mw;ws=measure();}
  const q=inn(P01(t,tout,tout+.3)); let n=0;
  lines.forEach((l,li)=>{const x0=align==='center'?x-ws[li]/2:x, by=y+li*size*1.14;
    l.forEach(o=>{const k=out(P01(t,tin+n*.07,tin+n*.07+.42)); const mk=io(P01(t,tin+n*.07+.25,tin+n*.07+.65)); n++;
      alpha(k*(1-q),()=>{c.translate(0,(1-k)*size*.55-q*50);
        if(o.h&&!dark) rr(x0+o.x-size*.09,by-size*.47,(o.wd+size*.18)*mk,size*1.0,size*.18,Y);
        txt(o.w,x0+o.x,by,size,dark?(o.h?Y:P):G,{align:'left'});
        if(o.tail)txt(o.tail,x0+o.x+o.wd,by,size,dark?P:G,{align:'left'});});});});
}
function coin(x,y,r,label,s=1,rot=0){ at(x,y,s,()=>{
  circ(0,r*.09,r,Y_DARK);circ(0,0,r,Y);c.lineWidth=r*.07;c.strokeStyle=mix(Y,WHITE,.45);c.beginPath();c.arc(0,0,r*.8,0,7);c.stroke();
  if(label)txt(label,0,0,r*(label.length>2?.68:label.length>1?.84:1.02),G,{w:700});},rot);}

// ── icons (drawn in a 100x100 box centred on 0,0) ──
const icons={
  chai(){ rr(-22,-14,44,46,9,G);c.lineWidth=7;c.strokeStyle=G;c.beginPath();c.arc(24,6,11,-1.4,1.4);c.stroke();
    c.lineWidth=5;c.lineCap='round';[-9,9].forEach(x=>{c.beginPath();c.moveTo(x,-22);c.quadraticCurveTo(x+7,-29,x,-36);c.stroke();});},
  auto(){ c.fillStyle=G;c.beginPath();c.moveTo(-34,20);c.lineTo(-34,-8);c.quadraticCurveTo(-32,-30,-10,-30);c.lineTo(10,-30);c.quadraticCurveTo(20,-28,26,-4);c.lineTo(36,4);c.lineTo(36,20);c.closePath();c.fill();
    c.fillStyle=Y_SOFT;c.beginPath();c.moveTo(-2,-20);c.lineTo(8,-20);c.quadraticCurveTo(13,-18,17,-3);c.lineTo(-2,-3);c.closePath();c.fill();rr(-26,-20,17,17,3,Y_SOFT);
    [-19,22].forEach(x=>{circ(x,23,12,Y_SOFT);circ(x,23,9,G);});},
  lunch(){ c.fillStyle=G;c.beginPath();c.arc(0,2,34,0,Math.PI);c.closePath();c.fill();rr(-13,34,26,6,3,G);rr(-39,-3,78,9,4.5,G);
    c.lineWidth=5;c.lineCap='round';c.strokeStyle=G;[-14,0,14].forEach(x=>{c.beginPath();c.moveTo(x,-13);c.quadraticCurveTo(x+7,-21,x,-29);c.stroke();});},
  snack(){ c.fillStyle=G;c.beginPath();c.moveTo(0,-34);c.quadraticCurveTo(8,-32,34,18);c.quadraticCurveTo(38,29,26,30);c.lineTo(-26,30);c.quadraticCurveTo(-38,29,-34,18);c.quadraticCurveTo(-8,-32,0,-34);c.fill();
    [[0,-8],[-13,14],[12,12]].forEach(p=>circ(p[0],p[1],4.5,Y_SOFT));},
  bag(){ c.lineWidth=6;c.strokeStyle=G;c.beginPath();c.arc(0,-13,14,Math.PI,0);c.stroke();c.fillStyle=G;c.beginPath();c.moveTo(-28,-13);c.lineTo(28,-13);c.lineTo(33,34);c.lineTo(-33,34);c.closePath();c.fill();},
  trip(){ c.lineWidth=6;c.strokeStyle=G;c.beginPath();c.roundRect(-13,-33,26,18,5);c.stroke();rr(-36,-20,72,50,10,G);c.fillStyle=Y;c.fillRect(-20,-20,7,50);c.fillRect(13,-20,7,50);},
};
const icon=(n,x,y,s)=>at(x,y,s,icons[n]||icons.bag);

// payment card, 600x140, centred on 0,0
function card(p,{amount=true}={}){
  rr(-300,-62,600,140,34,mix(P,G,.20)); rr(-300,-70,600,140,34,WHITE);
  circ(-228,0,46,Y_SOFT); icon(p.icon,-228,0,.66);
  txt(p.name,-160,-17,46,G,{align:'left',max:230}); txt(p.time,-160,30,30,G_TEXT2,{align:'left',w:500});
  if(amount) txt('−'+rs(p.amount),268,0,60,G,{align:'right'});
}
const cardPos=i=>[1400,222+i*160];
const LAND=[0.625,1.25,1.875,2.5,3.125];

// ── scene 1: money disappears ──
function scene1(t){
  const ex=inn(P01(t,7.0,7.75));
  // backdrop circle
  circ(1400,560,lerp(560,0,ex)*back(P01(t,-.5,.35),1),G_SOFT);
  headline(t,T.problem1,140,270,124,{tin:-.25,tout:3.75,max:880});
  headline(t,T.problem2,140,270,140,{tin:4.1,tout:7.0,max:880});
  // balance
  alpha(1-ex,()=>{ c.translate(-ex*200,0);
    let bal=C.startBalance, frac; LAND.forEach((l,i)=>{bal-=pays[i].amount*out(P01(t,l-.28,l+.12));}); frac=cl(bal/C.startBalance);
    let kick=0; LAND.forEach(l=>{const d=t-l+.2;if(d>0&&d<.3)kick=Math.sin(d/.3*Math.PI);});
    txt(fill(T.balance),140,610,46,G_TEXT2,{align:'left',w:600});
    c.save();c.translate(140,725);c.scale(1-.05*kick,1-.05*kick);txt(rs(bal),0,0,170,G,{align:'left'});c.restore();
    rr(140,850,760,40,20,G_MID); rr(140,850,Math.max(40,760*frac),40,20,Y);
  });
  // phone
  const py=lerp(0,1150,ex)+Math.sin(t*1.3)*5;
  at(1400,560+py,1,()=>{ rr(-245,-490,490,980,70,G_DARK);rr(-225,-470,450,940,52,mix(P,G,.30));rr(-60,-450,120,26,13,G_DARK);});
  // coins that leave the balance and become payments
  pays.forEach((p,i)=>{ const [x,y]=cardPos(i),k=P01(t,LAND[i]-.5,LAND[i]); if(k>0&&k<1){const e=io(k);
    let b=C.startBalance;for(let j=0;j<i;j++)b-=pays[j].amount; const sx=140+760*cl(b/C.startBalance)-20;
    coin(lerp(sx,x-228,out(k)),lerp(870,y,k*k*(3-2*k)),40,'₹',back(P01(k,0,.25)));}});
  pays.forEach((p,i)=>{ if(i===hi&&t>7.05)return; const [x,y]=cardPos(i),k=P01(t,LAND[i]-.06,LAND[i]+.34);
    const o=inn(P01(t,7.0+i*.05,7.5+i*.05));
    at(x+o*900,y+Math.sin(t*1.3)*5,back(k,1.4),()=>card(p),o*.25);});
}

// ── scene 2: how it works ──
const r0=up(hero.amount)-STEP, have=hero.amount-r0, need=spare(hero.amount);
const SLOT=134, slotX=i=>960+(i-(STEP-1)/2)*SLOT, SY=778;
const TICK0=10.9375, TICK=.3125, TICKSTEP=TICK*8/Math.max(1,need), tickT=j=>TICK0+j*TICKSTEP;
const JX=1400, MOUTH=300;
function scene2(t){
  if(t>7.05) {
    headline(t,T.how1,960,205,112,{tin:7.6,tout:9.75,align:'center',max:1640});
    headline(t,T.how2,960,205,112,{tin:10.05,tout:13.4,align:'center',max:1640});
    headline(t,T.how3,960,205,112,{tin:13.75,align:'center',max:1640});
    const m=io(P01(t,7.05,7.8)), [cx,cy]=cardPos(hi), x=lerp(cx,960,m), y=lerp(cy,590,m), s=lerp(1,1.9,m);
    const g=io(P01(t,9.85,10.45));
    if(g<1) alpha(1-P01(g,.25,.8),()=>at(x,y,s*(1-.25*g),()=>card(hero,{amount:false})));
    // paid badge
    const b=back(P01(t,8.5,8.85))*(1-out(P01(t,9.75,9.95)));
    at(960,800,b,()=>{setF(48);const w=c.measureText(T.paid).width+150;rr(-w/2,-44,w,88,44,G);circ(-w/2+48,0,26,Y);
      c.strokeStyle=G;c.lineWidth=7;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(-w/2+37,0);c.lineTo(-w/2+45,9);c.lineTo(-w/2+60,-9);c.stroke();txt(T.paid,-w/2+92,0,48,P,{align:'left'});});
    // amount: travels from the card to the centre, then counts up
    const gone=inn(P01(t,13.5,13.85));
    if(gone<1){ setF(60*s);const wide=c.measureText(rs(hero.amount)).width; const ax=lerp(x+268*s-wide/2,960,g), ay=lerp(y,500,g), size=lerp(60*s,290,g);
      let v=hero.amount,pop=0; for(let j=0;j<need;j++){const l=tickT(j);if(t>=l){v++;const d=t-l;pop=d<.22?Math.sin(d/.22*Math.PI):0;}}
      const fin=t>tickT(need-1)?Math.sin(P01(t,tickT(need-1),tickT(need-1)+.45)*Math.PI)*.10:0;
      at(ax,ay,(1+pop*.045+fin)*(1-gone),()=>txt(rs(v),0,0,size,G)); }
    // ten slots: already paid (green) + spare change (yellow)
    if(t>10.1&&t<14.7){ const q=io(P01(t,13.6,14.25));
      for(let i=0;i<STEP;i++){const k=back(P01(t,10.2+i*.04,10.55+i*.04)),fade=1-P01(t,13.5,13.8);
        alpha(fade,()=>at(slotX(i),SY,k,()=>{ if(i<have){circ(0,0,54,G);c.strokeStyle=Y;c.lineWidth=8;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(-18,1);c.lineTo(-5,15);c.lineTo(20,-14);c.stroke();}
          else{circ(0,0,54,G_SOFT);c.setLineDash([13,10.05]);c.lineWidth=5;c.strokeStyle=mix(P,G,.5);c.beginPath();c.arc(0,0,52,0,Math.PI*2);c.stroke();c.setLineDash([]);}}));}
      alpha(P01(t,10.6,10.9)*(1-P01(t,13.4,13.6)),()=>{txt(rs(r0),slotX(0),SY+120,52,G);txt(rs(r0+STEP),slotX(STEP-1),SY+120,52,G);
        rr(slotX(0)+85,SY+116,slotX(STEP-1)-slotX(0)-170,6,3,G_MID);});
      if(q<1) for(let j=0;j<need;j++){const k=P01(t,tickT(j)-.18,tickT(j)+.32); if(k<=0)continue;
        const yy=SY-230*(1-bounce(k)); const X=lerp(slotX(have+j),1330,q),Yy=lerp(yy,600,q)-Math.sin(q*Math.PI)*60;
        alpha(P01(k,0,.2),()=>coin(X,Yy,54,'₹1'));}
    }
    // split: 72 to lunch, 8 to savings
    const l=back(P01(t,13.85,14.3),1.2);
    at(610,600,1.2*l,()=>{card(hero,{amount:false});txt(rs(hero.amount),268,0,72,G,{align:'right'});});
    alpha(P01(t,14.4,14.7),()=>{txt(T.toShop,610,770,52,G,{w:600,max:620});txt(T.toSavings,1330,830,52,G,{w:600,max:620});});
    at(1060,600,back(P01(t,14.1,14.45)),()=>{rr(-34,-7,68,14,7,G);rr(-7,-34,14,68,7,G);});
  }
}
// The ₹8 coin: born from the ten slots, falls into the jar in scene 3
const DROP=17.5;
function heroCoin(t){ if(t<14.08||t>=DROP)return;
  const born=back(P01(t,14.08,14.55),2.2), hop=P01(t,16.1,16.55), f=P01(t,16.55,DROP);
  const x=lerp(1330,JX,io(P01(t,16.1,17.2))); let y=600-Math.sin(hop*Math.PI/2)*110; y=lerp(y,MOUTH+40,f*f*(1.2-.2*f)*1); 
  const r=lerp(160,40,io(P01(t,16.2,17.4)));
  if(t<16.1){const pul=Math.sin((t-14.6)*5)*.012;coin(x,y,r,rs(need),born*(1+(t>14.6?pul:0)));}
  else coin(x,y,r,rs(need),1,io(P01(t,16.1,17.4))*Math.PI*2);
}

// ── scene 3: the goal fills up ──
const J={l:JX-290,r:JX+290,t:330,b:985}, R=42;
const slots=[];for(let row=0;row<8;row++){const n=row%2?6:5,ord=[...Array(n).keys()].sort((a,b)=>rnd(row*9+a)-rnd(row*9+b));
  ord.forEach(i=>slots.push([JX+(i-(n-1)/2)*88+(rnd(row*31+i)-.5)*3,J.b-18-R-row*75]));}
const others=pays.map((p,i)=>i).filter(i=>i!==hi);
const ADD=i=>18.125+i*.3125+.55, RUN0=20.3125, RUN1=23.125;     // landing times
const land=i=>i===0?DROP+.21:i<=4?ADD(i-1):RUN0+.25+(i-5)/(slots.length-6)*(RUN1-RUN0-.25);
const runK=t=>{const k=P01(t,RUN0,RUN1);return k;};
function jar(t){
  const j=Math.sin(P01(t,RUN1,RUN1+.45)*Math.PI), sq=t>DROP+.21?Math.sin(P01(t,DROP+.21,DROP+.6)*Math.PI)*.02:0;
  c.save();c.translate(JX,J.b-j*34);c.scale(1+sq-j*.025,1-sq+j*.03);c.translate(-JX,-J.b);
  const path=()=>{c.beginPath();c.moveTo(JX-220,270);c.lineTo(JX-220,300);c.bezierCurveTo(JX-220,335,J.l,345,J.l,430);c.lineTo(J.l,J.b-90);c.quadraticCurveTo(J.l,J.b,J.l+90,J.b);
    c.lineTo(J.r-90,J.b);c.quadraticCurveTo(J.r,J.b,J.r,J.b-90);c.lineTo(J.r,430);c.bezierCurveTo(J.r,345,JX+220,335,JX+220,300);c.lineTo(JX+220,270);};
  path();c.fillStyle=mix(G,WHITE,.13);c.fill();
  slots.forEach(([x,y],i)=>{const L=land(i),k=P01(t,L-.21,L+.37);if(k<=0||t<DROP&&i===0)return;
    const y0=i===0?MOUTH+40:-60, kk=i===0?P01(t,DROP,L+.37):k; if(i>0&&i<=4&&t<L-.30)return;
    const start=i>0&&i<=4?MOUTH:y0; const q=i>0&&i<=4?P01(t,L-.30,L+.53):kk;
    const xx=lerp(i===0?JX:lerp(JX,x,.55),x,out(q)); coin(xx,lerp(start,y,bounce(q)),R,i===0?rs(need):i<=4?rs(spare(pays[others[i-1]].amount)):'₹');});
  path();c.lineWidth=12;c.lineJoin='round';c.strokeStyle=P;c.stroke(); rr(JX-250,248,500,34,17,P);
  c.lineCap='round';c.lineWidth=12;c.strokeStyle='rgba(255,255,255,.35)';c.beginPath();c.moveTo(J.l+38,450);c.lineTo(J.l+38,640);c.stroke();
  // label
  const lb=back(P01(t,17.9,18.3)); at(JX,735,lb,()=>{setF(48);const w=Math.min(500,c.measureText(C.goalName).width+150);rr(-w/2,-52,w,112,30,G_DARK);rr(-w/2,-58,w,112,30,P);icon('trip',-w/2+64,-2,.72);txt(C.goalName,-w/2+112,-2,48,G,{align:'left',max:w-140});});
  c.restore();
}
function scene3(t){
  // sunburst when the goal is reached
  const sb=out(P01(t,RUN1,RUN1+.6)); if(sb>0){c.save();c.beginPath();c.rect(0,0,W,H);c.clip();c.translate(JX,620);c.rotate(t*.12);c.fillStyle=G_LITE;for(let i=0;i<14;i++){c.rotate(Math.PI/7);c.beginPath();c.moveTo(0,0);c.lineTo(1700*sb,-190*sb);c.lineTo(1700*sb,190*sb);c.closePath();c.fill();}c.restore();}
  else circ(JX,620,520,mix(G,WHITE,.05));
  rr(JX-330,J.b-4,660,26,13,G_DARK);
  jar(t);
  headline(t,T.result1,140,240,124,{tin:17.6,tout:19.85,dark:true,max:860});
  headline(t,T.result2,140,240,124,{tin:20.15,tout:22.85,dark:true,max:860});
  headline(t,T.result3.replace(/([^|]+)$/,'*$1*'),140,240,150,{tin:RUN1,dark:true,max:860});
  // other payments give up their spare change
  others.forEach((p,i)=>{const s=ADD(i)-1.15,k=back(P01(t,s,s+.35),1.3),o=inn(P01(t,19.6+i*.03,19.9+i*.03));
    const x=140+195+(i%2)*415,y=540+Math.floor(i/2)*130;
    at(x-o*300,y,k,()=>alpha(1-o,()=>{rr(-195,-52,390,104,30,G_DARK);circ(-138,0,36,Y_SOFT);icon(pays[p].icon,-138,0,.5);
      txt(pays[p].name,-88,0,36,P,{align:'left',w:600,max:150});txt('+'+rs(spare(pays[p].amount)),172,0,46,Y,{align:'right'});}));
    const fk=P01(t,ADD(i)-.92,ADD(i)-.30); if(fk>0&&fk<1){ // out past the text, then up and over the rim
      const u=P01(fk,.28,1),v=1-u,q=P01(fk,0,.28),bx=v*v*(1+2*u)*1045+u*u*(3-2*u)*JX,by=v**3*y+3*v*v*u*60+3*v*u*u*40+u**3*MOUTH;coin(u>0?bx:lerp(x+150,1045,q),by,R,rs(spare(pays[p].amount)));}});
  // counter
  let saved=t>=land(0)?need:0; others.forEach((p,i)=>{if(t>=ADD(i))saved+=spare(pays[p].amount);});
  const rk=runK(t), day=t<RUN0?1:Math.max(1,Math.round(lerp(1,C.days,rk))); if(t>=RUN0)saved=daily*day;
  const m=io(P01(t,19.95,20.4));
  alpha(P01(t,17.8,18.1),()=>{
    const cy=lerp(845,640,m);
    const wd=txt(rs(saved),140,cy,lerp(130,190,m),Y,{align:'left'});
    alpha(1-P01(m,0,.3),()=>txt(T.savedToday,140+wd+30,cy+16,54,P,{align:'left',w:600}));
    alpha(P01(m,.6,1),()=>{ txt(fill(T.ofGoal),140,780,56,P,{align:'left',w:600});
      txt(`${T.day} ${day}`,900,780,56,P,{align:'right',w:700});
      rr(140,850,760,44,22,G_DARK);rr(140,850,Math.max(44,760*cl(saved/goal)),44,22,Y);});
    alpha(.8,()=>txt(T.smallPrint,140,985,32,P,{align:'left',w:500}));
  });
  // confetti
  if(t>RUN1) for(let i=0;i<70;i++){const d=t-RUN1-rnd(i)*.12;if(d<0)continue;const a=-Math.PI/2+(rnd(i+100)-.5)*2.3,v=900+rnd(i+200)*900;
    const x=JX+Math.cos(a)*v*(1-Math.exp(-d*1.7))/1.7,y=290+Math.sin(a)*v*(1-Math.exp(-d*1.7))/1.7+d*d*330;
    c.save();c.translate(x,y);c.rotate(d*(rnd(i+300)-.5)*14);c.scale(1,Math.cos(d*7+i));const z=14+rnd(i+400)*12;rr(-z/2,-z,z,z*1.7,5,[Y,P,mix(G,P,.55)][i%3]);c.restore();}
}

// ── scene 4: end card ──
function scene4(t){ const s=24.55; if(t<s)return; const k=io(P01(t,s,s+.75));
  c.save();if(k<1){c.beginPath();c.arc(JX,600,1750*k,0,7);c.clip();} c.fillStyle=P;c.fillRect(0,0,W,H);
  // ground + coin stacks
  const g=out(P01(t,24.8,25.5)); c.save();c.translate(0,(1-g)*260);
  c.fillStyle=G;c.beginPath();c.moveTo(0,H);c.lineTo(0,985);c.quadraticCurveTo(960,905,W,985);c.lineTo(W,H);c.fill();c.restore();
  const stack=(x,base,n,d)=>{for(let i=0;i<n;i++){const kk=P01(t,25.4+d+i*.09,25.85+d+i*.09);if(kk>0){const y=base-i*36-(1-bounce(kk))*240;alpha(P01(kk,0,.15),()=>{rr(x-85,y-30,170,34,12,Y_DARK);rr(x-85,y-34,170,30,12,Y);for(let q=-2;q<3;q++)rr(x+q*28-3,y-28,6,18,3,Y_DARK);});}}};
  stack(150,978,3,0);stack(345,958,5,.1);stack(1575,958,6,.15);stack(1770,978,4,.05);
  const dk=P01(t,24.85,25.4); if(dk>0)coin(960,190-(1-bounce(dk))*420,88,'₹',1+Math.sin(P01(t,27.5,27.9)*Math.PI)*.06);
  headline(t,T.end1,960,400,176,{tin:24.95,align:'center',max:1600});
  headline(t,T.end2,960,565,112,{tin:25.3,align:'center',max:1600});
  const bk=back(P01(t,26.1,26.55),1.6), press=Math.sin(P01(t,27.5,27.8)*Math.PI), idle=t>28.1?Math.sin((t-28.1)*Math.PI*1.6)*.012:0;
  at(960,760,bk*(1-press*.06+idle),()=>{setF(66);const w=Math.max(560,c.measureText(T.button).width+150);
    const rp=P01(t,27.62,28.3);if(rp>0&&rp<1)alpha(1-rp,()=>{c.lineWidth=8;c.strokeStyle=Y;c.beginPath();c.roundRect(-w/2-rp*50,-70-rp*50,w+rp*100,140+rp*100,70+rp*50);c.stroke();});
    rr(-w/2,-60,w,140,70,Y_DARK);rr(-w/2,-70+press*8,w,140,70,Y);txt(T.button,0,press*8,66,G);});
  if(T.url)alpha(P01(t,26.6,26.9),()=>txt(T.url,960,890,48,G,{w:600,max:1000}));
  c.restore();
}

window.DURATION=DURATION;
window.drawFrame=(ctx,t)=>{ c=ctx;c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.fillStyle=P;c.fillRect(0,0,W,H);
  const cam=io(P01(t,16.45,17.6))*(H+90);
  if(t<17.7){c.save();c.translate(0,-cam);scene1Or2(t);c.restore();}
  if(cam>0&&t<25.4){c.save();c.translate(0,H+90-cam);c.fillStyle=G;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(960,-170,W,0);c.lineTo(W,H+1);c.lineTo(0,H+1);c.fill();scene3(t);c.restore();}
  heroCoin(t); scene4(t); };
function scene1Or2(t){ if(t>7.2)circ(960,600,470*out(P01(t,7.2,7.9))*(1-io(P01(t,9.8,10.4))),G_SOFT); if(t<7.9)scene1(t); scene2(t); }
})();
