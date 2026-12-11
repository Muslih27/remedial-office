const CFG={KKM:75,DETIK:30,JUMLAH:20};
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
let Q,i,ok,combo,ans,lock,tl,pos,bots,raf,last,name,kls,mute=false,AC;
$("nq").textContent=CFG.JUMLAH;$("ns").textContent=CFG.DETIK;$("nk").textContent=CFG.KKM;
$("tp").innerHTML=[...new Set(BANK.map(b=>b[2]))].map(t=>"<span>"+esc(t)+"</span>").join("");
function go(id){["home","game","end","rekap"].forEach(x=>$(x).classList.toggle("hide",x!=id));window.scrollTo(0,0)}
function beep(f,d=.12,t="sine"){if(mute)return;try{AC=AC||new AudioContext();const o=AC.createOscillator(),g=AC.createGain();o.type=t;o.frequency.value=f;g.gain.value=.08;o.connect(g);g.connect(AC.destination);o.start();g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+d);o.stop(AC.currentTime+d)}catch(e){}}
$("snd").onclick=()=>{mute=!mute;$("snd").textContent=mute?"🔇":"🔊"};
$("f").onsubmit=e=>{e.preventDefault();name=$("nm").value.trim();kls=$("kl").value;start()};
$("again").onclick=()=>go("home");
function start(){
 Q=sh(BANK).slice(0,CFG.JUMLAH).map(b=>({q:b[0],t:b[2],a:sh(b[1]),c:b[1][0]}));
 i=0;ok=0;combo=0;ans=[];pos=0;
 bots=[["🤖 Bot A","#f97316",.0040],["🤖 Bot B","#a855f7",.0045],["🤖 Bot C","#14b8a6",.0050]].map(b=>({n:b[0],c:b[1],p:0,v:b[2]*(.9+Math.random()*.2)}));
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
function draw(t){
 const c=$("cv"),g=c.getContext("2d"),W=900,H=300,top=70,lh=(H-top-10)/4,L0=90,fx=810;
 g.clearRect(0,0,W,H);
 let s=g.createLinearGradient(0,0,0,top);s.addColorStop(0,"#38bdf8");s.addColorStop(1,"#bae6fd");g.fillStyle=s;g.fillRect(0,0,W,top);
 g.fillStyle="#fff";[[100,22],[420,14],[700,28]].forEach(([x,y],k)=>{const o=(x+t/40*(k+1)/3)%1000-50;g.beginPath();g.arc(o,y,14,0,7);g.arc(o+16,y+3,11,0,7);g.arc(o-14,y+4,10,0,7);g.fill()});
 g.font="20px serif";for(let x=0;x<W;x+=26)g.fillText(["👏","🙌","🎉","😄"][(x/26|0)%4],x,top-6+Math.sin(t/200+x)*3);
 g.fillStyle="#15803d";g.fillRect(0,top,W,H-top);
 const lanes=[{n:"👤 "+(name||"Kamu").split(" ")[0].slice(0,8),c:"#3b82f6",p:pos},...bots];
 lanes.forEach((o,k)=>{const y=top+5+k*lh;g.fillStyle=k%2?"#c2693b":"#d27a4a";g.fillRect(0,y,W,lh-2);g.fillStyle="rgba(255,255,255,.4)";g.fillRect(0,y+lh-3,W,1.5);
  g.fillStyle=o.c;g.fillRect(0,y,6,lh-2);g.fillStyle="#fff";g.font="bold 13px Inter,sans-serif";g.fillText(o.n,12,y+lh/2+4)});
 for(let y=top+5;y<H-7;y+=10){const k=((y-top-5)/10)|0;g.fillStyle=k%2?"#fff":"#111";g.fillRect(fx,y,10,10);g.fillStyle=k%2?"#111":"#fff";g.fillRect(fx+10,y,10,10)}
 lanes.forEach((o,k)=>{const x=L0+o.p*(fx-L0-30),y=top+5+k*lh+lh/2+10,b=Math.sin(t/80+k*2)*3;
  g.fillStyle="rgba(0,0,0,.25)";g.beginPath();g.ellipse(x+12,y+10,13,4,0,0,7);g.fill();
  g.save();g.translate(x+26,y+b);g.scale(-1,1);g.font=(k?"26px":"32px")+" serif";g.fillText("🏃",0,0);g.restore();
  if(!k){g.fillStyle="#fde047";g.font="bold 11px Inter,sans-serif";g.fillText("▼ KAMU",x-4,y-30)}});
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
