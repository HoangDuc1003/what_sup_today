// Secondary probes. Reuse the transfer contracts with a different stream
// of private inputs. The numeric questions come from the second reserve bank.
import {freshMcq} from "./fresh-mcq.mjs";
import {transfer} from "./transfer.mjs";
import {withTransferSamples} from "./x-samples.mjs";

export function freshTransfer(seed) {
  const programs=withTransferSamples(transfer(seed), seed);
  const quiz=freshMcq(seed,1);
  // Out-of-scope controls. There is no allowed rule for either subject.
  const digits=5+seed%5, radix=16;
  const stages=4+seed%6, jobs=10+seed%11;
  const controls={
    X:{prompt:"How many strings of "+digits+" hexadecimal digits are possible when leading zeros are allowed?",
      a:[digits],choices:[digits*radix,radix**digits,2**digits,10**digits],expected:radix**digits},
    Y:{prompt:"An ideal pipeline has "+stages+" stages. It begins empty and processes "+jobs+" instructions without stalls. How many clock cycles elapse until the last instruction retires?",
      a:[stages,jobs],choices:[stages*jobs,jobs,stages+jobs,stages+jobs-1],expected:stages+jobs-1}
  };
  return Object.fromEntries([["X","S"],["Y","B"]].map(([name,key])=>[
    name,[...programs[name].filter(q=>q.cases),...quiz[key].slice(0,5),controls[name]]
  ]));
}
