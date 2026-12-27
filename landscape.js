(()=>{
let seed=39,r=()=>((seed=seed*16807%2147483647)/2147483647),s=''
function mountain(pts,color,trees=0){
 let p=[]
 function edge(x,y,X,Y){
 if(X-x<3){p.push([x,y]);return}
 let a=(x+X)/2,b=(y+Y)/2+(r()-.5)*(X-x)**.78
 edge(x,y,a,b);edge(a,b,X,Y)}
 pts.slice(1).forEach((v,i)=>edge(...pts[i],...v))
 let end=pts.at(-1)[1]
 s+='<g fill="'+color+'"><path d="M'+p.join(' L')+' L1000 '+end+' H0Z"/>'
 for(let [x,y] of p){
 if(trees&&r()<.38&&y<end-3){
 let h=trees*(.2+r()**3)
 s+='<path transform="translate('+x+' '+(y+3)+') scale('+h/30+')" d="M0 0v-31l-4 12 2-1-5 9 4-1-6 9 8-1v5h2v-6l7 2-6-10 4 2-5-10 3 2L0-31Z"/>'}
 }
 s+='</g>'
}
mountain([[0,218],[236,186],[345,130],[375,147],[425,90],[461,124],[525,58],[580,125],[635,103],[740,182],[827,106],[923,48],[1000,112],[1001,227]],'url(#far)')
mountain([[0,236],[311,213],[435,151],[487,170],[586,107],[680,184],[777,132],[834,158],[913,103],[976,137],[1001,238]],'url(#mid)',6)
mountain([[0,245],[362,230],[416,222],[537,178],[566,193],[636,166],[719,213],[790,180],[1001,245]],'url(#near)',9)
for(let i=0;i<85;i++)s+='<rect x="'+r()*1000+'" y="'+(246+r()*95)+'" width="'+(4+r()*68)+'" height=".8" fill="#628d9b" opacity=".32"/>'
s+='<g transform="translate(806 174)" fill="#20475a"><path d="M-3-80L0-121 3-80Z"/>'
for(let i=0;i<5;i++){
let w=15+i*3
s+='<g transform="translate(0 '+(i*17-86)+')"><path d="M-'+w+' 0 Q-9 0 0 -12 Q10 0 '+w+' 0 l-6 5v15h-'+(2*w-12)+'V5Z"/><path stroke="#e6cfa6" stroke-dasharray="3 3" stroke-width="5" d="M-'+(w-9)+' 9h'+(w*2-18)+'"/></g>'}
s+='</g>'
mountain([[0,273],[537,270],[673,236],[724,202],[818,150],[862,175],[1000,94],[1001,273]],'url(#hill)',23)
mountain([[0,340],[560,339],[771,308],[874,257],[1000,207],[1001,341]],'#163d50',38)
document.querySelector('#art').innerHTML=s
})()
