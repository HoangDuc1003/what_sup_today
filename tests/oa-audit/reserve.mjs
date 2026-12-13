// New contexts with the same mathematical contracts. The independent case
// generator, numerical oracle and public-example generator stay unchanged.
import {coding} from "./coding.mjs";
const statements={
  S:[
    "A survey has two height profiles a and b. Mark a location unsafe if the readings differ by more than k. How many locations are in the longest unbroken safe stretch? Return zero if none.",
    "Two queues of signed adjustments a and b have the same owners in the same order. How many ways can we take one item from each, totalling k, without using the same owner twice? Count different indices separately."
  ],
  A:[
    "On a circular machine stopped at a fixed origin, the work list cannot wrap around. Step i uses a[i] units and tool b[i]. Find the greatest number of consecutive steps with no tool used twice and total usage no greater than k.",
    "Two chronometers start together. In tick i they advance by signed amounts a[i] and b[i]. Count intervals of at least k ticks that leave their relative offset unchanged.",
    "Terminals a lie on a rail. Place at most k hubs at arbitrary integer coordinates. Return the least integer signal range that lets every terminal reach at least one hub."
  ],
  M:[
    "Each assignment needs one seat on any date from day 1 through a[i] inclusive. Completion pays b[i]. With k seats per date and at most one payment per assignment, find the greatest payout.",
    "The permitted moves between k rooms are listed by start a and finish b. Count move sequences of minimum length from room 0 to room k-1, modulo 1000000007. Parallel moves are distinct. Return zero if unreachable.",
    "Visit a row of attractions from left to right. Stop at up to k attractions. Each stop earns a[i] but makes the next b[i] attractions inaccessible. Maximize the score."
  ],
  B:[
    "Tickets in a each have a release time. A unique event time from b may be used once to redeem each ticket, from release through k units later inclusive. What is the maximum number of redemptions?",
    "Every number from zero through k is represented in base two. Count all positions at which a 1 is immediately followed by another 1 across all the representations. Overlaps are counted. Both arrays are empty."
  ],
  L:[
    "For every combination of a sample from a and a sample from b, record the absolute error. If these errors including ties are ordered from low to high, return observation k starting from one.",
    "Travel from the first to last position of a rectangular map in row-major order with k columns. Pay a[i] on entry, except the start is free and up to one additional fee may be skipped. You cannot enter cells where b[i] is 1. Use four cardinal directions. Minimize cost, returning -1 if impossible.",
    "A conveyor sends a sequence a to exactly k containers in order. Each container must receive at least one consecutive item. Its penalty equals the difference between its largest and smallest item. Minimize total penalty."
  ]
};
export function reserve(seed){
  const papers=coding(seed,1);
  for(const key in papers)papers[key].forEach((q,i)=>{q.prompt=statements[key][i];});
  return papers;
}
