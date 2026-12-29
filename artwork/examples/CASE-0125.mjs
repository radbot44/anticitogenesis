export default function compose({tag,line,ink,paper,mint,coral}){
  return {
    html:'<img class="hangar" src="cub20.jpg"><img class="portrait" src="plane7.jpg">',
    css:`figure{background:#045963}
figure .hangar{width:144%;left:-32%;top:-67%;filter:grayscale(1) contrast(1.18) brightness(.96);mix-blend-mode:luminosity}
figure .portrait{width:206px;right:3%;top:5%;transform:rotate(9deg);border:9px solid #fff4d2;box-shadow:0 4px 25px #0007;filter:sepia(.48) contrast(1.12)}`,
    svg:tag(383,271,363,58,-4,coral,'HISTORIC MYSTERIES',29,'white','Consolas')+
 tag(325,328,619,76,-4,paper,'Wikipedia, various articles,',45)+tag(515,389,369,68,-4,paper,'pulled 2/28/13',44)+line('M342 388 Q458 371 572 373 M370 392 Q471 378 544 377'),
    grain:.23
  };
}
