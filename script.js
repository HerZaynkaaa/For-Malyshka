const canvas = document.getElementById("introCanvas");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas, { passive: true });
resizeCanvas();

let frameNumber = 0, opacity = 0, secondOpacity = 0, thirdOpacity = 0, overlayAlpha = 1.0;

function drawWrappedText(text, x, y, maxWidth, lineHeight) {
  const words = text.split(" "), lines=[], lineWords=[];
  let line = "";
  words.forEach((word, n)=>{
    const testLine = line + word + " ";
    if(ctx.measureText(testLine).width > maxWidth && n>0){ lines.push(line.trim()); line = word + " "; } 
    else { line = testLine; }
  });
  lines.push(line.trim());
  lines.forEach((l,i)=>ctx.fillText(l,x,y+(i*lineHeight)));
}

function drawText() {
  const fontSize=28, lineHeight=40, textBoxWidth=Math.min(canvas.width*0.72,680);
  ctx.clearRect(0,0,canvas.width,canvas.height);
  if(overlayAlpha>0){ ctx.fillStyle=`rgba(0,0,0,${overlayAlpha})`; ctx.fillRect(0,0,canvas.width,canvas.height); overlayAlpha=Math.max(0,overlayAlpha-0.0032);}
  ctx.font=`${fontSize}px "Comic Sans MS", "Trebuchet MS", sans-serif`; ctx.textAlign="center"; ctx.shadowColor="rgba(255,215,0,0.95)"; ctx.shadowBlur=20;
  const cx=canvas.width/2, cy=canvas.height/2;
  if(frameNumber<250){ctx.fillStyle=`rgba(255,215,0,${opacity})`; drawWrappedText("But how can I describe what you are to me?", cx, cy, textBoxWidth, lineHeight); opacity+=0.01;}
  else if(frameNumber<500){ctx.fillStyle=`rgba(255,215,0,${opacity})`; drawWrappedText("But how can I describe what you are to me?", cx, cy, textBoxWidth, lineHeight); opacity-=0.01;}
  else if(frameNumber<750){ctx.fillStyle=`rgba(255,215,0,${opacity})`; drawWrappedText("Not just my girlfriend, but someone that is closer to my heart than I am to mine", cx, cy, textBoxWidth, lineHeight); opacity+=0.01;}
  else if(frameNumber<1000){ctx.fillStyle=`rgba(255,215,0,${opacity})`; drawWrappedText("Not just my girlfriend, but someone that is closer to my heart than I am to mine", cx, cy, textBoxWidth, lineHeight); opacity-=0.01;}
  else if(frameNumber<1250){ctx.fillStyle=`rgba(255,215,0,${opacity})`; drawWrappedText("There exists no fraction of the day when the thoughts of you don't follow me", cx, cy, textBoxWidth, lineHeight); opacity+=0.01;}
  else if(frameNumber<1500){ctx.fillStyle=`rgba(255,215,0,${opacity})`; drawWrappedText("There exists no fraction of the day when the thoughts of you don't follow me", cx, cy, textBoxWidth, lineHeight); opacity-=0.01;}
  else if(frameNumber<1750){ctx.fillStyle=`rgba(255,215,0,${opacity})`; drawWrappedText("Through the noise of this world to when I'm all by myself", cx, cy, textBoxWidth, lineHeight); opacity+=0.01;}
  else if(frameNumber<2000){ctx.fillStyle=`rgba(255,215,0,${opacity})`; drawWrappedText("Through the noise of this world to when I'm all by myself", cx, cy, textBoxWidth, lineHeight); opacity-=0.01;}
  else if(frameNumber<2250){ctx.fillStyle=`rgba(255,215,0,${opacity})`; drawWrappedText("You have settled so deep in the core of mine", cx, cy, textBoxWidth, lineHeight); opacity+=0.01;}
  else if(frameNumber<2500){ctx.fillStyle=`rgba(255,215,0,${opacity})`; drawWrappedText("You have settled so deep in the core of mine", cx, cy, textBoxWidth, lineHeight); opacity-=0.01;}
  else if(frameNumber<2750){ctx.fillStyle=`rgba(255,215,0,${opacity})`; drawWrappedText("I cannot resist but adore it even more", cx, cy, textBoxWidth, lineHeight); opacity+=0.01;}
  else if(frameNumber<3000){ctx.fillStyle=`rgba(255,215,0,1)`; drawWrappedText("I cannot resist but adore it even more", cx, cy, textBoxWidth, lineHeight); ctx.fillStyle=`rgba(255,215,0,${secondOpacity})`; drawWrappedText("and I Love you more, always.", cx, cy+60, textBoxWidth, lineHeight); secondOpacity+=0.01;}
  else{ ctx.fillStyle=`rgba(255,215,0,1)`; drawWrappedText("I cannot resist but adore it even more", cx, cy, textBoxWidth, lineHeight); ctx.fillStyle=`rgba(255,215,0,1)`; drawWrappedText("and I Love you more, always.", cx, cy+60, textBoxWidth, lineHeight); ctx.fillStyle=`rgba(255,215,0,${thirdOpacity})`; ctx.fillText("I always will.", cx, cy+120); if(thirdOpacity<1) thirdOpacity+=0.01; }

  frameNumber++;
  if(frameNumber>3500){ canvas.style.opacity='0'; setTimeout(()=>{ canvas.style.display='none'; const hp=document.getElementById('homepage'); hp.style.opacity='1'; hp.style.pointerEvents='auto'; },1000); }
  else requestAnimationFrame(drawText);
}
drawText();

document.addEventListener('click',(e)=>{if(!e.target.closest('.menu-items a')) return; const cb=document.getElementById('menu-toggle'); if(cb&&cb.checked) cb.checked=false;});
const cb=document.getElementById('menu-toggle'); const menu=document.getElementById('primary-menu'); if(cb&&menu){cb.addEventListener('change',()=>{menu.setAttribute('aria-hidden',cb.checked?'false':'true');});}
