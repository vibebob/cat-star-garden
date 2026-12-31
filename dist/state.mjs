export const PET={x:598,y:501};
export const SEAT={x:532,y:516};
export function clampToGarden(x,y){
 if(!Number.isFinite(x)||!Number.isFinite(y)) return {...SEAT};
 const dx=x-500,dy=y-490,n=Math.hypot(dx/335,dy/153);
 return n>1?{x:500+dx/n,y:490+dy/n}:{x,y};
}
export function stepToward(position,target,dt,speed=100){
 const dx=target.x-position.x,dy=target.y-position.y,d=Math.hypot(dx,dy),step=Math.min(Math.max(dt,0),.05)*speed;
 return d<=step?{...target,arrived:true}:{x:position.x+dx/d*step,y:position.y+dy/d*step,arrived:false};
}
