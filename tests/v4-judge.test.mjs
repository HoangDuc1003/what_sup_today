import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {spawnSync} from "node:child_process";
import {casesFor,inputFor,gradeOutput} from "../tools/v4-lab-check.mjs";
const families={signed:[0,7,2450035000],window:[0,3,2],pair:[0,6,4899930000],capacity:[0,18,4e9],paths:[-1,0,3e9],deadline:[0,22,4e9],partition:[0,7,2e9]};
test("V4 local judge uses strict integer output and deterministic public inputs",()=>{
  for(const [name,values] of Object.entries(families)){
    assert.equal(gradeOutput(name,42,3,values.join("\n")).passed,3,name);
    assert.equal(gradeOutput(name,42,3,[...values.slice(0,2),-99].join("\n")).passed,2,name);
    assert.throws(()=>gradeOutput(name,42,3,values.join("\n")+"\n1"));
    assert.throws(()=>gradeOutput(name,42,3,"0 0 NaN"));
    assert.throws(()=>gradeOutput(name,42,3,""));
    assert.deepEqual(casesFor(name,20261214,10),casesFor(name,20261214,10));
    assert.notEqual(inputFor(name,42,20),inputFor(name,43,20));
    assert.throws(()=>casesFor(name,-1,3));assert.throws(()=>casesFor(name,1,1001));
  }
});
// Public, independently written C++17 reference implementation, not user evidence.
const cpp="#include <bits/stdc++.h>\nusing namespace std;\nusing ll=long long;\nusing V=vector<ll>;\nV readv(int n){V a(n);for(auto& x:a)cin>>x;return a;}\nll solve(const string& f){\n  int n;ll k;cin>>n>>k;\n  if(f==\"paths\"){\n    vector<vector<pair<int,ll>>> g(n);for(ll i=0;i<k;i++){int u,v;ll w;cin>>u>>v>>w;g[u].push_back({v,w});}\n    const ll INF=LLONG_MAX/4;V d(2*n,INF);d[0]=0;\n    using P=pair<ll,int>;priority_queue<P,vector<P>,greater<P>> q;q.push({0,0});\n    while(!q.empty()){auto [dist,s]=q.top();q.pop();if(dist!=d[s])continue;\n      auto relax=[&](int t,ll cost){if(cost<d[t]){d[t]=cost;q.push({cost,t});}};\n      for(auto [v,w]:g[s%n]){relax(v+(s>=n?n:0),dist+w);if(s<n)relax(v+n,dist);}\n    }\n    ll z=min(d[n-1],d[2*n-1]);return z==INF?-1:z;\n  }\n  if(f==\"signed\"){int m;cin>>m;auto a=readv(n);V pre(n+1);for(int i=0;i<n;i++)pre[i+1]=pre[i]+a[i];\n    unordered_map<ll,ll> seen;ll ans=0;for(int j=m;j<=n;j++){seen[pre[j-m]]++;auto it=seen.find(pre[j]-k);if(it!=seen.end())ans+=it->second;}return ans;}\n  auto a=readv(n);\n  if(f==\"window\"){auto b=readv(n);unordered_map<ll,int> c;int l=0,best=0;ll sum=0;\n    for(int r=0;r<n;r++){sum+=b[r];++c[a[r]];while(sum>k||c[a[r]]>1){sum-=b[l];--c[a[l++]];}best=max(best,r-l+1);}return best;}\n  if(f==\"pair\"){auto b=readv(n);unordered_map<ll,ll> counts;for(ll v:b)counts[v]++;\n    ll ans=0;for(int i=0;i<n;i++){auto it=counts.find(k-a[i]);if(it!=counts.end())ans+=it->second;ans-=a[i]+b[i]==k;}return ans;}\n  if(f==\"capacity\"){ll lo=*max_element(a.begin(),a.end()),hi=accumulate(a.begin(),a.end(),0LL);\n    while(lo<hi){ll mid=lo+(hi-lo)/2,sum=0,groups=1;for(ll v:a){if(sum+v>mid){groups++;sum=0;}sum+=v;}if(groups<=k)hi=mid;else lo=mid+1;}return lo;}\n  if(f==\"deadline\"){auto p=readv(n);vector<pair<ll,ll>> jobs;for(int i=0;i<n;i++)jobs.push_back({a[i],p[i]});sort(jobs.begin(),jobs.end());\n    priority_queue<ll,vector<ll>,greater<ll>> q;ll ans=0;for(auto [d,v]:jobs){q.push(v);ans+=v;if((ll)q.size()>d*k){ans-=q.top();q.pop();}}return ans;}\n  if(f==\"partition\"){const ll INF=LLONG_MAX/4;V old(n+1,INF);old[0]=0;\n    for(int t=1;t<=k;t++){V dp(n+1,INF);for(int j=t;j<=n;j++){ll mn=LLONG_MAX,mx=LLONG_MIN;for(int i=j-1;i>=t-1;i--){mn=min(mn,a[i]);mx=max(mx,a[i]);if(old[i]!=INF)dp[j]=min(dp[j],old[i]+mx-mn);}}old.swap(dp);}return old[n];}\n  throw runtime_error(\"unknown family\");\n}\nint main(int argc,char**argv){ios::sync_with_stdio(false);cin.tie(nullptr);int T;cin>>T;while(T--){cout<<solve(argv[1])<<'\\n';}return cin.bad()?1:0;}\n";
test("V4 compiled C++17 references on 7000 deterministic practice cases",()=>{
  const temp=fs.mkdtempSync(path.join(os.tmpdir(),"v4-cpp-"));
  try{
    const src=path.join(temp,"lab.cpp"),exe=path.join(temp,process.platform==="win32"?"lab.exe":"lab");
    fs.writeFileSync(src,cpp);
    const cc=spawnSync(process.env.CXX||"g++",["-std=c++17","-O2","-Wall","-Wextra",src,"-o",exe],{encoding:"utf8",timeout:90000});
    assert.equal(cc.status,0,cc.error?.message||cc.stderr);
    for(const name of Object.keys(families)){
      const seed=0x3d19e701,count=1000;
      const p=spawnSync(exe,[name],{input:inputFor(name,seed,count),encoding:"utf8",timeout:10000,maxBuffer:4*1024*1024});
      assert.equal(p.status,0,p.error?.message||p.stderr);
      const result=gradeOutput(name,seed,count,p.stdout);
      assert.equal(result.passed,count,JSON.stringify(result.failures.slice(0,1)).slice(0,2000));
      console.log("V4_CPP",JSON.stringify({family:name,passed:result.passed,count}));
    }
  }finally{fs.rmSync(temp,{recursive:true,force:true});}
});
