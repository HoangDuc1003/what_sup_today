// Small, runnable lessons for the 13–25 Dec sprint. Keys attach to existing
// tasks or block kinds. The offline audit compiles the exact snippets shown here.
const HrRecall=(()=>{
  const cards=[];
  function fact(at,id,title,words,rule,code,a,y,base=false){
    cards.push({at,id,title,words,rule,code,example:{a,b:[],k:0,y},base,mode:"number"});
  }
  function pattern(at,id,title,words,rule,code,a,b,k,y){
    cards.push({at,id,title,words,rule,code,example:{a,b,k,y},base:false,mode:"program"});
  }
  // Conservative starting assumptions. These are not claims of measured mastery.
  fact("tools","division","Thương số có dấu","quotient division divide divided / integer expression signed truncated remainder negative operator",
    "Hai số nguyên chia trong C++17 cho thương cắt về 0. Thử đổi dấu tử số.",
    "return a[0] / a[1];",[-17,4],-4,true);
  fact("tools","repeat","Đếm lượt lặp","iterations loop body step increment exclusive stride executions called invocations condition below while passes execute cycle counter",
    "Với đầu, cận trên mở, bước dương, liệt kê giá trị ngay trước lúc chạy thân vòng lặp.",
    "ll n=0; for(ll i=a[0]; i<a[1]; i+=a[2]) ++n; return n;",[2,15,3],5,true);
  fact("diag","work","Bảo toàn công lao động","workers hours crew machines work workload technicians staff teams equally same job labour identical workmen shifts time productive",
    "Số người × số giờ được bảo toàn khi công việc chia đều và năng suất không đổi. Dữ liệu theo thứ tự người cũ, giờ cũ, người mới.",
    "return a[0]*a[1]/a[2];",[7,12,6],14,true);
  fact("diag","parallel","Hai nguồn cùng làm","combined together rates per hour working simultaneously completion jointly finish",
    "Lấy khối lượng chia tổng hai tốc độ khi không có phần việc trùng nhau. Đầu vào gồm hai tốc độ và khối lượng.",
    "return a[2]/(a[0]+a[1]);",[7,5,60],5,true);
  fact("diag","roles","Phân công có thứ tự","distinct roles assignments ordered permutation posts officers positions ranked places awards seats podium prizes",
    "Với n người và r vai trò khác nhau, mỗi lượt chọn giảm số người còn lại đi một.",
    "ll p=1; for(ll i=0;i<a[1];++i) p*=a[0]-i; return p;",[6,3],120,true);
  fact("diag","groups","Chọn nhóm có thành viên cố định","committee required team choose include mandatory group selection subset fixed certain members contains must",
    "Từ n người chọn r, trong đó f người bắt buộc. Chọn thêm r−f từ n−f. Nhân trước rồi chia tại mỗi bước để giữ kết quả nguyên.",
    "ll p=1; for(ll i=1;i<=a[1]-a[2];++i) p=p*(a[0]-a[1]+i)/i; return p;",[10,4,2],28,true);
  fact("tools","reference","Tham chiếu và giá trị","reference alias & += afterward adds variable update refers change",
    "Tạo một tên khác cho cùng biến bằng &. Đổi sang bản sao rồi dự đoán kết quả. Dãy gồm giá trị đầu, số lượt, mức tăng.",
    "ll x=a[0]; ll& r=x; for(ll i=0;i<a[1];++i) r+=a[2]; return x;",[7,3,4],19);
  fact("memory","size","Kích thước mảng thật","array sizeof element rows columns occupies bytes matrix dimensions storage table contiguous",
    "Với mảng hai chiều gồm các phần tử cùng kiểu, nhân số hàng, số cột và byte mỗi phần tử. Tham số đã suy biến thành con trỏ không cho biết kích thước mảng gốc.",
    "return a[0]*a[1]*a[2];",[4,9,8],288);
  fact("bits","setbit","Bật một bit","bit mask set unsigned shift OR flags enable decimal turns low binary numbered activate",
    "Đánh số bit từ 0 bên phải. OR với 1 dịch trái giữ các bit khác. Bật hai lần vẫn như một lần. Ở đây chỉ dùng vị trí 0…30.",
    "return a[0] | (1LL << a[1]);",[9,2],13);
  fact("vm","pages","Đếm trang cấp phát","pages page bytes allocation contiguous memory aligned",
    "Chia số byte cần dùng cho kích thước trang rồi cộng một nếu dư. Giả sử bắt đầu tại biên trang. Thử đúng bội và hơn một byte.",
    "return a[1]/a[0] + (a[1]%a[0]!=0);",[4096,8193],3);
  fact("arch","line","Cache ánh xạ trực tiếp","cache direct mapped line block address slot",
    "Đánh số từ 0. Chia địa chỉ cho byte mỗi dòng để tìm số khối, rồi lấy dư theo số dòng. Dữ liệu gồm số dòng, byte mỗi dòng, địa chỉ.",
    "return a[2]/a[1]%a[0];",[8,16,180],3);
  fact("systems","permit","Semaphore đếm","semaphore permits wait post releases acquire signal",
    "Nếu mọi thao tác đã thành công, mỗi post cộng một và mỗi wait trừ một. Gặp wait ở 0 thì phải xét chờ.",
    "return a[0]+a[1]-a[2];",[4,7,5],6);
  fact("schedule","rr","Chia lát CPU","round robin quantum slice bursts completion first job CPU",
    "A chạy trước B, cả hai đến lúc 0. Đếm số lát A chạy trước lát cuối, mỗi lượt B dùng tối đa một lát. Đầu vào gồm quantum, thời lượng A và B.",
    "ll turns=(a[1]-1)/a[0]; return a[1]+min(a[2],turns*a[0]);",[3,8,9],14);
  fact("cpprecall","tree","Cây nhị phân hoàn hảo","perfect binary tree levels nodes root",
    "Gốc là tầng 1. Mỗi tầng gấp đôi số nút. Tổng h tầng là 2^h−1. Dùng h nhỏ hơn 63.",
    "return (1LL<<a[0])-1;",[5],31);
  fact("oa-39","edges","Tổng bậc đỉnh","undirected graph regular degree vertices edges neighbors neighbours links two-way connections network pairs handshakes regular",
    "Mỗi cạnh vô hướng được đếm ở hai đầu. Khi mọi đỉnh cùng bậc d, số cạnh là n × d / 2.",
    "return a[0]*a[1]/2;",[12,3],18);
  fact("oa-35","upper","Biên phải","upper bound sorted equal smaller greater strictly position first insertion nondecreasing vector larger exceeds duplicates",
    "Chỉ số đầu tiên lớn hơn x bằng số phần tử nhỏ hơn cộng số phần tử bằng x. Dữ liệu lần lượt là số nhỏ hơn, bằng và lớn hơn.",
    "return a[0]+a[1];",[5,3,4],8);
  fact("oa-36","merge","Trộn hai dãy","merge sorted lists comparisons worst maximum combining keys runs",
    "Mỗi lần so sánh đưa một phần tử ra ngoài. Khi chỉ còn một phần tử, không cần so sánh thêm. Nếu một dãy rỗng thì dùng 0 lần.",
    "return min(a[0],a[1])==0 ? 0 : a[0]+a[1]-1;",[4,7],10);
  fact("proc","front","Hàng đợi vòng","circular queue buffer ring head removals dequeues capacity wrap wraparound removes reading slot",
    "Từ vị trí đầu hiện tại, tăng một khi lấy ra rồi lấy dư theo sức chứa. Đầu vào gồm sức chứa, đầu, số lượt lấy.",
    "return (a[1]+a[2])%a[0];",[9,7,5],3);
  fact("vm","tlb","Độ trễ kỳ vọng khi tra địa chỉ","TLB lookup hit rate RAM access translation memory ns miss serial",
    "Tra TLB rồi đọc dữ liệu. Trượt TLB cần thêm một lần đọc bảng trang một cấp. Dùng thời gian tra, thời gian RAM, % trúng. Giả thiết thực hiện tuần tự và không lỗi trang.",
    "return a[0]+a[1]+a[1]*(100-a[2])/100;",[5,80,75],105);
  fact("systems","count","COUNT và NULL","column null count rows populated values missing database SQL select records excluding aggregate",
    "COUNT(cột) bỏ qua NULL. COUNT(*) đếm mọi dòng. Dữ kiện gồm tổng số dòng và số dòng NULL.",
    "return a[0]-a[1];",[30,8],22);
  fact("systems","inner","Số dòng sau INNER JOIN","inner join SQL rows tables matching non-null key",
    "Trên một khóa không NULL, mỗi dòng trái ghép với từng dòng phải. Có nhiều khóa thì cộng số cặp của từng khóa.",
    "return a[0]*a[1];",[4,6],24);
  fact("systems","outer","Số dòng sau LEFT JOIN","left outer join unmatched rows SQL key additional matching",
    "Với một khóa có cả hai bên, nhân số dòng hai phía rồi cộng mỗi dòng trái không ghép được đúng một lần.",
    "return a[0]*a[1]+a[2];",[4,6,3],27);
  fact("arch","having","Lọc sau khi gom nhóm","group by having SQL count groups rows threshold",
    "HAVING COUNT(*) >= t giữ mỗi nhóm đủ t dòng đúng một lần. Dữ liệu gồm số nhóm và kích thước ở hai loại, sau cùng là t.",
    "return a[0]*(a[1]>=a[4])+a[2]*(a[3]>=a[4]);",[2,4,5,8,6],5);
  fact("arch","page","Giới hạn kết quả truy vấn","OFFSET LIMIT FETCH pagination sorted rows SQL skip",
    "Bỏ qua offset dòng từ tổng n rồi lấy tối đa limit dòng. Dữ liệu theo thứ tự n, offset, limit. Thử offset vượt n.",
    "return min(max(0LL,a[0]-a[1]),a[2]);",[11,8,6],3);
  fact("reviewA","multiset","Hoán vị có phần tử lặp","identical colours arrangements rearrange distinguishable multiset same color permutations copies",
    "Chọn vị trí cho từng loại thay vì phân biệt từng bản sao. Với ba số lượng, lần lượt nhân C(số vị trí trống, số bản sao).",
    `ll n=a[0]+a[1]+a[2], ways=1;
for(ll count:a){
  for(ll i=1;i<=count;i++) ways=ways*(n-count+i)/i;
  n-=count;
}
return ways;`,[3,2,1],60);
  fact("reviewA","circle","Hoán vị vòng tròn","around circular round seating rotations arrangements table clockwise",
    "Cố định một người để loại các phép quay giống nhau. Còn (n−1)! cách nếu hai hướng đối xứng được phân biệt.",
    "ll p=1; for(ll i=2;i<a[0];++i) p*=i; return p;",[6],120);
  fact("memory","draw","Hai lần rút không hoàn lại","without replacement different colours colors probability numerator lowest reduced fraction draw",
    "Với hai số lượng r và b, có 2rb cặp khác loại có thứ tự trên (r+b)(r+b−1) cặp. Chia cả hai cho ước chung lớn nhất nếu đề hỏi tử số tối giản.",
    "ll n=a[0]+a[1], p=2*a[0]*a[1]; return p/gcd(p,n*(n-1));",[2,3],3);
  fact("memory","once","Đúng một lần thành công","exactly independent attempts succeeds probability successful successes precisely",
    "Với n phép thử độc lập và xác suất p% mỗi lượt, chọn một lượt thành công, còn lại đều trượt. Ví dụ lấy phần trăm tròn theo yêu cầu đề.",
    "return llround(a[0]*a[1]*pow(1-a[1]/100.0L,a[0]-1));",[2,30],42);
  fact("memory","union","Xác suất ít nhất một biến cố","probability percent percentage least either union intersection inclusive features subjects events",
    "Từ tổng N, số phần tử của A, B và phần giao, trừ phần giao bị đếm hai lần rồi đổi sang phần trăm.",
    "return 100*(a[1]+a[2]-a[3])/a[0];",[120,60,42,18],70);
  fact("cppcore","conditional","Đổi mẫu số khi có điều kiện","conditional given both neither also among already known proportion",
    "Dữ liệu theo thứ tự cả hai, chỉ A, chỉ B, không thuộc. Nếu biết đã thuộc A, chỉ chia số thuộc cả hai cho số thuộc A. Đổi sang phần trăm.",
    "return 100*a[0]/(a[0]+a[1]);",[6,4,7,8],60);
  fact("cppcore","expectation","Kỳ vọng số lần","expected expectation chance trials mean predict",
    "Cộng xác suất của từng lần xảy ra. Nếu mỗi lượt đều có xác suất p%, kỳ vọng trong n lượt là n×p/100.",
    "return a[0]*a[1]/100;",[45,20],9);
  fact("schedule","faster","Tăng tốc với khối lượng cố định","faster speed throughput increase percentage minutes fixed duration",
    "Nếu tốc độ tăng p% thì thời gian cũ chia cho 1+p/100. Phân biệt tăng tốc độ và giảm thời gian.",
    "return a[0]*100/(100+a[1]);",[36,50],24);
  fact("schedule","stages","Công việc nối tiếp","first remaining alone stops rest finishes hours rate per hour",
    "Trừ phần đầu khỏi tổng rồi chia cho năng suất tiếp theo. Dữ liệu gồm tổng, tốc độ đầu, giờ đầu, tốc độ sau.",
    "return (a[0]-a[1]*a[2])/a[3];",[180,20,3,30],4);
  fact("schedule","flow","Dòng vào và dòng ra","tank fill capacity flow enters leaves litres drain rate per hour",
    "Lấy phần trống chia tốc độ ròng dương. Dữ liệu gồm dung tích, lượng có sẵn, dòng vào và dòng ra.",
    "return (a[0]-a[1])/(a[2]-a[3]);",[120,30,35,5],3);
  pattern("oa-33","streak","Đo đoạn liên tiếp thỏa điều kiện","longest consecutive contiguous streak uninterrupted run tolerance deviation differ absolute aligned corresponding",
    "Biến cur là độ dài đoạn hợp lệ kết thúc ngay tại i. Nếu cặp hiện tại lệch quá k, mọi đoạn đi qua nó đều sai. Đổi điều kiện để luyện lại. O(n), bộ nhớ phụ O(1).",
    `ll cur=0, best=0;
for(size_t i=0;i<a.size();++i){
  cur=abs(a[i]-b[i])<=k ? cur+1 : 0;
  best=max(best,cur);
}
return best;`,[3,5,4,7],[3,7,5,8],1,2);
  pattern("oa-32","complement","Đếm phần bù và loại đường chéo","pairs sum target different indices exclude diagonal distinct positions cross complementary",
    "Đếm tần suất bên phải. Mỗi a[i] cần k−a[i]. Nếu không được dùng lại chỉ số i, trừ đúng một lần khi chính b[i] khớp. Thử tất cả giá trị trùng nhau. Trung bình O(n).",
    `unordered_map<ll,ll> count;
for(ll x:b) ++count[x];
ll pairs=0;
for(size_t i=0;i<a.size();++i)
  pairs+=count[k-a[i]]-(a[i]+b[i]==k);
return pairs;`,[1,1,3],[2,2,0],3,2);
  pattern("oa-36","pairing","Ghép đôi trong một khoảng","maximum matching pairs match assignments compatible pair unused delay later arrival wait after limit service",
    "Sắp hai dãy. Nếu b quá nhỏ so với a thì bỏ b. Nếu b lớn hơn a+k thì bỏ a. Ghép cặp khả thi đầu tiên vì đổi hai cặp chéo không làm giảm số cặp. Mỗi phần tử dùng một lần. O(n log n + m log m).",
    `sort(a.begin(),a.end());
sort(b.begin(),b.end());
size_t i=0,j=0; ll pairs=0;
while(i<a.size() && j<b.size()){
  if(b[j]<a[i]) ++j;
  else if(b[j]-a[i]>k) ++i;
  else {++pairs; ++i; ++j;}
}
return pairs;`,[6,2,4],[1,5,7,10],2,2);
  pattern("oa-43","equalPrefix","Hai tổng bằng nhau và ràng buộc độ dài","subarrays consecutive contiguous segments sums totals equal balanced difference least periods",
    "Lấy prefix của hiệu hai dãy. Đoạn (l,r] có hai tổng bằng nhau khi prefix[l]=prefix[r]. Chỉ đưa l vào bảng khi r−l đã đủ k. Dùng được cả khi có số âm. Trung bình O(n).",
    `int n=a.size(); V p(n+1);
for(int i=0;i<n;++i) p[i+1]=p[i]+a[i]-b[i];
unordered_map<ll,ll> freq; ll ways=0;
for(int r=k;r<=n;++r){
  ++freq[p[r-k]];
  ways+=freq[p[r]];
}
return ways;`,[2,-1,2,-1],[1,0,1,0],2,4);
  pattern("repair","window","Cửa sổ có hai điều kiện","longest consecutive contiguous window unique distinct repeated budget cost sum twice unbroken duplicate unique",
    "Khi chi phí không âm, thu đầu trái chừng nào tổng vẫn quá k hoặc nhãn mới bị lặp. Mỗi phần tử ra vào một lần. Thử thêm chi phí âm để tìm chỗ lập luận hỏng. Trung bình O(n).",
    `unordered_map<ll,int> seen;
ll left=0,best=0,total=0;
for(ll r=0;r<(ll)a.size();++r){
  total+=a[r]; ++seen[b[r]];
  while(total>k || seen[b[r]]>1){
    total-=a[left]; --seen[b[left++]];
  }
  best=max(best,r-left+1);
}
return best;`,[2,1,1,1],[4,4,2,3],3,3);
  pattern("oa-35","cover","Tìm bán kính phủ nhỏ nhất","minimum radius cover points line coordinates intervals centers reach straight gaps diameter span",
    "Thử bán kính r bằng cách đặt đầu trái tại điểm chưa phủ đầu tiên rồi phủ đến x+2r. Tăng r không thể làm tăng số đoạn cần. Tìm r hợp lệ đầu tiên bằng tìm nhị phân. O(n log n + n log miền tọa độ).",
    `if(a.empty()) return 0;
sort(a.begin(),a.end());
ll lo=0,hi=a.back()-a.front();
while(lo<hi){
  ll r=lo+(hi-lo)/2,end=0,used=0;
  for(ll x:a) if(!used || x>end){
    end=x+2*r; ++used;
  }
  if(used<=k) hi=r; else lo=r+1;
}
return lo;`,[9,6,1,3],[],2,2);
  pattern("oa-38","deadlines","Lập lịch với sức chứa hữu hạn","jobs unit tasks deadline rewards profits capacity slots earn schedule due completed days",
    "Mỗi việc mất một ô. Xét theo hạn tăng dần. Nếu vượt d×k ô ở hạn d, bỏ phần thưởng nhỏ nhất. Không chọn việc có thưởng âm. O(n log n).",
    `vector<pair<ll,ll>> jobs;
for(size_t i=0;i<a.size();++i) jobs.push_back({a[i],b[i]});
sort(jobs.begin(),jobs.end());
priority_queue<ll,V,greater<ll>> q; ll gain=0;
for(auto [d,w]:jobs) if(w>0){
  q.push(w); gain+=w;
  if((ll)q.size()>k*d){gain-=q.top();q.pop();}
}
return gain;`,[1,1,2],[5,7,3],1,10);
  pattern("oa-39","paths","Đếm đường đi ngắn nhất","directed shortest paths routes hops edges modulo graph vertices arcs walks fewest links fastest unreachable connection",
    "BFS theo lớp. Gặp đỉnh lần đầu thì gán khoảng cách. Cộng số cách qua mọi cạnh đưa ta sang đúng lớp kế tiếp, kể cả cạnh song song. Đỉnh số 0 là nguồn, k−1 là đích. O(V+E).",
    `vector<V> g(k);
for(size_t i=0;i<a.size();++i) g[a[i]].push_back(b[i]);
V d(k,-1),ways(k); queue<ll> q;
q.push(0); d[0]=0; ways[0]=1;
while(!q.empty()){
  ll u=q.front(); q.pop();
  for(ll v:g[u]){
    if(d[v]<0) {d[v]=d[u]+1; q.push(v);}
    if(d[v]==d[u]+1) ways[v]=(ways[v]+ways[u])%1000000007;
  }
}
return ways.back();`,[0,0,1,2],[1,2,3,3],4,2);
  pattern("bits","bitCycles","Đếm theo chu kỳ bit","binary digits adjacent neighboring consecutive bits representations count",
    "Từ 0 đến k có n=k+1 số. Với trọng số bit t=1,2,4…, hai bit kề cùng bật ở t số cuối trong chu kỳ 4t. Cộng các chu kỳ đủ và phần dư. Các cặp được tính cả khi chồng nhau. O(log k).",
    `ll n=k+1,total=0;
for(ll t=1;t<=k/2;t*=2)
  total+=(n/(4*t))*t+max(0LL,n%(4*t)-3*t);
return total;`,[],[],7,4);
  pattern("limits","cooldown","DP với bước nhảy và hạn mức","skip accept next following offers cooldown score points choose decisions forbidden rewards unavailable",
    "Tại i, hoặc bỏ qua, hoặc lấy a[i] rồi đi đến i+1+b[i]. Mỗi lượt của vòng ngoài cấp thêm một quyền chọn. Đọc phương án nhảy từ lớp cũ. O(nk) thời gian và O(n) bộ nhớ.",
    `ll n=a.size();
V prev(n+1),cur(n+1);
for(ll budget=1;budget<=k;++budget){
  for(ll i=n-1;i>=0;--i){
    ll next=min(n,i+1+b[i]);
    cur[i]=max(cur[i+1],a[i]+prev[next]);
  }
  swap(prev,cur);
}
return prev[0];`,[9,7,7,3],[2,0,0,0],2,14);
  pattern("transfer","rankDist","Phần tử thứ k qua hàm đếm","kth smallest ranked absolute difference distance cross pair order list gaps rank sorted",
    "Không tạo ma trận mọi cặp. Sắp b, đếm số cặp có |x−y|≤d bằng hai biên cho mỗi x. Tìm d nhỏ nhất có ít nhất k cặp, kể cả trùng. O(m log m + n log m log miền giá trị).",
    `sort(b.begin(),b.end());
ll lo=0,hi=0;
for(ll x:a) hi=max({hi,abs(x-b.front()),abs(x-b.back())});
while(lo<hi){
  ll mid=lo+(hi-lo)/2, count=0;
  for(ll x:a)
    count+=upper_bound(b.begin(),b.end(),x+mid)
          -lower_bound(b.begin(),b.end(),x-mid);
  if(count>=k) hi=mid; else lo=mid+1;
}
return lo;`,[2,6],[1,4],3,2);
  pattern("recap","grid","Đường ngắn nhất có thêm một quyền","grid cells blocked columns rows destination voucher free waive adjacent corner horizontal vertical",
    "Chi phí vào ô không âm. Mỗi ô có hai trạng thái tùy quyền miễn phí đã dùng chưa. Dijkstra thử trả phí và dùng quyền. Hàng đầu đánh số 0, b đánh dấu ô cấm, xuất phát miễn phí. O(n log n).",
    `ll n=a.size(), inf=LLONG_MAX/4;
V dist(2*n,inf);
using P=pair<ll,ll>;
priority_queue<P,vector<P>,greater<P>> q;
auto relax=[&](ll s,ll cost){
  if(cost<dist[s]){dist[s]=cost; q.push({cost,s});}
};
relax(0,0);
while(!q.empty()){
  auto [cost,s]=q.top(); q.pop();
  if(cost!=dist[s]) continue;
  ll i=s/2,used=s%2;
  if(i==n-1) return cost;
  for(ll j:{i-k,i+k,i-1,i+1}){
    if(j<0 || j>=n || b[j]) continue;
    if(abs(i/k-j/k)+abs(i%k-j%k)!=1) continue;
    relax(2*j+used,cost+a[j]);
    if(!used) relax(2*j+1,cost);
  }
}
return -1;`,[3,2,8,9],[0,0,1,0],2,2);
  pattern("recall","partition","Chia dãy thành đúng k phần","partition exactly groups split blocks original order range maximum minimum spread divide largest minus smallest",
    "Đặt dp[t][i] là chi phí nhỏ nhất chia i phần tử đầu thành t đoạn. Thử điểm bắt đầu đoạn cuối, cập nhật min và max khi mở rộng sang trái. Cấm đoạn rỗng. O(kn²) phù hợp n nhỏ.",
    `ll n=a.size(),inf=LLONG_MAX/4;
V dp(n+1,inf); dp[0]=0;
for(int t=1;t<=k;++t){
  V cur(n+1,inf);
  for(int i=t;i<=n;++i){
    ll lo=a[i-1],hi=lo;
    for(int j=i-1;j>=t-1;--j){
      lo=min(lo,a[j]); hi=max(hi,a[j]);
      cur[i]=min(cur[i],dp[j]+hi-lo);
    }
  }
  swap(dp,cur);
}
return dp[n];`,[2,4,9,10],[],2,3);
  // English markers for the quantity being requested. Conditions in the
  // Vietnamese explanation still have to hold, especially for similar formulas.
  const markers={
    division:["/","quotient","integer division","divided","remainder","divide","divides","division","divisor","dividend","truncate","truncation","operands","signed","negative"],
    repeat:["for (","for(","iterations","loop","until","counter","every step","passes","how many times","stride","executed","while","stops before","stops at","before","separated","intervals","increments","step","periodically","advances","every"],
    reference:["&","alias","reference","refers to","another name","modifies","original","same object","same variable","original value","mutates"],
    work:["workers","machines","crew","people","same work","identical","employees","technicians","team","staff","person-hours","printers","operators","split evenly","same speed","same rate","workload","same job","parallel workers","readers","teams","same amount","copies","equally","equal speed","same time","identical machines","same task"],
    parallel:["both streams","at the same time","concurrently","one source","another","together","in parallel","jointly","combined","simultaneously","at once","working together"],
    roles:["distinct roles","assigned","ordered","ranked","assignments","numbered","positions","posts","places","offices","medals","prizes","named","roles","assign","seats","different jobs","rank","officers","no ties","different tasks","distinct","schedule","distribution","shifts","order matters","no repeats","different","ways","permutation","without repetition","without reuse","winners","awarded","slots","titles","one per","candidates","ranking"],
    groups:["committee","group","subset","select","choose","required","mandatory","fixed members","guaranteed","must include","team","must be","already","order is irrelevant","must contain","compulsory","teams","preselected","includes","including","contains","chosen","chosen in advance","selections","reserved"],
    size:["sizeof","bytes","array","matrix","dimensions","rectangular","elements","columns","grid","total memory","packed","cells","2d"],
    setbit:["bit","mask","flag","flagged","flags","unsigned","binary","<<","bitwise","least significant","decimal","on or off","highest bit"],
    pages:["pages","page","page size","page is","per page","page holds","page has","page boundaries","page frames","page frame","one page","frames","chunks","blocks","physical memory","bytes","block size","allocated","allocation","minimum number","whole pages","virtual memory"],
    line:["cache","mapped","cache line","set index","mapped cache","direct mapping","index bits","memory line","cache lines"],
    permit:["semaphore","permits","semaphores","signals","acquire","release","decrements","post","waits"],
    rr:["quantum","slice","round robin","round-robin","scheduler","cpu","bursts","single-core","dispatcher","ready","preemption","time slice","cycles","tasks","cpu time","processes","rotate","turns"],
    tree:["perfect","every level","doubles","every leaf","full binary","two children","hierarchy","levels","twice","all leaves","perfect binary","every depth","internal nodes","deepest"],
    edges:["undirected","degree","network","vertices","connected","each vertex","links","neighbors","neighbours","handshakes","connections","each node","each pair","partners","opponents","exchanges","meetings","pair","matches","participants","collaborates","teams","two endpoints","directly","each other","bidirectional","mutual","peers","friends","each machine"],
    upper:["upper_bound","upper bound","greater than","sorted","insertion","nondecreasing","larger than","inserted","strictly greater","ascending","exceeds","index","zero-based","cheaper","more","ordered","lower","after","higher","larger","expensive","greater","ties","equal"],
    merge:["merge","merging","comparisons","combining","interleave","interleaving","two sorted","worst-case","largest possible"],
    front:["ring","buffer","wraparound","fifo","pointer","wrap","circular","dequeue","head","modulo","positions","wrapping","front","tail","wraps","reading","removed"],
    tlb:["tlb","lookaside","lookup","hit rate","translation","page table","hit","ram","latency","address translation","effective","nanoseconds"],
    count:["count(","null","column","non-null","nonempty","nonempty values","nulls","missing","populated","count","counted","values","blank","contains null","not null"],
    inner:["inner join","join","join on","matches every","matching key","cartesian","same code","same key","joined","inner","matching","matches","combination","pairs of rows","pairing","both tables","same value","keys"],
    outer:["left join","left outer","unmatched","left table","join","without matches","no match","left","not matched","all left","no matches","match nothing","additional"],
    having:["having","group by","groups","aggregate"],
    page:["offset","limit","fetch","pagination","paged","page of","skip","rows after","first rows","skips","skipping","discard","discards","cursor","previous","maximum","records","next","query","result set","requests","returned","sql"],
    multiset:["indistinguishable","sequences","identical","arrangements","rearrange","reorder","permutations","copies","anagrams","strings","letters","same colour","repeated","letter","types","arranged","orders","sequence","different orders","rearrangements","type","permutation"],
    circle:["circular","around","rotations","circle","round table","rotating","rotation","cyclic","cycles","cycle","circulation","starting point","necklace","equivalent","rotated","same order","ring","seated"],
    draw:["without replacement","numerator","fraction","different colours","different colors","different types","reduced","one of each","reduced fraction","distinct colours","two draws","without returning","replacement","different kinds","coprime","lowest terms"],
    once:["exactly one","precisely one","just one","only one","single success","one success","only once","exactly once","precisely once"],
    union:["at least one","either","or both","union","inclusive","or","one or more","at least","one or both","percentage","combined","sets","total","overlap"],
    conditional:["given","among","neither","conditional","also","known to","of those","selected from","condition","conditioned","subset","share of"],
    expectation:["expected","expectation","on average","mean number","average number","expect","average","long run","predicted","expected value","mean","expected count"],
    faster:["throughput","faster","speed","rate increases","increase","risen","percent faster","per minute","production rate","speedup","more per","% more","rose","increased","improved","faster than","upgrade","time saved","more","minutes","rate","boost","productivity"],
    stages:["then leaves","remaining","remainder","takes over","rest","stops","left","replaces","alone","after","second","finishes","left over","then","replaced","replacing","slower","second worker","remaining work","followed","takes charge"],
    flow:["tank","drain","holds","reservoir","pool","leaves","empty","net rate","fill","leak","inflow","outflow","litres","liters","capacity","currently","already","net","existing","full","per hour","leaving","receives","ships","occupied","removed","units","initially","simultaneously","available","water","flows"]
  };
  const contrasts={
    roles:"Có đổi kết quả khi hai người đổi vị trí không? Nếu có, cần phân biệt vai trò. Shift trong lịch trực là ca làm, còn shift với toán hạng nguyên mới là dịch bit.",
    groups:"Nếu chọn một nhóm và đổi chỗ không thay đổi kết quả thì dùng tổ hợp. Loại những người đã chắc chắn có tên trước khi tính.",
    tree:"Chỉ áp dụng công thức 2^h−1 nếu mọi tầng đều đầy. Cây cân bằng chiều cao vẫn có thể thiếu nút.",
    upper:"Xác định đề hỏi vị trí đầu tiên lớn hơn hay lớn hơn hoặc bằng. Hai câu này khác nhau khi có phần tử trùng.",
    work:"Khi thay số người cho cùng khối lượng, giữ nguyên tổng giờ công. Khi hai nguồn cùng làm và biết năng suất từng nguồn, cộng tốc độ.",
    rr:"Hai tiến trình đến cùng lúc vẫn dùng chung một CPU. Chỉ cộng tốc độ khi tài nguyên thực sự chạy song song.",
    expectation:"Phân biệt số lần thành công trung bình với xác suất chỉ thành công đúng một lần.",
    inner:"Đếm các cặp khớp theo khóa rồi mới xét COUNT. Hai bảng có khóa trùng có thể tạo nhiều dòng hơn tổng số dòng ban đầu.",
    repeat:"Cận dừng loại trừ không phải một lượt. Viết ra ba giá trị đầu và giá trị cuối hợp lệ để kiểm lỗi lệch một."
  };
  for(const c of cards){
    c.markers=[...new Set(markers[c.id]||[])];
    c.specific={
      permit:["semaphore","semaphores"],line:["cache"],reference:["reference","alias","&"],
      tlb:["tlb","page table"],rr:["quantum","round robin","round-robin"],
      count:["count("],inner:["join"],outer:["left join","left outer"],having:["having"],
      circle:["rotations","around","clockwise"],expectation:["expected","expectation"],
      once:["exactly one","only one"],roles:["roles","ranked"],groups:["mandatory","committee"],
      setbit:["bit","mask","flags"],stages:["takes over","remaining"],merge:["merge","merging"]
    }[c.id]||[];
    if(contrasts[c.id])c.rule+=" "+contrasts[c.id];
  }
  // The bounds are visible in each lesson and checked before executing any
  // candidate. Do not use a worked example beyond its stated domain.
  const domains={
    streak:"a.size()==b.size() && k>=0",
    complement:"a.size()==b.size()",
    pairing:"k>=0",
    equalPrefix:"a.size()==b.size() && k>0 && k<=100000",
    window:"a.size()==b.size() && k>=0 && all_of(a.begin(),a.end(),[](ll x){return x>=0;})",
    cover:"b.empty() && k>0",
    deadlines:"a.size()==b.size() && k>0 && k<=100 && all_of(a.begin(),a.end(),[](ll d){return d>0;})",
    paths:"a.size()==b.size() && k>0 && k<=50000 && all_of(a.begin(),a.end(),[&](ll x){return x>=0 && x<k;}) && all_of(b.begin(),b.end(),[&](ll x){return x>=0 && x<k;})",
    bitCycles:"a.empty() && b.empty() && k>=0 && k<=2147483647",
    cooldown:"a.size()==b.size() && a.size()<=500 && k>=0 && k<=50 && all_of(b.begin(),b.end(),[](ll x){return x>=0;})",
    rankDist:"k>0 && (ll)(a.size()*b.size())>=k",
    grid:"!a.empty() && a.size()==b.size() && k>0 && a.size()%k==0 && all_of(b.begin(),b.end(),[](ll x){return x==0 || x==1;}) && all_of(a.begin(),a.end(),[](ll x){return x>=0;})",
    partition:"b.empty() && a.size()<=400 && k>=1 && k<=(ll)a.size()"
  };
  for(const c of cards)if(c.mode==="program"){
    c.code="if(!("+domains[c.id]+")) return LLONG_MIN;\n"+c.code;
  }

  const forBlock=b=>b?.planVersion===2 ? cards.filter(c=>c.at===b.kind||c.at===b.id) : [];
  return {cards,forBlock};
})();
