export class AudioEngine{
 constructor(){this.ctx=null;this.musicOn=true;this.sfxOn=true;this.started=false}
 start(){if(this.started)return;this.ctx=new (window.AudioContext||window.webkitAudioContext)();this.started=true;if(this.musicOn)this.ambience()}
 tone(f=440,d=.12,type="sine",vol=.05){if(!this.sfxOn||!this.ctx)return;const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(vol,this.ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+d);o.connect(g);g.connect(this.ctx.destination);o.start();o.stop(this.ctx.currentTime+d)}
 ambience(){if(!this.ctx||!this.musicOn)return;const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.type="triangle";o.frequency.value=110;g.gain.value=.012;o.connect(g);g.connect(this.ctx.destination);o.start();this.drone=o;this.droneGain=g}
 setMusic(v){this.musicOn=v;if(this.droneGain)this.droneGain.gain.value=v?.012:0}
 setSfx(v){this.sfxOn=v}
}