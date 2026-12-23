export class Input {
 constructor(){this.keys=new Set();this.touch=new Set();this.bind()}
 bind(){
  addEventListener("keydown",e=>{if(["ArrowLeft","ArrowRight","ArrowUp","Space","KeyA","KeyD","KeyW","ShiftLeft","Escape","KeyP"].includes(e.code))e.preventDefault();this.keys.add(e.code)});
  addEventListener("keyup",e=>this.keys.delete(e.code));
  document.querySelectorAll("[data-key]").forEach(b=>{
   const k=b.dataset.key, on=e=>{e.preventDefault();this.touch.add(k)},off=e=>{e.preventDefault();this.touch.delete(k)};
   b.addEventListener("pointerdown",on);["pointerup","pointercancel","pointerleave"].forEach(t=>b.addEventListener(t,off));
  });
 }
 get left(){return this.keys.has("ArrowLeft")||this.keys.has("KeyA")||this.touch.has("left")}
 get right(){return this.keys.has("ArrowRight")||this.keys.has("KeyD")||this.touch.has("right")}
 get jump(){return this.keys.has("Space")||this.keys.has("ArrowUp")||this.keys.has("KeyW")||this.touch.has("jump")}
 get glide(){return this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.touch.has("glide")}
 get pause(){return this.keys.has("Escape")||this.keys.has("KeyP")}
 clear(){this.keys.clear();this.touch.clear()}
}