export default function compose({tag,line,ink,paper,mint,coral}){
  return {
    html:'<div id="photo"><img src="bell.jpg"></div><div id="still"><img src="burns.jpg"></div>',
    css:`#photo,#still{position:absolute;inset:0;overflow:hidden}
#photo img{position:absolute;width:148%;left:0%;top:-154%;filter:sepia(.33) contrast(1.13)}
#still{width:56%;clip-path:polygon(0 0,98% 0,96% 8%,97% 9%,94% 20%,94.5% 21%,90% 42%,91% 43%,87% 62%,88% 65%,85% 77%,86% 79%,81% 100%,0 100%);background:#fff1cf}
#still img{width:175%;position:absolute;left:-9%;top:-17%;filter:saturate(.88) brightness(1.24);clip-path:polygon(0 0,59% 0,58% 16%,57% 21%,57.5% 22%,56% 30%,56.4% 31%,54% 45%,54.4% 46%,52% 58%,52.5% 60%,51% 69%,51.5% 70%,48% 86%,46% 100%,0 100%)}
`,
    svg:tag(61,363,350,88,-5,paper,'“ahoy-hoy”',60)+tag(621,331,252,94,5,paper,'“ahoy”',67)+
 line('M237 439 Q302 421 354 426 M238 445 Q289 429 322 432')+
 line('M590 385 Q516 339 435 386 L452 357 M435 386 L470 393',mint,7),
    grain:.23
  };
}
