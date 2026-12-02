export function fuzzyScore(query, text) {
 const q=query.toLowerCase().trim(), t=text.toLowerCase();
 if(!q)return 1;
 if(t.includes(q))return 100-q.length+t.length**-1;
 let index=0, gaps=0, last=-1;
 for(const char of q){const next=t.indexOf(char,index);if(next===-1)return 0;gaps+=next-last-1;last=next;index=next+1;}
 return 1/(1+gaps);
}
