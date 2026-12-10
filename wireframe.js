// Each outline rotates farther through the depth of the folded X.
const ctx = document.querySelector('#wireframe-x').getContext('2d');
ctx.scale(2, 2);
const front = [[16,16],[142,16],[212,139],[289,16],[412,16],[280,224],[426,442],[291,442],[211,310],[138,442],[9,442],[149,225]];
const rear = [[85,154],[194,111],[313,185],[316,98],[412,16],[370,274],[553,401],[424,455],[351,358],[331,493],[233,540],[269,316]];
for (let i=32;i>=0;i--) {
  const t=i/32;
  ctx.beginPath();
  front.forEach(([x,y],j)=>{
    const bend=Math.sin(Math.PI*t);
    const px=x+(rear[j][0]-x)*t-4*bend;
    const py=y+(rear[j][1]-y)*t+6*bend;
    if(j===0) ctx.moveTo(px,py); else ctx.lineTo(px,py);
  });
  ctx.closePath();
  ctx.strokeStyle='rgba(255,254,248,'+(1-.70*t)+')';
  ctx.lineWidth=1;
  ctx.stroke();
}
