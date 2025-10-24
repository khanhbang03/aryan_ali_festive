// Festive confetti + floating emoji decorations + small interactions
(function(){
  // Canvas confetti
  const canvas = document.getElementById('confetti');
  const ctx = canvas.getContext('2d');
  let W = canvas.width = window.innerWidth;
  let H = canvas.height = window.innerHeight;
  const pieces = [];
  const colors = ['#fff3b0','#ffd86b','#ff9aa2','#ff7ab6','#7b6bff','#7ee8fa'];

  function rand(min,max){ return Math.random()*(max-min)+min; }
  function createPiece(){
    return {
      x: rand(0,W),
      y: rand(-H,0),
      size: rand(6,18),
      tilt: rand(-0.5,0.5),
      speedY: rand(1,3),
      speedX: rand(-1,1),
      color: colors[Math.floor(Math.random()*colors.length)],
      rot: rand(0,360),
      rotSpeed: rand(-3,3)
    };
  }
  for(let i=0;i<140;i++) pieces.push(createPiece());

  function resize(){ W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  window.addEventListener('resize', resize);

  function draw(){
    ctx.clearRect(0,0,W,H);
    pieces.forEach(p => {
      ctx.save();
      ctx.translate(p.x,p.y);
      ctx.rotate(p.rot * Math.PI/180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size*0.6);
      ctx.restore();
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(p.y/30)*0.5;
      p.rot += p.rotSpeed;
      if(p.y > H + 20){ Object.assign(p, createPiece(), {y: -10}); }
    });
    requestAnimationFrame(draw);
  }
  draw();

  // Floating emojis scattered around
  const emojis = ['🎉','🎈','💫','✨','🌟','🥳'];
  for(let i=0;i<10;i++){
    const el = document.createElement('div');
    el.className = 'emoji';
    el.textContent = emojis[Math.floor(Math.random()*emojis.length)];
    el.style.left = Math.random()*90 + 'vw';
    el.style.top = Math.random()*85 + 'vh';
    el.style.transform = `translate(-50%,-50%) scale(${0.9 + Math.random()*0.6}) rotate(${Math.random()*40-20}deg)`;
    el.style.animation = `float${i} ${6 + Math.random()*6}s ease-in-out ${Math.random()*2}s infinite`;
    document.body.appendChild(el);

    // create keyframes dynamically to vary movement
    const style = document.createElement('style');
    const dx = (Math.random()*12-6);
    const dy = (Math.random()*10-5);
    style.innerHTML = `@keyframes float${i} {
      0% { transform: translate(-50%,-50%) translateY(0) translateX(0) rotate(${Math.random()*40-20}deg); }
      50% { transform: translate(-50%,-50%) translateY(${dy}px) translateX(${dx}px) rotate(${Math.random()*40-20}deg); }
      100% { transform: translate(-50%,-50%) translateY(0) translateX(0) rotate(${Math.random()*40-20}deg); }
    }`;
    document.head.appendChild(style);
  }

  // small interaction for share button (confetti burst)
  const shareBtn = document.getElementById('shareBtn');
  shareBtn.addEventListener('click', (e)=>{
    e.preventDefault();
    // quick burst
    for(let i=0;i<40;i++){ pieces.push(createPiece()); }
    // show a temporary notice
    const note = document.createElement('div');
    note.textContent = 'Wish shared! ✨';
    note.style.position='fixed';
    note.style.left='50%'; note.style.top='18%';
    note.style.transform='translateX(-50%)';
    note.style.padding='10px 18px';
    note.style.background='rgba(255,255,255,0.9)';
    note.style.color='#2b1736';
    note.style.borderRadius='999px';
    note.style.zIndex=20;
    document.body.appendChild(note);
    setTimeout(()=>note.remove(),1800);
  });

})();
