export default function compose({tag,line,ink,paper,mint,coral}){
  return {
    html:'<img class="toy" src="grunge3.jpg"><div class="files"><img src="nsa0.jpg"></div>',
    css:`figure .toy{inset:0;width:100%;height:auto;top:-4%}
figure .files{inset:0;width:505px;background:linear-gradient(168deg,#fac34a 0 28%,#075863 28% 63%,#ec452f 63% 67%,#006f75 67%);clip-path:polygon(0 0,88% 0,91% 9%,90% 10%,95% 36%,94% 38%,97% 53%,93% 71%,94% 73%,89% 100%,0 100%)}
figure .files img{width:610px;left:-95px;top:-77px;transform:rotate(6deg);mix-blend-mode:luminosity;clip-path:polygon(0 0,100% 0,100% 76%,0 76%);filter:contrast(1.25)}`,
    svg:tag(45,299,308,61,-5,ink,'WIKIPEDIA  2015',31,paper,'Consolas')+
 tag(39,356,362,65,-5,paper,'The ban was',49)+tag(87,410,410,66,-5,paper,'later withdrawn.',47)+line('M238 466 Q318 447 464 448 M260 470 Q327 454 404 455'),
    grain:.23
  };
}
