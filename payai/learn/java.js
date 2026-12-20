"use strict";
// The examples run as single Java 21 source files. Keep their expected outputs next to the inputs.
const PayJava=[
[`int[] a={2,7,11,15};
var seen=new HashMap<Integer,Integer>();
for(int i=0;i<a.length;i++){
  Integer j=seen.get(9-a[i]);
  if(j!=null){ System.out.println(j+" "+i); break; }
  seen.put(a[i],i);
}`, "0 1"],
[`String s="A,b,a";
int i=0,j=s.length()-1;
boolean ok=true;
while(i<j){
  char a=s.charAt(i),b=s.charAt(j);
  if(!Character.isLetterOrDigit(a)){ i++; continue; }
  if(!Character.isLetterOrDigit(b)){ j--; continue; }
  if(Character.toLowerCase(a)!=Character.toLowerCase(b)){
    ok=false; break;
  }
  i++; j--;
}
System.out.println(ok);`,"true"],
[`String s="abba";
var last=new HashMap<Character,Integer>();
int left=0,best=0;
for(int i=0;i<s.length();i++){
  Integer before=last.put(s.charAt(i),i);
  if(before!=null) left=Math.max(left,before+1);
  best=Math.max(best,i-left+1);
}
System.out.println(best);`,"2"],
[`var stack=new ArrayDeque<Character>();
boolean ok=true;
for(char c:"([{}])".toCharArray()){
  int i="([{".indexOf(c);
  if(i>=0) stack.push(")]}".charAt(i));
  else if(stack.isEmpty() || stack.pop()!=c){
    ok=false; break;
  }
}
System.out.println(ok && stack.isEmpty());`,"true"],
[`int[] a={1,3,7,9};
int lo=0,hi=a.length,target=7;
while(lo<hi){
  int mid=lo+(hi-lo)/2;
  if(a[mid]<target) lo=mid+1;
  else hi=mid;
}
System.out.println(lo<a.length && a[lo]==target ? lo : -1);`,"2"],
[`record Node(int x,Node left,Node right){}
var q=new ArrayDeque<Node>();
q.add(new Node(1,new Node(2,null,null),new Node(3,null,null)));
var levels=new ArrayList<List<Integer>>();
while(!q.isEmpty()){
  var row=new ArrayList<Integer>();
  for(int n=q.size();n>0;n--){
    var v=q.remove(); row.add(v.x());
    if(v.left()!=null) q.add(v.left());
    if(v.right()!=null) q.add(v.right());
  }
  levels.add(row);
}
System.out.println(levels);`,"[[1], [2, 3]]"],
[`int[][] intervals={{1,3},{2,6},{8,9}};
Arrays.sort(intervals,Comparator.comparingInt(a->a[0]));
var out=new ArrayList<int[]>();
for(int[] a:intervals){
  if(out.isEmpty() || out.getLast()[1]<a[0]) out.add(a.clone());
  else out.getLast()[1]=Math.max(out.getLast()[1],a[1]);
}
System.out.println(Arrays.deepToString(out.toArray()));`,"[[1, 6], [8, 9]]"],
[`var freq=new HashMap<Integer,Integer>();
for(int x:new int[]{1,1,1,2,2,3}) freq.merge(x,1,Integer::sum);
var q=new PriorityQueue<Integer>(
  Comparator.<Integer>comparingInt(freq::get)
    .thenComparing(Comparator.reverseOrder()));
for(int x:freq.keySet()){
  q.add(x);
  if(q.size()>2) q.remove();
}
var out=new ArrayDeque<Integer>();
while(!q.isEmpty()) out.addFirst(q.remove());
System.out.println(out);`,"[1, 2]"],
[`int[][] a={{1,2,3},{4,5,6}};
int t=0,b=a.length-1,l=0,r=a[0].length-1;
var out=new ArrayList<Integer>();
while(l<=r && t<=b){
  for(int j=l;j<=r;j++) out.add(a[t][j]);
  t++;
  for(int i=t;i<=b;i++) out.add(a[i][r]);
  r--;
  if(t<=b) for(int j=r;j>=l;j--) out.add(a[b][j]);
  b--;
  if(l<=r) for(int i=b;i>=t;i--) out.add(a[i][l]);
  l++;
}
System.out.println(out);`,"[1, 2, 3, 6, 5, 4]"],
[`int[][] board=new int[9][9]; // 0 là ô trống
board[0][0]=board[0][5]=7;
var seen=new HashSet<String>();
boolean ok=true;
for(int i=0;i<9;i++) for(int j=0;j<9;j++){
  int n=board[i][j];
  if(n==0) continue;
  int box=i/3*3+j/3;
  ok &= seen.add("r"+i+":"+n)
     && seen.add("c"+j+":"+n)
     && seen.add("b"+box+":"+n);
}
System.out.println(ok);`,"false"],
[`record Entry(int x,int min){}
var s=new ArrayDeque<Entry>();
for(int x:new int[]{3,1,1}){
  int m=s.isEmpty()?x:Math.min(x,s.peek().min());
  s.push(new Entry(x,m));
}
s.pop();
System.out.println(s.peek().min());`,"1"],
[`int prev=0,best=0;
for(int x:new int[]{2,7,9,3,1}){
  int next=Math.max(best,prev+x);
  prev=best;
  best=next;
}
System.out.println(best);`,"12"],
[`var q=new PriorityQueue<Integer>();
int k=3;
for(int x:new int[]{4,5,8,2,3}){
  q.add(x);
  if(q.size()>k) q.remove();
}
if(q.size()==k) System.out.println(q.element());`,"4"],
[`var set=new HashSet<Long>();
for(int x:new int[]{100,4,200,1,3,2}) set.add((long)x);
int best=0;
for(long x:set){
  if(set.contains(x-1)) continue;
  int len=1;
  while(set.contains(x+len)) len++;
  best=Math.max(best,len);
}
System.out.println(best);`,"4"],
[`String key="ab",s="eidbaooo"; // chỉ a đến z
int[] target=new int[26],freq=new int[26];
for(char c:key.toCharArray()) target[c-'a']++;
boolean found=false;
for(int i=0;i<s.length();i++){
  freq[s.charAt(i)-'a']++;
  if(i>=key.length()) freq[s.charAt(i-key.length())-'a']--;
  if(Arrays.equals(target,freq)){ found=true; break; }
}
System.out.println(found);`,"true"],
[`int[][] next={{1},{2},{}}; // A→B→C
int[] in=new int[next.length];
for(int[] row:next) for(int j:row) in[j]++;
var q=new ArrayDeque<Integer>();
for(int i=0;i<in.length;i++) if(in[i]==0) q.add(i);
int count=0;
while(!q.isEmpty()){
  int i=q.remove(); count++;
  for(int j:next[i]) if(--in[j]==0) q.add(j);
}
System.out.println(count==next.length);`,"true"],
[`String jobs="AAABBB";
int cooldown=2;
int[] freq=new int[26];
for(char c:jobs.toCharArray()) freq[c-'A']++;
int max=Arrays.stream(freq).max().orElse(0);
long ties=Arrays.stream(freq).filter(f->f==max).count();
long slots=(max-1L)*(cooldown+1)+ties;
System.out.println(jobs.isEmpty()?0:Math.max(jobs.length(),slots));`,"8"],
[`// accessOrder=true đặt khóa vừa đọc ở cuối.
var cache=new LinkedHashMap<String,Integer>(4,.75f,true){
  protected boolean removeEldestEntry(Map.Entry<String,Integer> e){
    return size()>2;
  }
};
cache.put("A",1); cache.put("B",2);
cache.get("A");
cache.put("C",3);
System.out.println(cache.keySet());`,"[A, C]"]
].map(([body,result])=>({
 code:`import java.util.*;
class Demo {
  public static void main(String[] args) {
${body.split("\n").map(line=>"    "+line).join("\n")}
  }
}`,result}));
