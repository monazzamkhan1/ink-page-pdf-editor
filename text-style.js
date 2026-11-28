/* Local font matching and page geometry. No network requests or document uploads. */
(function(root){
 'use strict';
 function alignment(r,width){if(/[\u0600-\u06ff]/.test(r.text))return 'right';const center=r.x+r.w/2;if(r.x>width*.12&&r.w>width*.15&&Math.abs(center-width/2)<width*.065)return 'center';if(r.x>width*.55&&r.x+r.w>width*.88)return 'right';return 'left';}
 function scaled(r,factor){return {...r,x:r.x*factor,y:r.y*factor,w:r.w*factor,h:r.h*factor};}
 function anchor(r){return r.align==='center'?r.x+r.w/2:r.align==='right'?r.x+r.w:r.x;}
 function match(canvas,r,scale,doc){
  if(!r.text||r.text.length>180||r.w<15||r.h<6)return null;
  const c=doc.createElement('canvas'),d=doc.createElement('canvas'),width=Math.min(420,Math.ceil(r.w)),height=Math.min(66,Math.ceil(r.h));c.width=d.width=width;c.height=d.height=height;
  const source=c.getContext('2d',{willReadFrequently:true}),candidate=d.getContext('2d',{willReadFrequently:true});
  source.drawImage(canvas,r.x,r.y,r.w,r.h,0,0,width,height);const data=source.getImageData(0,0,width,height).data;if(data.length<width*height*4)return null;
  const brightness=[];for(let i=0;i<data.length;i+=4)brightness.push((data[i]+data[i+1]+data[i+2])/3);const sorted=[...brightness].sort((a,b)=>a-b),threshold=(sorted[Math.floor(sorted.length*.08)]+sorted[Math.floor(sorted.length*.85)])/2;
  const inverted=sorted[Math.floor(sorted.length*.5)]<128;const target=brightness.map(v=>inverted?v>threshold:v<threshold);const total=target.filter(Boolean).length;if(total<10||total>target.length*.7)return null;
  let best=null;
  for(const font of ['Arial','Times New Roman','Georgia','Tahoma','Courier New','Calibri','Cambria','Segoe UI','Verdana'])for(const bold of [false,true])for(const italic of [false,true]){
   candidate.font=`${italic?'italic ':''}${bold?'bold ':''}100px "${font}"`;const m=candidate.measureText(r.text),glyphHeight=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent;if(!(glyphHeight>0))continue;
   const size=r.h/scale*100/glyphHeight,ratio=m.width/glyphHeight/(r.w/r.h);if(ratio<.65||ratio>1.5)continue;
   candidate.clearRect(0,0,width,height);candidate.fillStyle='#fff';candidate.fillRect(0,0,width,height);candidate.save();candidate.scale(width/m.width,height/glyphHeight);candidate.font=`${italic?'italic ':''}${bold?'bold ':''}100px "${font}"`;candidate.fillStyle='#000';candidate.textBaseline='alphabetic';candidate.fillText(r.text,0,m.actualBoundingBoxAscent);candidate.restore();
   const pixels=candidate.getImageData(0,0,width,height).data;let hits=0,count=0;
   for(let j=0;j<target.length;j++){const on=pixels[j*4]<160;if(on)count++;if(on&&target[j])hits++;}
   const score=2*hits/(total+count)-Math.abs(Math.log(ratio))*.15;
   if(!best||score>best.score)best={font,bold,italic,size:Math.max(4,Math.min(150,Number(size.toFixed(2)))),score};
  }
  c.width=c.height=d.width=d.height=1;
  return best&&best.score>.25?best:null;
 }
 function palette(data){const bins=new Map();for(let i=0;i<data.length;i+=4){if(data[i+3]<128)continue;const key=(data[i]>>4)+','+(data[i+1]>>4)+','+(data[i+2]>>4),b=bins.get(key)||{n:0,sum:[0,0,0],colors:new Map()};b.n++;const exact=data[i]*65536+data[i+1]*256+data[i+2];b.colors.set(exact,(b.colors.get(exact)||0)+1);for(let j=0;j<3;j++)b.sum[j]+=data[i+j];bins.set(key,b);}const groups=[...bins.values()].map(b=>({n:b.n,rgb:(()=>{const value=[...b.colors].sort((a,b)=>b[1]-a[1])[0][0];return[value>>16,(value>>8)&255,value&255];})()})).sort((a,b)=>b.n-a.n),bg=groups[0]?.rgb||[255,255,255];const contrast=b=>b.rgb.reduce((n,v,i)=>n+Math.abs(v-bg[i]),0);const front=groups.filter(b=>contrast(b)>90).sort((a,b)=>b.n*Math.pow(contrast(b),2)-a.n*Math.pow(contrast(a),2))[0]?.rgb||[0,0,0];const hex=values=>'#'+values.map(v=>v.toString(16).padStart(2,'0')).join('');return{color:hex(front),background:hex(bg)};}
 function words(r,measure){const tokens=[...r.text.matchAll(/\S+/gu)];if(tokens.length<2)return[{...r,align:/[\u0600-\u06ff]/.test(r.text)?'right':'left',word:true}];const width=measure(r.text)||1,ratio=r.w/width,rtl=/[\u0600-\u06ff]/.test(r.text);return tokens.map(token=>{const prefix=measure(r.text.slice(0,token.index)),end=measure(r.text.slice(0,token.index+token[0].length)),w=Math.max(1,(end-prefix)*ratio);return{...r,text:token[0],x:rtl?r.x+r.w-end*ratio:r.x+prefix*ratio,w,align:rtl?'right':'left',word:true};});}
 const api={alignment,scaled,anchor,match,palette,words};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.InkTextStyle=api;
})(typeof window!=='undefined'?window:globalThis);
