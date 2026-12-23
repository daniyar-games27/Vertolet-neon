export function makePlayer(){return{x:70,y:390,w:28,h:48,vx:0,vy:0,grounded:false,gliding:false,jumpLock:false,wind:0,burst:0,anim:0}}
export function drawPlayer(ctx,p,t){
 ctx.save();ctx.translate(p.x+p.w/2,p.y+p.h/2);
 const lean=Math.max(-.25,Math.min(.25,p.vx/900));ctx.rotate(lean);
 // scarf
 ctx.strokeStyle="#e47b5c";ctx.lineWidth=5;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(-5,-7);ctx.quadraticCurveTo(-22,-12+Math.sin(t*12)*5,-31+Math.sin(t*8)*7,-2);ctx.stroke();
 // legs
 ctx.strokeStyle="#273d47";ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(-4,15);ctx.lineTo(-8+(p.grounded?Math.sin(t*16)*5:0),24);ctx.moveTo(5,15);ctx.lineTo(10-(p.grounded?Math.sin(t*16)*5:0),24);ctx.stroke();
 // coat
 ctx.fillStyle="#d96f50";ctx.beginPath();ctx.moveTo(-9,-12);ctx.lineTo(9,-12);ctx.lineTo(12,16);ctx.lineTo(-12,16);ctx.closePath();ctx.fill();
 // face and hair
 ctx.fillStyle="#e8b88b";ctx.beginPath();ctx.arc(0,-19,10,0,Math.PI*2);ctx.fill();
 ctx.fillStyle="#493b35";ctx.beginPath();ctx.arc(-1,-23,10,Math.PI,Math.PI*2);ctx.lineTo(8,-18);ctx.lineTo(-8,-18);ctx.fill();
 if(p.gliding){ctx.fillStyle="#e8d4a5";ctx.strokeStyle="#fff0c8";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-10,-12);ctx.quadraticCurveTo(-22,-40,-55,-33);ctx.quadraticCurveTo(-30,-6,0,-8);ctx.quadraticCurveTo(30,-6,55,-33);ctx.quadraticCurveTo(22,-40,10,-12);ctx.closePath();ctx.fill();ctx.stroke();ctx.strokeStyle="#b18c60";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(-5,-10);ctx.lineTo(-34,-30);ctx.moveTo(5,-10);ctx.lineTo(34,-30);ctx.stroke()}
 ctx.restore();
}