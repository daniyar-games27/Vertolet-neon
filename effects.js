export class Effects{
 constructor(){this.items=[]}
 add(x,y,color,n=8,power=120){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,s=Math.random()*power;this.items.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:.45+Math.random()*.5,max:.9,r:1+Math.random()*3,c:color})}}
 update(dt){for(const p of this.items){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=180*dt;p.life-=dt}this.items=this.items.filter(p=>p.life>0)}
 draw(ctx){for(const p of this.items){ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fill()}ctx.globalAlpha=1}
}