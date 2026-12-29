export default function compose({tag,line,ink,paper,mint,coral}){
  return {
    html:'<img class="macro" src="cracker20.jpg"><div class="edge"></div>',
    css:`figure{background-color:#024852;background-image:linear-gradient(90deg,#a1f1c141 1px,transparent 1px),linear-gradient(#a1f1c141 1px,transparent 1px);background-size:20px 20px}
figure .macro{width:58%;left:10.5%;top:4%;clip-path:polygon(14.6% 12.9%,21% 12.7%,25% 13%,32% 12%,37% 13%,43% 12.5%,51% 12.8%,54% 12%,62% 13%,73% 12.4%,85% 13.4%,86% 17%,85% 27%,86% 33%,85% 42%,86% 46%,85% 53%,86% 58%,85% 64%,86% 72%,85% 78%,85% 85%,77% 85%,72% 84%,68% 85%,58% 85%,52% 84%,42% 85%,35% 84%,25% 85%,15% 84%,14% 80%,15% 66%,14% 54%,15% 41%,14% 28%);filter:saturate(1.25) contrast(1.12) brightness(.96)}
figure .edge{inset:0;background:linear-gradient(100deg,#efe2c7,#ffeeca);clip-path:polygon(0 0,5% 0,4.4% 9%,5.2% 11%,4% 24%,5% 36%,4.5% 44%,6% 63%,5% 72%,7% 100%,0 100%)}`,
    svg:line('M181 45 H601 M181 26 V64 M601 26 V64 M143 83 V461 M123 83 H163 M123 461 H163',paper,4)+
 tag(303,16,203,53,0,ink,'26 mm',43,paper,'Consolas')+tag(110,366,187,65,-90,ink,'24 mm',47,paper,'Consolas')+
 tag(669,157,245,68,-6,paper,'24 or 26?',47)+line('M851 222 C930 197 947 111 780 118 C595 124 606 262 867 220'),
    grain:.23
  };
}
