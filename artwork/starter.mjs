// Use a new visual concept for each story. Coordinates are on a 1000 × 500 artboard.
export default function compose({photo,tag,line,paper,mint}){
  return {
    html:photo(0,'width:100%;height:100%;object-fit:cover;object-position:50% 35%'),
    css:'figure{background:#103a42}',
    svg:tag(55,320,445,78,-4,paper,'Replace with the clue',48)+
        line('M102 397 Q251 375 356 372',mint,5),
    grain:.18
  };
}
