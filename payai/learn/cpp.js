"use strict";
// Each example compiles independently. The fixtures mirror the Java examples
// so learners can check the same result in either language.
const PayCpp=[
["unordered_map vector",`vector<int> a{2,7,11,15};
unordered_map<long long,int> seen;
for (int i=0; i<int(a.size()); ++i) {
    auto it=seen.find(9LL-a[i]);
    if (it!=seen.end()) {
        cout << it->second << ' ' << i;
        return 0;
    }
    seen.emplace(a[i],i);
}`,"0 1"],
["string cctype",`string s="A,b,a";
int l=0, r=int(s.size())-1;
while (l<r) {
    unsigned char a=s[l], b=s[r];
    if (!isalnum(a)) { ++l; continue; }
    if (!isalnum(b)) { --r; continue; }
    if (tolower(a)!=tolower(b)) {
        cout << "false"; return 0;
    }
    ++l; --r;
}
cout << "true";`,"true"],
["array string algorithm",`string s="abba";
array<int,256> after{};
int left=0, best=0;
for (int i=0; i<int(s.size()); ++i) {
    unsigned char c=s[i];
    left=max(left,after[c]);
    after[c]=i+1;
    best=max(best,i-left+1);
}
cout << best;`,"2"],
["string",`string expected;
for (char c : string("([{}])")) {
    auto i=string("([{").find(c);
    if (i!=string::npos) expected.push_back(")]}"[i]);
    else {
        if (expected.empty() || expected.back()!=c) {
            cout << "false"; return 0;
        }
        expected.pop_back();
    }
}
cout << boolalpha << expected.empty();`,"true"],
["vector",`vector<int> a{1,3,7,9};
int lo=0, hi=int(a.size()), target=7;
while (lo<hi) {
    int m=lo+(hi-lo)/2;
    if (a[m]<target) lo=m+1;
    else hi=m;
}
cout << (lo<int(a.size()) && a[lo]==target ? lo : -1);`,"2"],
["queue",`struct Node { int x; Node *l=nullptr, *r=nullptr; };
Node b{2}, c{3}, root{1,&b,&c};
queue<Node*> q;
q.push(&root);
while (!q.empty()) {
    cout << '[';
    for (auto n=q.size(); n; --n) {
        auto p=q.front(); q.pop();
        cout << p->x << (n>1 ? "," : "");
        if (p->l) q.push(p->l);
        if (p->r) q.push(p->r);
    }
    cout << ']' << (q.empty() ? "" : " ");
}`,"[1] [2,3]"],
["algorithm vector utility",`vector<pair<int,int>> a{{1,3},{2,6},{8,9}}, out;
sort(a.begin(),a.end());
for (auto [l,r] : a) {
    if (out.empty() || out.back().second<l)
        out.emplace_back(l,r);
    else out.back().second=max(out.back().second,r);
}
for (auto [l,r] : out) cout << l << '-' << r << ' ';`,"1-6 8-9"],
["unordered_map vector queue functional utility",`unordered_map<int,int> freq;
for (int x : {1,1,1,2,2,3}) ++freq[x];
using Item=pair<int,int>;
priority_queue<Item,vector<Item>,greater<Item>> heap;
for (auto [x,n] : freq) {
    heap.emplace(n,x);
    if (heap.size()>2) heap.pop();
}
vector<int> ids;
while (!heap.empty()) {
    ids.push_back(heap.top().second);
    heap.pop();
}
for (auto it=ids.rbegin(); it!=ids.rend(); ++it)
    cout << *it << ' ';`,"1 2"],
["vector",`vector<vector<int>> a{{1,2,3},{4,5,6}};
if (a.empty()) return 0;
int t=0, b=int(a.size())-1, l=0, r=int(a[0].size())-1;
while (l<=r && t<=b) {
    for (int j=l; j<=r; ++j) cout << a[t][j] << ' ';
    ++t;
    for (int i=t; i<=b; ++i) cout << a[i][r] << ' ';
    --r;
    if (t<=b) for (int j=r; j>=l; --j) cout << a[b][j] << ' ';
    --b;
    if (l<=r) for (int i=b; i>=t; --i) cout << a[i][l] << ' ';
    ++l;
}`,"1 2 3 6 5 4"],
["",`int a[9][9]{};
a[0][0]=a[0][5]=7;
bool row[9][10]{}, col[9][10]{}, box[9][10]{};
for (int i=0; i<9; ++i) for (int j=0; j<9; ++j) {
    int v=a[i][j], k=i/3*3+j/3;
    if (!v) continue;
    if (v<1 || v>9 || row[i][v] || col[j][v] || box[k][v]) {
        cout << "false"; return 0;
    }
    row[i][v]=col[j][v]=box[k][v]=true;
}
cout << "true";`,"false"],
["stack utility algorithm",`stack<pair<int,int>> s;
for (int x : {3,1,1}) {
    int low=s.empty() ? x : min(x,s.top().second);
    s.emplace(x,low);
}
s.pop();
cout << s.top().second;`,"1"],
["algorithm",`long long prev=0, best=0;
for (int x : {2,7,9,3,1}) {
    auto next=max(best,prev+x);
    prev=best;
    best=next;
}
cout << best;`,"12"],
["queue vector functional",`priority_queue<int,vector<int>,greater<int>> q;
auto add=[&](int x) {
    q.push(x);
    if (q.size()>3) q.pop();
};
for (int x : {4,5,8,2}) add(x);
add(3);
cout << q.top();`,"4"],
["unordered_set algorithm",`// Dữ liệu đầu vào là int, mở rộng trước khi cộng hay trừ 1.
unordered_set<long long> a{100,4,200,1,3,2};
int best=0;
for (auto x : a) {
    if (a.count(x-1)) continue;
    int n=1;
    while (a.count(x+n)) ++n;
    best=max(best,n);
}
cout << best;`,"4"],
["array string",`string key="ab", s="eidbaooo"; // chữ thường a–z
array<int,26> need{}, have{};
for (char c : key) ++need[c-'a'];
for (size_t i=0; i<s.size(); ++i) {
    ++have[s[i]-'a'];
    if (i>=key.size()) --have[s[i-key.size()]-'a'];
    if (have==need) { cout << "true"; return 0; }
}
cout << "false";`,"true"],
["queue vector",`vector<vector<int>> edges{{1},{2},{}};
vector<int> in(edges.size());
for (const auto& row : edges) for (auto j : row) ++in[j];
queue<int> ready;
for (int i=0; i<int(in.size()); ++i) if (!in[i]) ready.push(i);
size_t done=0;
while (!ready.empty()) {
    int v=ready.front(); ready.pop(); ++done;
    for (int u : edges[v]) if (--in[u]==0) ready.push(u);
}
cout << boolalpha << (done==edges.size());`,"true"],
["array algorithm string",`string jobs="AAABBB"; // chữ hoa A–Z
int cooldown=2;
array<int,26> freq{};
for (char c : jobs) ++freq[c-'A'];
auto top=*max_element(freq.begin(),freq.end());
auto tied=count(freq.begin(),freq.end(),top);
long long span=(top-1LL)*(cooldown+1LL)+tied;
cout << (jobs.empty() ? 0 : max<long long>(jobs.size(),span));`,"8"],
["list unordered_map",`list<char> lru;
unordered_map<char,list<char>::iterator> pos;
auto touch=[&](char key) {
    auto it=pos.find(key);
    if (it!=pos.end()) lru.erase(it->second);
    lru.push_front(key);
    pos[key]=lru.begin();
    if (pos.size()>2) {
        cout << lru.back(); // khóa bị loại
        pos.erase(lru.back());
        lru.pop_back();
    }
};
touch('A'); touch('B');
touch('A'); touch('C');`,"B"]
].map(([headers,body,result])=>({
 code:["iostream",...headers.split(" ").filter(Boolean)].map(h=>"#include <"+h+">").join("\n")+
   "\nusing namespace std;\nint main() {\n"+body.split("\n").map(s=>"    "+s).join("\n")+"\n}",
 result
}));
