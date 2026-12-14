// Pure text reader. No examiner imports. Each line of clues is part of a
// displayed lesson and can score once. A tie or no evidence is an abstention.
const tokens=s=>(s.toLowerCase().match(/[a-z0-9*]+|!=|≠|&|\+=|\//g)||[]);
const match=(token,part)=>part.endsWith("*")?token.startsWith(part.slice(0,-1)):part===token;
const within=(sentence,phrase)=>sentence.some((_,i)=>phrase.every((w,j)=>i+j<sentence.length&&match(sentence[i+j],w)));

export function readNumbers(prompt){
  return (prompt.match(/(?<![a-zA-Z0-9])[-−]?\d+/g)||[]).map(n=>Number(n.replace("−","-")));
}

// Strip IDs, source code, examples, dates and lesson order from retrieval.
export function learn(cards){
  return cards.map(c=>({
    mode:c.mode,arity:c.params?.split(",").length,
    cues:c.signals.map(([weight,clues])=>[weight,clues.split("|").map(tokens)]),
    words:tokens(c.words)
  }));
}
export function decide(known,mode,prompt){
  const text=tokens(prompt);
  const a=mode==="number"?readNumbers(prompt):[];
  const ranked=[];
  known.forEach((card,index)=>{
    if(card.mode!==mode||mode==="number"&&card.arity!==a.length)return;
    let score=0;
    const hits=[];
    for(const [weight,group] of card.cues){
      const first=group.find(phrase=>within(text,phrase));
      if(first){score+=weight;hits.push([first.join(" "),weight]);}
    }
    if(score<=0)return;
    const words=new Set(card.words.filter(w=>w.length>2&&text.includes(w)));
    ranked.push({index,score,overlap:words.size,hits});
  });
  ranked.sort((x,y)=>y.score-x.score||y.overlap-x.overlap);
  const [best,next]=ranked;
  if(!best||(best.score===next?.score&&best.overlap===next.overlap))return null;
  return {...best,a};
}
