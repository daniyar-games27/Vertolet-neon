import {LEVELS} from "./levels.js";
import {Input} from "./input.js";
import {makePlayer,drawPlayer} from "./player.js";
import {movePlayer,overlap} from "./physics.js";
import {Effects} from "./effects.js";
import {AudioEngine} from "./audio.js";
import {UI} from "./ui.js";

export class Game{
 constructor(canvas){this.canvas=canvas;this.ctx=canvas.getContext("2d");this.levels=LEVELS;this.input=new Input();this.audio=new AudioEngine();this.ui=new UI(this);this.effects=new Effects();this.progress=this.load();this.state="menu";this.levelIndex=0;this.last=0;this.resize();addEventListener("resize",()=>this.resize());this.ui.menu();this.loop= this.loop.bind(this);requestAnimationFrame(this.loop)}
 load(){try{return JSON.parse(localStorage.getItem("vetrolet-save"))||{unlocked:0,records:[0,0,0],last:0}}catch{return{unlocked:0,records:[0,0,0],last:0}}}
 save(){localStorage.setItem("vetrolet-save",JSON.stringify(this.progress))}
 resize(){const d=Math.min(devicePixelRatio||1,2);this.w=this.canvas.clientWidth;this.h=this.canvas.clientHeight;this.canvas.width=Math.round(this.w*d);this.canvas.height=Math.round(this.h*d);this.ctx.setTransform(d,0,0,d,0,0);this.scale=Math.min(this.w/960,this.h/540);this.offX=(this.w-960*this.scale)/2;this.offY=(this.h-540*this.scale)/2}
 startLevel(i){this.audio.start();this.levelIndex=i;this.level=this.levels[i];this.player=makePlayer();this.player.y=this.level.platforms[0][1]-48;this.camera=0;this.coins=this.level.coins.map(c=>({x:c[0],y:c[1],got:false}));this.secret=false;this.delivered=false;this.time=0;this.score=0;this.combo=0;this.state="play";this.ui.hide();this.ui.hud.classList.remove("hidden");this.ui.touch.classList.remove("hidden");this.ui.updateHUD(0,0,false);this.input.clear()}
 togglePause(force){if(this.state==="play"){this.state="pause";this.ui.pause()}else if(this.state==="pause"&&force!==false){this.state="play";this.ui.hide()}else if(this.state==="pause"){this.state="play";this.ui.hide()}}
 finish(win){if(this.state!=="play")return;this.state="result";this.ui.hud.classList.add("hidden");this.ui.touch.classList.add("hidden");if(win){this.progress.unlocked=Math.max(this.progress.unlocked,Math.min(2,this.levelIndex+1));this.progress.records[this.levelIndex]=Math.max(this.progress.records[this.levelIndex]||0,this.score);this.progress.last=this.levelIndex;this.save()}this.ui.result(win,{time:this.time,score:this.score,secret:this.secret})}
 update(dt){if(this.state!=="play")return;this.time+=dt;const p=this.player;const wasGround=p.grounded;movePlayer(p,this.level,this.input,dt);p.anim+=dt;
  if(!wasGround&&p.grounded){this.effects.add(p.x+p.w/2,p.y+p.h,"#f3d9a8",10,95);this.audio.tone(155,.08,"triangle",.035)}
  if(p.wind>.1&&Math.random()<.25)this.effects.add(p.x,p.y+20,"#d7e8d9",1,35);
  for(const c of this.coins){if(!c.got&&overlap(p,{x:c.x-10,y:c.y-10,w:20,h:20})){c.got=true;this.score+=100;this.combo++;this.effects.add(c.x,c.y,"#f4c66d",12,120);this.audio.tone(620+this.combo*45,.16,"sine",.06);this.ui.toast(this.combo>1?`ЦЕПОЧКА ×${this.combo}  +100`:"+100 · НАХОДКА")}}
  const sec=this.level.secret;if(!this.secret&&overlap(p,{x:sec[0]-12,y:sec[1]-12,w:24,h:24})){this.secret=true;this.score+=500;this.effects.add(sec[0],sec[1],"#f0a66c",24,180);this.ui.toast("СЕКРЕТНЫЙ МАРШРУТ +500")}
  for(const h of this.level.hazards){if(overlap(p,{x:h[0],y:h[1],w:h[2],h:h[3]})){p.vx=-p.vx*.55;p.vy=-330;p.x-=p.vx*.04;this.score=Math.max(0,this.score-80);this.effects.add(p.x,p.y,"#df765b",10,100);this.audio.tone(100,.2,"sawtooth",.04);this.ui.toast("ОСТОРОЖНО!");}}
  if(overlap(p,{x:this.level.parcel[0]-18,y:this.level.parcel[1]-38,w:45,h:58})){this.delivered=true;this.score+=500+Math.max(0,Math.round((this.level.limit-this.time)*10));this.finish(true)}
  if(p.y>650)this.finish(false);
  this.camera=Math.max(0,Math.min(this.level.length-960,p.x-310));
  this.effects.update(dt);this.ui.updateHUD(this.time,this.score,this.delivered);
 }
 draw(t){const c=this.ctx;c.clearRect(0,0,this.w,this.h);c.save();c.translate(this.offX,this.offY);c.scale(this.scale,this.scale);
  const grad=c.createLinearGradient(0,0,0,540);grad.addColorStop(0,this.level?.sky[0]||"#eaa66f");grad.addColorStop(1,this.level?.sky[1]||"#e9ce9d");c.fillStyle=grad;c.fillRect(0,0,960,540);
  this.drawScenery(c,t);if(this.level){c.save();c.translate(-this.camera,0);this.drawLevel(c,t);if(this.player)drawPlayer(c,this.player,t);this.effects.draw(c);c.restore()}
  c.restore()}
 drawScenery(c,t){c.fillStyle="#f6d8a0";c.globalAlpha=.6;c.beginPath();c.arc(760,105,44,0,7);c.fill();c.globalAlpha=1;
  for(let layer=0;layer<3;layer++){const speed=[.12,.27,.48][layer],base=[310,365,425][layer];for(let x=-100-(this.camera||0)*speed%260;x<1100;x+=260){const h=90+((x*7+layer*31)%70+70)%70;c.fillStyle=["#8e9b91","#637e78","#405e60"][layer];c.beginPath();c.moveTo(x,base);c.lineTo(x,base-h);c.lineTo(x+38,base-h-18);c.lineTo(x+82,base-h);c.lineTo(x+82,base);c.fill();c.fillStyle="#e6c18d";for(let j=0;j<3;j++)c.fillRect(x+15+j*22,base-h+24,8,14)}}}
 drawLevel(c,t){const L=this.level;
  // distant rooftop silhouettes
  for(let i=0;i<L.length/180;i++){const x=i*180;c.fillStyle=i%2?"#526b67":"#6c7770";c.fillRect(x,430-(i%3)*23,120,150);c.fillStyle="#b77e61";c.beginPath();c.moveTo(x-8,430-(i%3)*23);c.lineTo(x+60,385-(i%3)*23);c.lineTo(x+128,430-(i%3)*23);c.fill()}
  // wind ribbons
  for(const w of L.winds){c.save();c.globalAlpha=.25+.12*Math.sin(t*3+w[0]);c.strokeStyle="#e9fff0";c.lineWidth=3;c.setLineDash([12,10]);for(let k=0;k<3;k++){c.beginPath();c.ellipse(w[0]+w[2]/2,w[1]+w[3]/2+k*12,w[2]*.48,w[3]*.35,Math.sin(t+k)*.15,0,Math.PI*2);c.stroke()}c.restore()}
  for(const a of L.platforms){c.fillStyle="#394f50";c.fillRect(a[0],a[1],a[2],a[3]);c.fillStyle="#b96750";c.beginPath();c.moveTo(a[0]-8,a[1]);c.lineTo(a[0]+a[2]/2,a[1]-25);c.lineTo(a[0]+a[2]+8,a[1]);c.fill();c.fillStyle="#d8ae79";c.fillRect(a[0],a[1],a[2],5);for(let x=a[0]+14;x<a[0]+a[2]-8;x+=28){c.fillStyle="#d4b68c";c.fillRect(x,a[1]+18,8,12)}}
  for(const h of L.hazards){c.fillStyle="#c65d4d";c.beginPath();c.moveTo(h[0],h[1]+h[3]);c.lineTo(h[0]+h[2]/2,h[1]-5);c.lineTo(h[0]+h[2],h[1]+h[3]);c.fill()}
  for(const coin of this.coins){if(coin.got)continue;c.save();c.translate(coin.x,coin.y+Math.sin(t*4+coin.x)*4);c.fillStyle="#f4c66d";c.strokeStyle="#fff0c1";c.lineWidth=2;c.beginPath();c.arc(0,0,9,0,7);c.fill();c.stroke();c.fillStyle="#9e6845";c.fillRect(-2,-5,4,10);c.restore()}
  const s=L.secret;if(!this.secret){c.fillStyle="#f5d17b";c.globalAlpha=.9;c.beginPath();c.arc(s[0],s[1],8+Math.sin(t*5)*3,0,7);c.fill();c.globalAlpha=1}
  // delivery post
  c.fillStyle="#314d50";c.fillRect(L.parcel[0],L.parcel[1]-45,7,48);c.fillStyle="#e7ad55";c.beginPath();c.moveTo(L.parcel[0]+7,L.parcel[1]-43);c.lineTo(L.parcel[0]+47,L.parcel[1]-34);c.lineTo(L.parcel[0]+7,L.parcel[1]-24);c.fill();c.fillStyle="#f4dfb6";c.fillRect(L.parcel[0]-8,L.parcel[1]-10,24,18);
 }
 loop(ts){const dt=Math.min(.033,(ts-(this.last||ts))/1000);this.last=ts;if(this.state==="play"){if(this.input.pause&&!this.pauseLock){this.togglePause();this.pauseLock=true}else if(!this.input.pause)this.pauseLock=false;this.update(dt)}this.draw(ts/1000);requestAnimationFrame(this.loop)}
}