// A revolved mechanical model. Dimensions are in an 800-unit orthographic view.
function robot(canvas, still=false) {
 const ctx=canvas.getContext('2d'), pi=Math.PI
 const mesh=[], shades=[]
 for(let i=0;i<=32;i++){
   const tile=document.createElement('canvas')
   tile.width=tile.height=16
   const g=tile.getContext('2d')
   g.fillRect(0,0,16,16)
   g.fillStyle='white'
   g.beginPath();g.arc(8,8,11.45*Math.sqrt(i/32),0,pi*2);g.fill()
   shades.push(ctx.createPattern(tile,'repeat'))
 }
 // Lathe profiles define radius, height and brightness at each seam.
 function turn(x,y,z,profile,tilt=0,pitch=0,count=36,depth=1){
   let last
   for(const [radius,h,finish=1] of profile){
     const ring=[]
     for(let j=0;j<count;j++){
       const a=j*2*pi/count,u=radius*Math.sin(a),v=radius*Math.cos(a)*depth
       const w=h*Math.cos(pitch)-v*Math.sin(pitch)
       ring.push([x+u*Math.cos(tilt)-w*Math.sin(tilt),y+u*Math.sin(tilt)+w*Math.cos(tilt),z+v*Math.cos(pitch)+h*Math.sin(pitch)])
     }
     if(last)for(let j=0;j<count;j++){
       const k=(j+1)%count
       mesh.push([[last[j],last[k],ring[k],ring[j]],finish])
     }
     last=ring
   }
 }
 function ball(x,y,z,r,shine=1,n=10){
   turn(x,y,z,Array.from({length:n+1},(_,i)=>[r*Math.sin(pi*i/n),-r*Math.cos(pi*i/n),shine]),0,0,n*2)
 }
 turn(0,-130,0,Array.from({length:19},(_,i)=>[135*Math.sin(pi*i/36),-135*Math.cos(pi*i/36),1.1]).concat([[135,33,.48],[137,35,3],[137,40,.2],[130,42,3],[0,42,.1]]),0,0,64)
 turn(0,0,0,[[0,-90],[132,-90],[139,-84,3],[139,-78,.1],[135,-76,2],[135,65,.52],[139,68,3],[139,73,.18],[135,75,3],[130,150,.42],[124,159,.3],[0,159,.1]],0,0,64)
 turn(61,-246,0,[[0,-79],[3,-79],[3,-11,2],[12,-10],[14,6]],.45)
 for(let i=0;i<8;i++)turn(67+i*4,-258-i*8,0,[[0,-1],[10,-1,3],[10,1,1.6],[0,1]],.45,0,12)
 ball(97,-317,0,6,2)
 for(let j=0;j<10;j++){
   const a=(j+.5)*pi/5
   for(let y of [-68,55])ball(135*Math.sin(a),y,135*Math.cos(a),7,.85,5)
 }
 for(let s of [-1,1]){
   for(let [r,z] of [[19,125],[15,130],[10,134]])turn(s*45,-146,z,[[0,0],[r,0,1],[r,5,1],[0,6,r===15?.12:.6]],0,pi/2,24)
   ball(s*132,-133,0,12,1.6)
   turn(s*157,-35,0,[[0,-27],[27,-27],[30,13,1.7],[26,24,.5],[0,24]],-s*pi/2)
   ball(s*173,-20,0,27,.68)
   turn(s*184,9,0,[[0,-30],[18,-30],[18,34,.42],[0,34]],-s*.26)
   ball(s*192,49,0,30,1.6)
   turn(s*209,104,0,[[0,-53],[30,-53],[32,-44,2.3],[35,-42,.3],[36,-38,2],[38,43,1.7],[39,45,.4],[38,54,2],[0,55,.2]],-s*.24)
   for(let d of [-28,28])ball(s*(209+d*.24),104+d,36,6,.7,6)
   ball(s*220,164,0,22,1)
   for(let side of [-1,1]){
     turn(s*220+side*20,199,0,[[0,-23],[10,-21],[10,13,2.8],[5,32,3],[0,33]],side*.21,0,12)
   }
   ball(s*76,177,0,34,.48)
   turn(s*76,232,0,[[0,-47],[39,-47],[44,-39,2],[44,-32,.3],[41,-30,1.4],[41,47,.54],[46,52,2],[46,59,.2],[0,60]],0,0,32)
   turn(s*80,300,24,[[0,-23],[47,-23],[53,7,1.6],[53,19,.35],[55,21,2],[54,28,.5],[0,28,.1]],0,0,8,1.65)
 }
 let yaw=0,pitch=0,spin=0,tx=0,ty=0,drag,frame,previous=0
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const start=performance.now()
 function draw(now){
   if(!canvas.isConnected)return
   if(now-previous<32){frame=requestAnimationFrame(draw);return}
   previous=now
   yaw+=(spin+tx-yaw)*.18;pitch+=(ty-pitch)*.18
   const c=Math.cos(yaw),s=Math.sin(yaw),p=Math.sin(pitch+.075),q=Math.cos(pitch+.075)
   const project=([x,y,z])=>[x*c+z*s,y*q+(x*s-z*c)*p,(z*c-x*s)*q+y*p]
   const faces=[]
   for(const [points,finish] of mesh){
     const [a,b,d,e]=points.map(project)
     const u=b.map((v,i)=>v-a[i]),v=e.map((v,i)=>v-a[i])
     if(!u[0]&&!u[1])for(let i=0;i<3;i++)u[i]=d[i]-e[i]
     const nz=u[0]*v[1]-u[1]*v[0]
     if(nz<=0)continue
     const nx=u[1]*v[2]-u[2]*v[1],ny=u[2]*v[0]-u[0]*v[2],len=Math.hypot(nx,ny,nz)
     const light=(nx*.28-ny*.84+nz*.45)/len
     const value=finish>=2.8?32:Math.round(Math.min(32,Math.max(0,Math.pow(Math.max(0,light*finish),3)*34+finish*1.6+(nz/len<.11?6:0))))
     faces.push([(a[2]+b[2]+d[2]+e[2])/4,[a,b,d,e],value])
   }
   ctx.setTransform(2,0,0,2,800,800)
   ctx.clearRect(-400,-400,800,800)
   ctx.save()
   if(!reduced&&!still){ctx.beginPath();ctx.rect(-400,-400,800,now-start);ctx.clip()}
   ctx.scale(.5,.5)
   for(const [,points,value] of faces.sort((a,b)=>a[0]-b[0])){
     ctx.beginPath()
     for(const [x,y] of points)ctx.lineTo(2*x,2*y)
     ctx.closePath()
     ctx.fillStyle=ctx.strokeStyle=shades[value]
     ctx.lineWidth=1.3;ctx.stroke();ctx.fill()
   }
   ctx.restore()
   if((!reduced&&!still&&now-start<850)||Math.abs(spin+tx-yaw)+Math.abs(ty-pitch)>.001)frame=requestAnimationFrame(draw)
   else frame=0
 }
 function wake(){if(!frame)frame=requestAnimationFrame(draw)}
 wake()
 if(still)return
 canvas.onpointerdown=e=>{drag=[e.clientX,spin];canvas.setPointerCapture(e.pointerId)}
 canvas.onpointercancel=()=>drag=null
 canvas.onpointerup=e=>{
   if(drag&&Math.abs(e.clientX-drag[0])<5)location.hash='about'
   drag=null
 }
 document.onpointermove=e=>{
   if(drag)spin=drag[1]+(e.clientX-drag[0])*.015
   if(!reduced){tx=(e.clientX/innerWidth-.5)*.7;ty=(e.clientY/innerHeight-.5)*.42}
   wake()
 }
}
