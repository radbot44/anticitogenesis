const curve=(x,s)=> 56+s*37*Math.sin((x-210)*Math.PI/136);
export const strand=(s)=>Array.from({length:141},(_,i)=>(i?'L':'M')+(i*3)+','+curve(i*3,s).toFixed(2)).join(' ');
export const ticks=Array.from({length:98},(_,i)=>{
  const x=(i+1)*420/99;
  return 'M'+x.toFixed(1)+' '+curve(x,-1).toFixed(1)+'V'+curve(x,1).toFixed(1);
});
