export default function compose({tag,line,ink,paper,mint,coral}){
  return {
    html:'<img class="gig" src="paul426.jpg"><div class="blue"></div><img class="album" src="paul1.jpg">',
    css:`figure{background:#060613}
figure .gig{width:109%;height:auto;left:-7%;top:-6%}
figure .blue{inset:0;background:linear-gradient(103deg,#1646e1 0%,#2440ca 46%,#10132b 46.2%,transparent 46.5%),repeating-linear-gradient(103deg,#c2d9ff44 1px,transparent 2px,transparent 24px);clip-path:polygon(0 0,54% 0,48% 40%,46% 41%,40% 100%,0 100%)}
figure .album{width:425px;left:29px;top:41px;transform:rotate(-9deg);border:7px solid #fff2d7;box-shadow:0 9px 25px #06061399}`,
    svg:tag(55,314,356,64,-6,ink,'CITED  27 JAN 2026',30,paper,'Consolas')+
 tag(70,372,477,79,-6,paper,'Accessed  19 Dec 2018',42,ink,'Georgia',600)+line('M417 419 Q469 405 527 408 M433 424 L498 414'),
    grain:.23
  };
}
