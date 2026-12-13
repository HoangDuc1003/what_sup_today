// No imports. Neither the grading data nor the identity/order of an exam
// enters retrieval. The list of permitted cards comes from the actual timetable.
const terms=s=>new Set((s.toLowerCase()
  .replace(/(?:arrays? |vectors? )?(?:a and b )?(?:have|of) (?:the )?(?:same|equal) length/g," ")
  .match(/[a-z]+|\+=|&|\//g)||[])
  .filter(w=>!/[a-z]/.test(w)||w.length>2&&!/^(the|and|for|from|with|are|what|has|each|how|many|that|this|only|all|its|which|can|then)$/.test(w))
  .map(w=>w.replace(/ies$/,"y").replace(/(ing|ed|s)$/,"")));

export function select(learned,{prompt,mode,arity}){
  const candidates=learned.filter(c=>c.mode===mode&&(mode==="program"||c.example.a.length===arity));
  const question=terms(prompt);
  const words=candidates.map(c=>terms(c.words));
  const ranked=candidates.map((card,i)=>{
    const hits=[...words[i]].filter(w=>question.has(w));
    const text=" "+prompt.toLowerCase().replace(/[.,?!;:]/g," ")+" ";
    const marked=[...new Set([...card.markers,...card.specific])].filter(m=>{
      const key=m.toLowerCase();
      return /[^a-z ]/.test(key)?text.includes(key):text.includes(" "+key+" ");
    });
    const overlap=hits.reduce((s,w)=>s+1/words.filter(row=>row.has(w)).length,0);
    const specific=marked.some(w=>card.specific.includes(w));
    const confidence=marked.length+Number(marked.some(w=>w.includes(" ")))+4*Number(specific);
    const score=mode==="number"&&!confidence?0:confidence*10+overlap;
    return {id:card.id,hits:[...marked,...hits],score};
  }).sort((a,b)=>b.score-a.score);
  if(!ranked.length||!ranked[0].score||ranked[0].score===ranked[1]?.score)return null;
  return ranked[0];
}

// A practice example is part of the question. Reject techniques that violate
// its constraints or result. Never retry after submitting to hidden cases.
export function submit(cards,task,run){
  if(task.mode==="number"||!task.samples?.length)return select(cards,task);
  const compatible=cards.filter((c,i)=>{
    if(c.mode!=="program")return false;
    const values=run(i,task.samples);
    return values.length===task.samples.length&&values.every((v,j)=>v===task.samples[j].expected);
  });
  if(compatible.length===1)return {id:compatible[0].id,hits:["public examples"]};
  return select(compatible,task);
}

// Build the submission from the literal contents of the course, without
// adding domain-specific helpers or reading reference answers.
export function source(cards){
  return `#include <bits/stdc++.h>
using namespace std;
using ll = long long;
using V = vector<ll>;
${cards.map((c,i)=>`ll f${i}(V a, V b, ll k){\n${c.code}\n}`).join("\n")}
int main(){
  ios::sync_with_stdio(false);
  int id,na,nb;
  ll k;
  while(cin>>id>>na>>nb>>k){
    V a(na),b(nb);
    for(auto& x:a) cin>>x;
    for(auto& x:b) cin>>x;
    if(!cin) return 2;
    switch(id){
      ${cards.map((_,i)=>`case ${i}: cout<<f${i}(a,b,k)<<'\\n'; break;`).join("\n")}
      default: return 3;
    }
  }
}`;
}
