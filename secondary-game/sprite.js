(function(){
const C={hair:'#29211f',hairHi:'#49342d',skin:'#bd8b70',skinShade:'#996c59',jacket:'#202b3b',jacketHi:'#34465d',jacketLine:'#718096',pants:'#30343c',pantsHi:'#454b56',boot:'#171a20',eye:'#292321',shadow:'#080b10'};
window.drawCharacterSprite=function(ctx,dir,moving,frame){
 ctx.imageSmoothingEnabled=false;
 function px(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
 ctx.clearRect(0,0,32,48);
 const step=moving?(frame%2?1:-1):0;
 px(8,44,16,2,'#00000055');
 if(dir==='left'||dir==='right'){
  const facing=dir==='right';
  px(facing?12:10,30+step,8,12,C.pants);px(facing?13:11,40+step,7,3,C.pantsHi);
  px(facing?12:9,43+step,9,3,C.boot);
 }else{
  px(9,30+step,6,12,C.pants);px(17,30-step,6,12,C.pants);
  px(8,41+step,8,3,C.pantsHi);px(16,41-step,8,3,C.pantsHi);
  px(8,44+step,8,3,C.boot);px(16,44-step,8,3,C.boot);
 }
 const sideView=dir==='left'||dir==='right';
 if(sideView&&dir==='right'){ctx.save();ctx.translate(32,0);ctx.scale(-1,1)}
 if(dir==='up'){
  px(9,5,14,15,C.hair);px(7,9,3,19,C.hair);px(22,9,3,19,C.hair);
  px(10,7,12,7,C.hairHi);px(8,25,4,9,C.hair);px(20,25,4,9,C.hair);
 }else if(sideView){
  px(10,5,13,15,C.hair);px(9,9,5,22,C.hair);px(19,11,6,21,C.hair);
  px(12,6,9,5,C.hairHi);px(9,13,10,13,C.skin);px(8,18,3,3,C.skin);
  px(10,15,2,2,C.eye);px(10,21,5,2,C.skinShade);px(19,17,5,15,C.hair);
 }else{
  px(9,5,14,15,C.hair);px(7,10,4,23,C.hair);px(21,10,4,23,C.hair);
  px(10,6,12,5,C.hairHi);px(9,17,3,12,C.hair);px(20,17,3,12,C.hair);
  px(11,12,10,13,C.skin);px(11,22,10,3,C.skinShade);
  px(13,17,2,2,C.eye);px(18,17,2,2,C.eye);px(15,21,3,1,'#805849');
 }
 px(8,25,16,13,C.jacket);px(6,27,4,10,C.jacket);px(22,27,4,10,C.jacket);
 px(9,26,3,10,C.jacketHi);px(20,26,3,10,C.jacketHi);
 if(dir==='up'){px(10,27,12,2,C.jacketHi);px(14,28,4,8,C.jacketLine)}
 else if(sideView){px(10,27,5,9,C.jacketHi);px(15,27,2,10,C.jacketLine);px(12,31,5,1,'#111a25')}
 else{px(11,26,4,11,C.jacketHi);px(17,26,4,11,C.jacketHi);px(15,26,2,11,C.jacketLine);px(13,31,6,1,'#111a25')}
 px(5,29+step,3,7,C.jacket);px(24,29-step,3,7,C.jacket);
 px(5,35+step,3,3,C.skin);px(24,35-step,3,3,C.skin);
 if(sideView&&dir==='right')ctx.restore();
};
})();