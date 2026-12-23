export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export function overlap(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y}
export function approach(v,target,amount){return v<target?Math.min(v+amount,target):Math.max(v-amount,target)}
export function movePlayer(p,level,input,dt){
 const accel=p.grounded?1450:780, max=p.gliding?340:270;
 if(input.left)p.vx-=accel*dt;if(input.right)p.vx+=accel*dt;
 if(!input.left&&!input.right)p.vx=approach(p.vx,0,(p.grounded?1050:220)*dt);
 p.vx=clamp(p.vx,-max,max);
 if(input.jump&&!p.jumpLock&&p.grounded){p.vy=-570;p.grounded=false;p.jumpLock=true;p.burst=1}
 if(!input.jump)p.jumpLock=false;
 p.gliding=input.glide&&!p.grounded&&p.vy>0;
 p.vy+= (p.gliding?360:1450)*dt;
 if(p.gliding)p.vy=Math.min(p.vy,115);
 for(const w of level.winds){const r={x:w[0],y:w[1],w:w[2],h:w[3]};if(overlap(p,r)){p.vx+=w[4]*520*dt;p.vy+=w[5]*520*dt;p.wind=1}}
 p.vx=clamp(p.vx,-390,430);p.vy=clamp(p.vy,-760,680);
 const oldY=p.y;p.x+=p.vx*dt;p.y+=p.vy*dt;p.grounded=false;
 for(const a of level.platforms){const plat={x:a[0],y:a[1],w:a[2],h:a[3]};
  if(p.x+p.w>plat.x&&p.x<plat.x+plat.w&&oldY+p.h<=plat.y+8&&p.y+p.h>=plat.y&&p.vy>=0){p.y=plat.y-p.h;p.vy=0;p.grounded=true}
  if(p.x+p.w>plat.x&&p.x<plat.x+plat.w&&p.y<plat.y+plat.h&&p.y+p.h>plat.y+12&&oldY>=plat.y+plat.h-4&&p.vy<0){p.y=plat.y+plat.h;p.vy=0}
 }
 p.x=clamp(p.x,0,level.length-p.w);p.wind=Math.max(0,p.wind-dt*2);
}