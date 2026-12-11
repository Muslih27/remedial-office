const CFG={KKM:86,DETIK:30,JUMLAH:20};
// [soal, [benar, salah1, salah2, salah3], topik]
const BANK=[
["Tab yang berisi tombol Bold, Italic, dan Underline adalah…",["Home","Insert","View","Review"],"Antarmuka & Format Teks"],
["Pintasan keyboard untuk menebalkan teks (Bold) adalah…",["Ctrl + B","Ctrl + I","Ctrl + U","Ctrl + P"],"Antarmuka & Format Teks"],
["Agar teks paragraf rata kiri dan kanan, gunakan perataan…",["Justify","Left","Center","Right"],"Format Paragraf"],
["Mengatur jarak antar baris dalam paragraf disebut…",["Line spacing","Margin","Indent saja","Wrap text"],"Format Paragraf"],
["Untuk daftar langkah kerja yang berurutan, sebaiknya memakai…",["Numbering","Bullets","Shapes","Header"],"Bullet & Numbering"],
["Fitur Styles (mis. Heading 1) berguna untuk…",["Menyeragamkan format judul dan teks dengan cepat","Menghitung jumlah halaman","Menggabungkan surat","Menyisipkan tabel otomatis"],"Styles Dasar"],
["Menu untuk membuat tabel baru di Word adalah…",["Insert > Table","Home > Font","Layout > Margins","View > Zoom"],"Tabel"],
["Menggabungkan beberapa sel tabel menjadi satu memakai…",["Merge Cells","Split Cells","AutoFit","Sort"],"Tabel"],
["Agar gambar bisa digeser bebas di antara teks, atur…",["Wrap Text","Spell Check","Word Count","Track Changes"],"Gambar, Shapes, SmartArt"],
["SmartArt paling tepat dipakai untuk membuat…",["Diagram alur atau struktur organisasi","Perhitungan nilai","Surat massal","Nomor halaman"],"Gambar, Shapes, SmartArt"],
["Nomor halaman otomatis disisipkan lewat…",["Insert > Page Number","Home > Bullets","Review > Comment","Mailings > Start"],"Header, Footer & Margin"],
["Mengubah batas tepi kertas (atas, bawah, kiri, kanan) memakai…",["Layout > Margins","Layout > Columns","Layout > Breaks","Home > Indent"],"Header, Footer & Margin"],
["Syarat utama agar daftar isi otomatis bisa dibuat adalah…",["Judul bab memakai style Heading","Semua teks ditebalkan","Memakai tabel","Memakai SmartArt"],"Daftar Isi Otomatis"],
["Fitur Mail Merge ada di tab…",["Mailings","Home","Design","View"],"Mail Merge"],
["Pada Mail Merge, data nama penerima surat biasanya diambil dari…",["Data source (mis. Excel)","Header halaman","Style Heading","Ruler"],"Mail Merge"],
["Alamat sel di perpotongan kolom C dan baris 5 ditulis…",["C5","5C","C-5","CC5"],"Excel: Antarmuka & Sel"],
["Setiap rumus di Excel harus diawali tanda…",["=","#","@","&"],"Excel: Formula"],
["Fungsi untuk menjumlahkan sel A1 sampai A10 adalah…",["=SUM(A1:A10)","=TOTAL(A1:A10)","=ADD(A1,A10)","=PLUS(A1:A10)"],"Excel: Fungsi Statistik"],
["Fungsi untuk mencari nilai tertinggi dari B2:B20 adalah…",["=MAX(B2:B20)","=MIN(B2:B20)","=AVERAGE(B2:B20)","=COUNT(B2:B20)"],"Excel: Fungsi Statistik"],
["Rumus =A2*$B$1 disalin ke bawah. Bagian yang TIDAK berubah adalah…",["$B$1","A2","Keduanya","Tidak ada"],"Excel: Referensi Absolut"],
["Fungsi untuk menghitung rata-rata C1:C8 adalah…",["=AVERAGE(C1:C8)","=MEAN(C1:C8)","=AVG(C1:C8)","=MID(C1:C8)"],"Excel: Fungsi Statistik"],
["Tombol keyboard untuk mengubah referensi menjadi absolut ($) saat mengedit rumus adalah…",["F4","F2","F5","F12"],"Excel: Referensi Absolut"]];
const $=id=>document.getElementById(id),L=a=>[...a];
const sh=a=>{a=L(a);for(let k=a.length-1;k>0;k--){const j=Math.random()*(k+1)|0;[a[k],a[j]]=[a[j],a[k]]}return a};
const esc=s=>String(s).replace(/[&<>"]/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[m]));
let vt,Q,i,ok,combo,ans,lock,tl,pos,bots,raf,last,name,kls,mute=false,AC;
$("nq").textContent=CFG.JUMLAH;$("ns").textContent=CFG.DETIK;$("nk").textContent=CFG.KKM;
$("tp").innerHTML=[...new Set(BANK.map(b=>b[2]))].map(t=>"<span>"+esc(t)+"</span>").join("");
function go(id){["home","game","end","rekap"].forEach(x=>$(x).classList.toggle("hide",x!=id));window.scrollTo(0,0)}
function beep(f,d=.12,t="sine"){if(mute)return;try{AC=AC||new AudioContext();const o=AC.createOscillator(),g=AC.createGain();o.type=t;o.frequency.value=f;g.gain.value=.08;o.connect(g);g.connect(AC.destination);o.start();g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+d);o.stop(AC.currentTime+d)}catch(e){}}
$("snd").onclick=()=>{mute=!mute;$("snd").textContent=mute?"🔇":"🔊"};
$("f").onsubmit=e=>{e.preventDefault();name=$("nm").value.trim();kls=$("kl").value;start()};
$("again").onclick=()=>go("home");
function start(){
 Q=sh(BANK).slice(0,CFG.JUMLAH).map(b=>({q:b[0],t:b[2],a:sh(b[1]),c:b[1][0]}));
 vt=/TBSM/.test(kls)?"motor":"mobil";i=0;ok=0;combo=0;ans=[];pos=0;
 bots=[["BOT A","#f59e0b",.0040],["BOT B","#a855f7",.0045],["BOT C","#10b981",.0050]].map(b=>({n:b[0],c:b[1],p:0,v:b[2]*(.9+Math.random()*.2)}));
 go("game");beep(520);last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(loop);nextQ();
}
function nextQ(){
 if(i>=Q.length)return finish();
 lock=false;tl=CFG.DETIK;const x=Q[i];
 $("no").textContent=(i+1)+"/"+Q.length;$("ok").textContent=ok;$("cb").textContent="🔥"+combo;
 $("tg").textContent=x.t;$("q").textContent=x.q;$("op").innerHTML="";
 x.a.forEach((o,k)=>{const b=document.createElement("button");b.className="opt";b.innerHTML="<i>"+"ABCD"[k]+"</i><span>"+esc(o)+"</span>";b.onclick=()=>pick(b,o);$("op").appendChild(b)});
}
function pick(b,o){
 if(lock)return;lock=true;const x=Q[i],r=o===x.c;
 ans.push({q:x.q,y:o,c:x.c,r});
 [...$("op").children].forEach(e=>{e.disabled=true;if(e.lastChild.textContent===x.c)e.classList.add("ok")});
 if(r){ok++;combo++;beep(660);setTimeout(()=>beep(880),90)}else{combo=0;if(b)b.classList.add("no");beep(180,.3,"sawtooth")}
 $("ok").textContent=ok;$("cb").textContent="🔥"+combo;
 setTimeout(()=>{i++;nextQ()},r?750:1600);
}
function rankNow(){const me=ok/Q.length;return 1+bots.filter(b=>b.p>pos+.001).length}
function loop(t){
 const d=Math.min((t-last)/1000,.1);last=t;
 if(i<Q.length){bots.forEach(b=>b.p=Math.min(1,b.p+b.v*d));
  if(!lock){tl-=d;const f=Math.max(0,tl/CFG.DETIK);$("tb").style.width=f*100+"%";$("tb").style.backgroundPosition=(1-f)*100+"% 0";if(tl<=0)pick(null,"(waktu habis)")}}
 pos+=(ok/Q.length-pos)*Math.min(1,d*4);$("ps").textContent=rankNow();
 draw(t);raf=requestAnimationFrame(loop);
}
function ln(g,a,b,c,d,w,col){g.lineCap="round";g.strokeStyle="#000";g.lineWidth=w+3;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke();g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(a,b);g.lineTo(c,d);g.stroke()}
function wheel(g,x,y,r,t){g.fillStyle="#111";g.strokeStyle="#fff";g.lineWidth=2;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.stroke();g.fillStyle="#e5e7eb";g.beginPath();g.arc(x,y,r*.5,0,7);g.fill();g.strokeStyle="#111";g.lineWidth=2;for(let k=0;k<3;k++){const a=t/60+k*2.09;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*r*.5,y+Math.sin(a)*r*.5);g.stroke()}}
function car(g,x,y,vs,col,t){const w=vs*1.9,h=vs*.5;g.save();g.translate(x,y);
 g.fillStyle="rgba(0,0,0,.45)";g.beginPath();g.ellipse(w/2,h*.62,w*.55,h*.18,0,0,7);g.fill();
 g.lineWidth=2.5;g.strokeStyle="#000";g.fillStyle=col;
 g.beginPath();g.moveTo(w*.26,-h*.45);g.lineTo(w*.4,-h*1.1);g.lineTo(w*.7,-h*1.1);g.lineTo(w*.84,-h*.45);g.closePath();g.fill();g.stroke();
 g.fillStyle="#bae6fd";g.beginPath();g.moveTo(w*.32,-h*.5);g.lineTo(w*.43,-h*.98);g.lineTo(w*.67,-h*.98);g.lineTo(w*.78,-h*.5);g.closePath();g.fill();g.stroke();
 g.fillStyle=col;g.beginPath();g.roundRect(0,-h*.55,w,h*.95,h*.3);g.fill();g.stroke();
 g.fillStyle="#fff";g.fillRect(w*.08,-h*.12,w*.84,h*.12);
 g.fillStyle="#fde047";g.fillRect(w*.93,-h*.4,w*.07,h*.22);g.fillStyle="#ef4444";g.fillRect(0,-h*.4,w*.05,h*.2);
 wheel(g,w*.23,h*.42,h*.42,t);wheel(g,w*.77,h*.42,h*.42,t);g.restore()}
function motor(g,x,y,vs,col,t){const w=vs*1.5,r=vs*.28;g.save();g.translate(x,y);
 g.fillStyle="rgba(0,0,0,.45)";g.beginPath();g.ellipse(w/2,r,w*.55,r*.35,0,0,7);g.fill();
 const rx=w*.2,fx2=w*.82;
 ln(g,rx,0,w*.5,-r*.9,vs*.1,"#9ca3af");ln(g,w*.5,-r*.9,fx2,0,vs*.1,"#9ca3af");ln(g,fx2,0,w*.76,-r*1.6,vs*.08,"#d1d5db");
 ln(g,w*.3,-r*1.1,w*.62,-r*1.1,vs*.2,col);
 ln(g,w*.42,-r*1.3,w*.56,-r*2.3,vs*.2,"#facc15");ln(g,w*.56,-r*2.2,w*.76,-r*1.6,vs*.08,"#facc15");
 g.fillStyle="#fff";g.strokeStyle="#000";g.lineWidth=2.5;g.beginPath();g.arc(w*.6,-r*2.85,vs*.15,0,7);g.fill();g.stroke();g.fillStyle="#111";g.fillRect(w*.62,-r*2.95,vs*.12,vs*.09);
 g.fillStyle="#fde047";g.fillRect(w*.9,-r*1.3,vs*.12,vs*.1);
 wheel(g,rx,0,r,t);wheel(g,fx2,0,r,t);g.restore()}
const CR=["#f43f5e","#22d3ee","#a3e635","#fb923c","#e879f9","#facc15"];
function draw(t){
 const c=$("cv"),dpr=Math.min(devicePixelRatio||1,2),W=c.clientWidth||600,H=Math.round(W<560?W*.8:W*.44);
 if(c.width!==Math.round(W*dpr)||c.height!==Math.round(H*dpr)){c.width=Math.round(W*dpr);c.height=Math.round(H*dpr);c.style.height=H+"px"}
 const g=c.getContext("2d");g.setTransform(dpr,0,0,dpr,0,0);
 const top=Math.round(H*.2),lh=(H-top-10)/4,small=W<560,L0=small?52:96,fx=W-(small?22:30),vs=Math.min(lh*.95,small?34:48),vl=vt=="mobil"?vs*1.9:vs*1.5;
 let s=g.createLinearGradient(0,0,0,top);s.addColorStop(0,"#0f172a");s.addColorStop(1,"#1e293b");g.fillStyle=s;g.fillRect(0,0,W,top);
 const step=small?16:20;for(let x=6,k=0;x<W;x+=step,k++){const b=Math.sin(t/180+k)*2.5,y=top-5+b;g.fillStyle=CR[k%6];g.beginPath();g.arc(x,y-top*.28,top*.1,0,7);g.fill();g.fillRect(x-top*.09,y-top*.2,top*.18,top*.3)}
 g.fillStyle="#fff";g.font="800 "+Math.max(10,top*.22)+"px 'Baloo 2',sans-serif";g.fillText("REMEDIAL OFFICE GP",10,top*.3);
 g.fillStyle="#475569";g.fillRect(0,top,W,5);
 const lanes=[{n:"KAMU",c:"#ef4444",p:pos},...bots];
 lanes.forEach((o,k)=>{const y=top+5+k*lh;g.fillStyle=k==0?"#3a3f4b":"#2b2f38";g.fillRect(0,y,W,lh);
  if(k<3){g.fillStyle="#f8fafc";for(let x=-(t/12%40);x<W;x+=40)g.fillRect(x,y+lh-2,22,3)}
  const nw=small?44:70;g.fillStyle="#000";g.fillRect(4,y+lh/2-10,nw,20);g.fillStyle=k?"#fff":"#fde047";g.font="800 "+(small?10:12)+"px Inter,sans-serif";g.fillText(o.n,8,y+lh/2+4)});
 g.fillStyle="#ef4444";g.fillRect(0,top+5+4*lh,W,5);
 for(let y=top+5,k=0;y<top+5+4*lh;y+=9,k++){g.fillStyle=k%2?"#fff":"#000";g.fillRect(fx,y,9,9);g.fillStyle=k%2?"#000":"#fff";g.fillRect(fx+9,y,9,9)}
 lanes.forEach((o,k)=>{const x=L0+o.p*(fx-L0-vl-4),cy=top+5+k*lh+lh/2,by=Math.sin(t/70+k*2)*1.2;
  if(vt=="mobil")car(g,x,cy-vs*.1+by,vs,o.c,t);else motor(g,x,cy+vs*.2+by,vs,o.c,t);
  if(k==0){g.fillStyle="#fde047";g.strokeStyle="#000";g.lineWidth=3;g.font="800 "+(small?10:12)+"px Inter,sans-serif";const tx=x+vl*.3,ty=cy-lh*.5-1;g.strokeText("▼ KAMU",tx,Math.max(ty,top+16));g.fillText("▼ KAMU",tx,Math.max(ty,top+16))}});
}
function finish(){
 cancelAnimationFrame(raf);
 const nl=Math.round(ok/Q.length*100),rk=1+bots.filter(b=>b.p>ok/Q.length+.001).length,lulus=nl>=CFG.KKM;
 go("end");$("medal").textContent=["","🥇","🥈","🥉","🏁"][rk];
 $("who").textContent=name+" · "+kls+" · peringkat "+rk+" dari 4";
 const r=$("ring");r.style.setProperty("--c",lulus?"var(--ok)":"var(--no)");
 let n=0;const iv=setInterval(()=>{n=Math.min(nl,n+2);$("nl").textContent=n;r.style.setProperty("--v",n);if(n>=nl)clearInterval(iv)},18);
 $("st").textContent=lulus?"🎉 TUNTAS! Remedial berhasil":"💪 Belum tuntas, ayo coba lagi!";
 $("ds").textContent="Benar "+ok+" dari "+Q.length+" soal · KKM "+CFG.KKM;
 $("msg").textContent="";
 $("rv").innerHTML=ans.map((a,k)=>"<div class='r'>"+(a.r?"✅":"❌")+" <b>"+(k+1)+".</b> "+esc(a.q)+(a.r?"":"<br><span class='mu'>Jawabanmu: "+esc(a.y)+" · Benar: <b>"+esc(a.c)+"</b></span>")+"</div>").join("");
 const h=JSON.parse(localStorage.getItem("rem_hasil")||"[]");h.push({t:new Date().toLocaleString("id-ID"),n:name,k:kls,s:nl,l:lulus?"Tuntas":"Belum tuntas"});
 try{localStorage.setItem("rem_hasil",JSON.stringify(h))}catch(e){}
 beep(523);setTimeout(()=>beep(659),130);setTimeout(()=>beep(784),260);
 if(lulus||rk<=2)confetti();
}
$("cp").onclick=()=>{const t="Hasil Remedial Office\nNama: "+name+"\nKelas: "+kls+"\nNilai: "+$("nl").textContent+" ("+ok+"/"+Q.length+" benar)";
 (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>$("msg").textContent="✅ Hasil tersalin, kirim ke guru.").catch(()=>$("msg").innerHTML=esc(t).replace(/\n/g,"<br>"))};
function rekap(){const h=JSON.parse(localStorage.getItem("rem_hasil")||"[]");
 $("tb2").innerHTML=h.slice().reverse().map(r=>"<tr><td>"+esc(r.t)+"</td><td>"+esc(r.n)+"</td><td>"+esc(r.k)+"</td><td><b>"+r.s+"</b></td><td>"+r.l+"</td></tr>").join("")||"<tr><td colspan=5>Belum ada data.</td></tr>";go("rekap")}
$("rk").onclick=rekap;$("bk").onclick=()=>go("home");
$("clr").onclick=()=>{if(confirm("Hapus semua rekap di perangkat ini?")){localStorage.removeItem("rem_hasil");rekap()}};
$("csv").onclick=()=>{const h=JSON.parse(localStorage.getItem("rem_hasil")||"[]");
 const c="Waktu,Nama,Kelas,Nilai,Status\n"+h.map(r=>[r.t,r.n,r.k,r.s,r.l].map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(",")).join("\n");
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+c],{type:"text/csv"}));a.download="rekap-remedial.csv";a.click()};
function confetti(){const c=$("cf"),g=c.getContext("2d");c.width=innerWidth;c.height=innerHeight;
 const P=Array.from({length:140},()=>({x:Math.random()*c.width,y:-20-Math.random()*c.height*.5,v:2+Math.random()*4,s:5+Math.random()*7,c:`hsl(${Math.random()*360},90%,60%)`,r:Math.random()*6}));
 let f=0;(function a(){g.clearRect(0,0,c.width,c.height);P.forEach(p=>{p.y+=p.v;p.x+=Math.sin(p.y/30);p.r+=.1;g.save();g.translate(p.x,p.y);g.rotate(p.r);g.fillStyle=p.c;g.fillRect(-p.s/2,-p.s/2,p.s,p.s*.6);g.restore()});if(++f<220)requestAnimationFrame(a);else g.clearRect(0,0,c.width,c.height)})()}
