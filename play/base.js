// 每一版共用：导航、几个小工具
document.body.insertAdjacentHTML('afterbegin','<nav aria-label="Main"><a class="logo" href="index.html" aria-label="Storyverse, home"><img src="play/images/logo-white.png" alt=""></a><a href="https://launch.storyverseai.art/#packages" target="_blank" rel="noopener">Packages</a><a href="https://launch.storyverseai.art/branded-microdrama" target="_blank" rel="noopener">Branded microdramas</a><a href="https://storyverseai.art" target="_blank" rel="noopener">Story Sisters Studio ↗</a><a class="cta" href="https://launch.storyverseai.art/#book" target="_blank" rel="noopener">Book a call</a></nav>');
const $=i=>document.getElementById(i),{sin,cos,PI,max,min,abs,exp,hypot,random,floor}=Math;
const clamp=(x,a=0,b=1)=>min(b,max(a,x)),ease=x=>(x=clamp(x),x*x*(3-2*x)),mix=(a,b,k)=>a+(b-a)*k;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,dark=b=>document.body.classList.toggle('dark',b);
const COL=['#465eac','#952f8d','#efb0a5','#65babc'];
