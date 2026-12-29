export default function compose({tag,line,ink,paper,mint,coral}){
  return {
    html:'<div class="circuit"></div><img class="cover" src="ghost7.jpg"><div class="panel"><img src="ghost10.jpg"></div><div class="label">WIKIPEDIA &nbsp; / &nbsp; 2017</div>',
    css:`figure{background:#043d46}
figure .circuit{background-color:#024852;background-image:linear-gradient(90deg,#a1f1c141 1px,transparent 1px),linear-gradient(#a1f1c141 1px,transparent 1px);background-size:20px 20px}
figure .circuit{inset:0}
figure .panel{inset:0;width:57%;background:#ffe6ca;clip-path:polygon(0 0,99% 0,95% 18%,96% 19%,93% 27%,94% 28%,89% 49%,90% 51%,85% 73%,85.5% 75%,81% 92%,82% 93%,80% 100%,0 100%)}
figure .panel img{width:290%;left:-27%;top:-7%;filter:contrast(1.1)}
figure .cover{width:320px;right:-36px;top:2px;transform:rotate(10deg);border:7px solid #f6ebcf;box-shadow:0 7px 25px #001a20}
figure .label{left:53%;top:25.6%;font:bold 22px Consolas;letter-spacing:1px;padding:7px 16px;color:#ffefd5;background:#151d24;transform:rotate(-4deg)}`,
    svg:tag(500,185,452,76,-4,paper,'Mobile Armored',50)+tag(555,253,321,78,-4,paper,'Riot Police',54)+
 tag(622,320,308,79,-4,mint,'Section 9',58)+line('M860 310 C976 300 1004 390 819 402 C551 425 546 325 718 304 Q785 291 881 302'),
    grain:.23
  };
}
