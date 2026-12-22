"use strict";
// These are reader examples. They never run on the game page or touch learner state.
function labFor(t){
 const n=t.n,units=[];
 const add=(title,note,code)=>units.push({title,note,code});
 if(n<=6||n===10||n===11||n>=15)add("Java 21 · Maven trên Windows","Chạy ở thư mục chứa pom.xml và Maven Wrapper. Tạo dự án trong IDE bằng Spring Initializr, chọn Maven, Java 21, Spring Web và Validation. Giữ cùng phiên bản Spring Boot cho toàn dự án. Mỗi đoạn Java là phần cần đặt vào lớp tương ứng, dùng chức năng import của IDE. Các lệnh HTTP giả định môi trường lab cục bộ đã khởi động.",String.raw`java -version
.\mvnw.cmd -v
.\mvnw.cmd test
.\mvnw.cmd spring-boot:run
# Mở PowerShell thứ hai
curl.exe -i http://localhost:8080/api/status`);
 if(n===1||n===2)add("Thử HTTP bằng PowerShell","Dùng sau khi đã thêm route POST. Dữ liệu mẫu chỉ có hiệu lực khi A và B đã tồn tại nếu bật kiểm DB. Dùng cửa sổ test độc lập, thay amountMinor bằng −1 để kiểm lỗi.",`$body = @{from='A';to='B';amountMinor=30;currency='VND'} | ConvertTo-Json
Invoke-RestMethod -Method Post -Uri http://localhost:8080/api/transfers -ContentType application/json -Body $body`);
 if(n<=2)add("Tự kiểm bằng MockMvc","Trong lớp test có JUnit Jupiter và Spring Test, thay tên controller khi cần. Đây là phép thử riêng lớp HTTP, chưa khởi động PostgreSQL.",`import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
import org.junit.jupiter.api.Test;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
class StatusTest {
  @Test void returnsStatus() throws Exception {
    var mvc = MockMvcBuilders.standaloneSetup(new StatusController()).build();
    mvc.perform(get("/api/status")).andExpect(status().isOk())
       .andExpect(jsonPath("$.service").value("PayAI"))
       .andExpect(jsonPath("$.status").value("UP"));
  }
}`);
 if(n===1&&t.i===3)add("Workflow đầy đủ để đối chiếu","Lưu dưới .github/workflows/verify.yml ở repo thực hành. Có thể kiểm lệnh Maven ở máy trước khi đưa workflow lên dịch vụ CI.",`name: verify
on: pull_request
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: '21'
      - run: ./mvnw -B verify`);
 if(n>=2&&n<=6||n===11||n===12||n===14||n===15||n===16||n===18)add("PostgreSQL · DB thử độc lập","Tạo compose.yaml trong thư mục lab mới nếu chưa có DB. Đặt biến môi trường PAYAI_LAB_PASSWORD chỉ dành cho DB thử trong terminal chạy Compose và trong cấu hình chạy ứng dụng cục bộ. Trên PowerShell 7 dùng $env:PAYAI_LAB_PASSWORD = Read-Host -MaskInput để nhập kín. Không ghi giá trị vào repo. Ứng dụng chạy trên máy dùng jdbc:postgresql://localhost:55432/payai_lab với user lab. Trong mạng Compose dùng db:5432.",`services:
  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: payai_lab
      POSTGRES_USER: lab
      POSTGRES_PASSWORD: \${PAYAI_LAB_PASSWORD:?Set PAYAI_LAB_PASSWORD}
    ports: ["127.0.0.1:55432:5432"]
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U lab -d payai_lab"]
      interval: 5s
      timeout: 3s
      retries: 12
# Terminal tại thư mục lab
# docker compose up -d db
# docker compose exec db psql -U lab -d payai_lab`);
 if(n===2)add("Kết nối và dữ liệu ban đầu","Đặt ba thuộc tính đầu trong application.properties của profile lab. Thêm spring-boot-starter-jdbc, driver org.postgresql:postgresql, Flyway và org.flywaydb:flyway-database-postgresql qua Maven theo phiên bản Boot. Đưa INSERT vào psql trên DB thử sau V1, chỉ chạy một lần.",`spring.datasource.url=jdbc:postgresql://localhost:55432/payai_lab
spring.datasource.username=lab
spring.datasource.password=\${PAYAI_LAB_PASSWORD}

# Trong psql
INSERT INTO accounts(id,balance) VALUES ('A',100), ('B',20);`);
 if(n===2&&t.i===3)add("Cấu hình kiểm thử tích hợp","Đặt plugin trong build/plugins của pom.xml dùng Spring Boot parent có quản lý phiên bản plugin. Xác nhận có *IT trong báo cáo. Cú pháp container bên trên dùng Testcontainers 1.x, module org.testcontainers:postgresql và org.testcontainers:junit-jupiter cùng phiên bản.",`<plugin>
  <groupId>org.apache.maven.plugins</groupId>
  <artifactId>maven-failsafe-plugin</artifactId>
  <executions><execution><goals>
    <goal>integration-test</goal><goal>verify</goal>
  </goals></execution></executions>
</plugin>`);
 if(n===3&&t.i===1)add("Kiểm issuer, hạn và audience bằng token thử","Trong src/test/java, dùng JUnit 5, starter OAuth2 Resource Server và Spring Boot Test. Đoạn này kiểm bộ ký và decoder thật trong một JVM. Khóa riêng chỉ ở RAM trong test. Để kiểm HTTP, dùng cùng decoder làm bean của cấu hình test, bật oauth2ResourceServer với jwt, yêu cầu authenticated() trên route thử và gọi MockMvc với header Authorization là Bearer cộng khoảng trắng và token. Kỳ vọng 200, 401, 401. Đừng ghi header vào log.",`import java.security.*;
import java.security.interfaces.*;
import java.time.Instant;
import java.util.List;
import com.nimbusds.jose.jwk.RSAKey;
import com.nimbusds.jose.jwk.source.ImmutableJWKSet;
import com.nimbusds.jose.jwk.JWKSet;
import org.springframework.security.oauth2.core.*;
import org.springframework.security.oauth2.jwt.*;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class TokenTest {
  @Test void checkClaims() throws Exception {
    var gen = KeyPairGenerator.getInstance("RSA");
    gen.initialize(2048);
    var pair = gen.generateKeyPair();
    var pub = (RSAPublicKey) pair.getPublic();
    var key = new RSAKey.Builder(pub)
        .privateKey((RSAPrivateKey) pair.getPrivate()).build();
    var encoder = new NimbusJwtEncoder(new ImmutableJWKSet<>(new JWKSet(key)));
    var decoder = NimbusJwtDecoder.withPublicKey(pub).build();
    String issuer = "https://issuer.example.test";
    var audience = new JwtClaimValidator<List<String>>("aud",
        a -> a != null && a.contains("payai"));
    decoder.setJwtValidator(new DelegatingOAuth2TokenValidator<>(
        JwtValidators.createDefaultWithIssuer(issuer), audience));
    var now = Instant.now();
    java.util.function.BiFunction<String,Long,String> token = (aud,ttl) -> {
      var claims = JwtClaimsSet.builder().issuer(issuer).subject("alice")
          .audience(List.of(aud)).issuedAt(now.minusSeconds(900))
          .expiresAt(now.plusSeconds(ttl)).build();
      return encoder.encode(JwtEncoderParameters.from(claims)).getTokenValue();
    };
    assertEquals("alice",decoder.decode(token.apply("payai",300L)).getSubject());
    assertThrows(JwtException.class, () -> decoder.decode(token.apply("other",300L)));
    assertThrows(JwtException.class, () -> decoder.decode(token.apply("payai",-300L)));
  }
}`);
 if(n===3)add("Kiểm thử quyền không cần ID thật","Trong test dùng spring-security-test, MockMvc đã bật security, static import jwt từ SecurityMockMvcRequestPostProcessors. Ví dụ giả định T7 thuộc alice và chính sách trả 404. Mock này chỉ kiểm quyền. Để thử chữ ký ở C3.2, dùng JwtDecoder thật, khóa công khai lab và token thử có chữ ký tương ứng.",`mvc.perform(get("/api/transfers/T7")
    .with(jwt().jwt(j -> j.subject("alice"))))
    .andExpect(status().isOk());
mvc.perform(get("/api/transfers/T7")
    .with(jwt().jwt(j -> j.subject("binh"))))
    .andExpect(status().isNotFound());
mvc.perform(get("/api/transfers/T7"))
    .andExpect(status().isUnauthorized());`);
 if(n>=4&&n<=6)add("Fixture tối thiểu trong một phiên psql","Chỉ để thử SQL trên kết nối riêng. Bảng tạm che bảng cùng tên trong phiên này và biến mất khi ngắt kết nối. Để kiểm nhiều luồng hoặc chạy ứng dụng, dùng migration tương ứng trong DB thử riêng, không dùng bảng tạm.",`CREATE TEMP TABLE accounts(id text PRIMARY KEY,
 balance bigint NOT NULL CHECK(balance>=0), opening_balance bigint NOT NULL);
INSERT INTO accounts VALUES ('A',100,100),('B',20,20);
CREATE TEMP TABLE transfers(id text PRIMARY KEY, src text, dst text,
 amount bigint, status text);
INSERT INTO transfers VALUES ('T7','A','B',30,'PENDING');
CREATE TEMP TABLE entries(transfer_id text NOT NULL,account_id text NOT NULL,
 delta bigint NOT NULL, PRIMARY KEY(transfer_id,account_id));
-- Sau khi chạy ví dụ, kiểm trạng thái bằng hai câu sau
SELECT * FROM accounts ORDER BY id;
SELECT transfer_id,count(*),sum(delta) FROM entries GROUP BY transfer_id;`);
 if(n===5&&t.i===3){
   add("A/B · Khóa hàng và kiểm tra phiên bản","A dùng cách khóa của C4.2. B thêm cột version vào accounts bằng migration trong DB thử. Mọi đường ghi của B đều phải tăng version. Đọc đủ hai ví trong cùng transaction, kiểm quyền, số dư và tràn số, rồi cập nhật từng ví theo thứ tự ID cố định. SQL dưới đây dùng tham số đặt tên của Spring JDBC.",`-- B · thêm một lần trong migration
ALTER TABLE accounts ADD COLUMN version bigint NOT NULL DEFAULT 0;
-- Đọc cả hai phiên bản trước khi ghi
SELECT id,balance,version FROM accounts
 WHERE id IN (:src,:dst) ORDER BY id;
-- Lặp theo ID, với delta âm ở nguồn và dương ở đích
UPDATE accounts SET balance=balance+:delta, version=version+1
 WHERE id=:id AND version=:seen AND balance+:delta>=0;
-- Mỗi UPDATE phải tác động đúng 1 hàng.
-- Nếu thiếu, hủy CẢ transaction, đọc lại và phân loại lỗi.
-- Chỉ khi cả hai thành công mới ghi sổ và kết quả cùng transaction.
-- Retry từ bên ngoài transaction, dùng lại khóa ban đầu.`);
   add("Đọc p95, p99 và thông lượng","Đặt hàm trong lớp test Java. Dùng System.nanoTime() đo từ lúc gửi tới kết quả cuối, kể cả retry. Mỗi lệnh logic có một độ trễ, gồm cả lỗi và timeout đến lúc hết hạn. Đo thời gian cả lượt riêng từ lúc thả tải tới khi mọi lệnh kết thúc. Tính số lệnh POSTED duy nhất bằng truy vấn sau lượt đo.",`static double percentileMs(long[] nanos, int p) {
    if (nanos.length == 0 || p < 1 || p > 100)
        throw new IllegalArgumentException();
    var sorted = nanos.clone();
    java.util.Arrays.sort(sorted);
    int rank = (int)((p * (long) sorted.length + 99) / 100);
    return sorted[rank - 1] / 1_000_000.0;
}

static double tps(long uniquePosted, long elapsedNanos) {
    if (elapsedNanos <= 0) throw new IllegalArgumentException();
    return uniquePosted * 1e9 / elapsedNanos;
}

// Dữ liệu tự kiểm, không phải số đo PayAI
// 100 lệnh mất lần lượt 1..100 ms → p95=95 ms, p99=99 ms.
// 90 giao dịch đã ghi trong 2 giây → 45 TPS.
// Mỗi hàng báo cáo gồm
// mode,seed,requests,posted,seconds,TPS,p95_ms,p99_ms,
// retries,timeouts,errors,duplicates,drift`);
 }
 if(n===6&&t.i===3){
   const start={A:100,B:20,transferId:null,entries:[],outbox:[]},end={A:70,B:50,transferId:"T7",entries:[{wallet:"A",delta:-30,transferId:"T7"},{wallet:"B",delta:30,transferId:"T7"}],outbox:[{eventId:"E7",type:"TransferPosted",transferId:"T7"}]};
   const scenario=beforeRetry=>({firstKey:"K7",retryKey:"K7",returnedId:"T7",beforeRetry,afterRetry:end});
   add("week6.json · ví dụ hợp đồng","Dữ liệu mô phỏng để hiểu cấu trúc. Phải xuất trạng thái do test thật quan sát được vào file nộp. Trình kiểm tra nằm trong thư mục tools của repo học, không chạy trên trang game.",JSON.stringify({rollback:scenario(start),lostReply:scenario(end)},null,2));
 }
 if(n>=7&&n<=12){
 add("Python · chuẩn bị trên Windows","Dùng Python 3 trong thư mục lab, các lệnh cài gói chỉ để bạn tham khảo khi máy chưa có thư viện. Chọn đúng nhóm theo chương. Sau khi chạy, lưu phiên bản bằng python -m pip freeze. Bản CSV nhỏ và bộ lớn đều là dữ liệu mô phỏng.",String.raw`python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install pytest pandas numpy scikit-learn
# Từ chương 8
python -m pip install xgboost
# Từ chương 9
python -m pip install torch matplotlib
# Từ chương 10
python -m pip install onnx onnxscript onnxruntime`);
 add("Tạo tx.csv · 20 dòng có thể kiểm tay","Lưu thành sample.py rồi chạy python sample.py trong thư mục thực hành. Tổng A là 100, B là 110. Cột ts dùng UTC. Dùng tệp mô phỏng để học trước, thay bằng dữ liệu có điều kiện sử dụng phù hợp khi làm C7.2.",`import csv
with open("tx.csv","w",encoding="utf-8",newline="") as f:
    w=csv.writer(f)
    w.writerow(["id","wallet","amount","ccy","ts","label"])
    for i in range(20):
        ts=f"2026-01-{1+i//10:02}T09:{(i%10)*5:02}:00Z"
        w.writerow([i+1,"AB"[i%2],i+1,"VND",ts,int(i==6)])`);
 add("Bộ luyện 240 dòng · chuẩn bị X và y","Chạy một lần trong cùng notebook trước ví dụ dùng df, train, val, test hoặc X_train. Đây là dữ liệu giả. Nhãn dương là lúc tiền dồn vào cùng một ví trong một giờ, có thêm nhiễu. Xếp theo số tiền chỉ bắt được vài ca, mô hình phải hơn mốc đó. Không dùng số đo này để đánh giá phát hiện gian lận thật.",`import pandas as pd, numpy as np
i=np.arange(240)
df=pd.DataFrame(dict(id=i,wallet=np.where(i%2==0,"A","B"),
    ts=pd.date_range("2026-01-01",periods=240,freq="15min",tz="UTC"),
    amount=1+(i*37)%101,ccy="VND"))
def features(r):
    h=df[(df.wallet==r.wallet) & (df.ccy==r.ccy) &
         (df.ts>=r.ts-pd.Timedelta(hours=1)) & (df.ts<r.ts)]
    return [len(h),h.amount.sum(),np.log1p(r.amount)]
cols=["count","sum","log_amount"]
df[cols]=[features(r) for r in df.itertuples()]
risk=df["sum"]+df.amount+np.random.default_rng(7).normal(0,25,240)
df["label"]=(risk>=risk.quantile(0.88)).astype(int)
train,val,test=df.iloc[:96],df.iloc[96:192],df.iloc[192:]
X_train,X_val,X_test=[a[cols].to_numpy("float32") for a in (train,val,test)]
y_train,y_val,y_test=[a.label.to_numpy() for a in (train,val,test)]
r=df.iloc[12]`);
 if(n===7&&t.i===0)add("Kiểm chéo bằng SQL và thử dữ liệu lỗi","Chạy sau ví dụ chính trong cùng file Python. SQLite có sẵn trong Python chuẩn. Đối chiếu trên từng ví, sau đó thử thay amount của một dòng thành abc và chạy lại ví dụ chính để thấy ValueError.",`import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE tx(wallet TEXT, amount INTEGER)")
with open("tx.csv", encoding="utf-8", newline="") as f:
    db.executemany("INSERT INTO tx VALUES (?,?)",
        [(r["wallet"], int(r["amount"])) for r in csv.DictReader(f)])
check = dict(db.execute("SELECT wallet, SUM(amount) FROM tx GROUP BY wallet"))
assert check == dict(totals) == {"A":100,"B":110}
db.close()`);
 if(n===8&&t.i>0)add("Chuẩn bị hàm đo theo ngày","Dùng cùng quy tắc chọn với C8.1. Chạy sau bộ 240 dòng trong cùng notebook, rồi mới chạy ví dụ chính.",PayNotes["pay-w08-1"].code+(t.i===3?"\n"+PayNotes["pay-w08-3"].code:""));
 if(n===8&&t.i===2)add("So mô hình ở cùng ngân sách cảnh báo","Chạy sau ví dụ chính, hàm metrics của C8.1 và bộ dữ liệu ở trên. Dùng cùng validation có cả hai lớp. Ngưỡng 0,5 chỉ để minh họa. AP dùng tổng precision theo bước tăng recall, PR-AUC dưới đây nội suy hình thang. Đánh giá theo ngày tách riêng khỏi chỉ số toàn tập.",`from sklearn.metrics import (precision_recall_curve, auc,
    average_precision_score, precision_score, recall_score,
    confusion_matrix)
from xgboost import XGBClassifier
models = {
    "logistic": make_pipeline(StandardScaler(), LogisticRegression(random_state=7)),
    "balanced": m,
    "boost": XGBClassifier(n_estimators=30, max_depth=3,
                           random_state=7, n_jobs=1)
}
for name, model in models.items():
    model.fit(X_train, y_train)
    score = model.predict_proba(X_val)[:, 1]
    precision, recall, _ = precision_recall_curve(y_val, score)
    pred = score >= 0.5
    print(name, "AP", average_precision_score(y_val, score),
          "PR-AUC", auc(recall, precision))
    print(precision_score(y_val, pred, zero_division=0),
          recall_score(y_val, pred), confusion_matrix(y_val, pred))
    scored = val.assign(score=score)
    for day, group in scored.groupby(scored.ts.dt.date):
        print(day, metrics(group, k=20))`);
 if(n>=9)add("PyTorch · batch trên CPU","Dùng sau bộ 240 dòng. Tính thống kê chỉ trên train, giữ mean và scale cùng model. Tập 100 mẫu tích hợp dưới đây là probe kỹ thuật. Không dùng để chọn model.",`import torch
from torch import nn
from torch.utils.data import TensorDataset, DataLoader
torch.manual_seed(7)
mean=X_train.mean(0)
scale=X_train.std(0)
scale[scale==0]=1
x=torch.from_numpy((X_train-mean)/scale)
y=torch.tensor(y_train,dtype=torch.float32).reshape(-1,1)
loader=DataLoader(TensorDataset(x,y),batch_size=16,shuffle=True)
z=((df[cols].to_numpy("float32")[:100]-mean)/scale).astype("float32")
net=nn.Sequential(nn.Linear(x.shape[1],8),nn.ReLU(),nn.Linear(8,1))
# Tách riêng ví dụ hai hàng ở C9.1–2 khỏi notebook này.`);
 if(n>=9&&(n>9||t.i>=1))add("Huấn luyện đến checkpoint rồi thử lại","Chạy sau batch CPU với ba đặc trưng. Chọn epoch theo average precision (AP) trên validation, dừng sau mười lượt không tăng. Với 240 dòng mô phỏng, kết quả chỉ giúp kiểm luồng dữ liệu. Giữ nguyên test cho đến khi đã chốt mô hình.",`from copy import deepcopy
from sklearn.metrics import average_precision_score
xv=torch.from_numpy(((X_val-mean)/scale).astype("float32"))
opt=torch.optim.Adam(net.parameters(),lr=0.01)
loss_fn=nn.BCEWithLogitsLoss()
best, stale, state = -1, 0, None
for epoch in range(60):
    net.train()
    for xb,yb in loader:
        opt.zero_grad()
        loss=loss_fn(net(xb),yb)
        loss.backward()
        opt.step()
    net.eval()
    with torch.no_grad():
        pred=torch.sigmoid(net(xv)).flatten().numpy()
    ap=average_precision_score(y_val,pred)
    print(epoch,loss.item(),ap)
    if ap>best:
        best,stale,state=ap,0,deepcopy(net.state_dict())
    else:
        stale+=1
        if stale>=10: break
assert state is not None
net.load_state_dict(state)
net.eval()
torch.save(state,"best.pt")
np.savez("contract.npz",cols=cols,mean=mean,scale=scale)
assert z.shape==(100,3)`);
 if(n===10&&t.i>=2)add("Tạo tệp cho Java và kết quả chuẩn","Chạy sau checkpoint trong cùng notebook. Cột cuối của probe.csv là logit tham chiếu từ PyTorch. Java đọc ba số float đầu mỗi hàng để gọi model.onnx, rồi so logit với cột cuối. Nếu dùng Scorer.score, so với sigmoid của cột cuối.",PayNotes["pay-w10-2"].code+'\nnp.savetxt("probe.csv",np.column_stack((z,ref)),delimiter=",",fmt="%.9g")');
 }
 if(n===10||n===11)add("ONNX Runtime · lớp bọc Java","Thêm artifact com.microsoft.onnxruntime:onnxruntime tương thích opset đã chọn, dùng Java 21. Khởi tạo Scorer lúc khởi động. Đóng khi tắt dịch vụ. Mẫu một hàng nhận dữ liệu đã chuẩn hóa.",`import ai.onnxruntime.*;
import java.util.Map;
class Scorer implements AutoCloseable {
  final OrtEnvironment env = OrtEnvironment.getEnvironment();
  final OrtSession session;
  Scorer(String path) throws OrtException {
    try (var options=new OrtSession.SessionOptions()) {
      session=env.createSession(path,options);
    }
  }
  double score(float[] row) throws OrtException {
    try(var t=OnnxTensor.createTensor(env,new float[][] {row});
        var result=session.run(Map.of("x",t))) {
      float logit=((float[][])result.get(0).getValue())[0][0];
      return 1.0/(1.0+Math.exp(-logit));
    }
  }
  public void close() throws OrtException { session.close(); }
}`);
 if(n>=13&&n<=15)add("k6 · ghi một lượt đo","Dùng k6 đã có trên máy và API lab do bạn kiểm soát. Mẫu chỉ kiểm HTTP cục bộ. Khi đo luồng chuyển tiền hãy dùng endpoint thật của bài và môi trường dữ liệu tách biệt. Ghi commit và seed cho mỗi lượt.",`import http from "k6/http";
import {check} from "k6";
export const options={summaryTrendStats:["avg","med","p(95)","p(99)"],
  scenarios:{api:{executor:"constant-arrival-rate",rate:10,
    timeUnit:"1s",duration:"60s",preAllocatedVUs:20}}};
export default function(){
  const r=http.get("http://127.0.0.1:8080/api/status");
  check(r,{"status 200": v=>v.status===200});
}
// Lưu thành load.js, chạy k6 run --summary-export=run-A1.json load.js`);
 if(n===15||n===11)add("Dữ liệu phân trang có điểm bằng nhau","Chạy trong psql riêng. Khi thử truy vấn có tham số, thay run_id bằng 'R1', :s bằng 8 và :id bằng 'B'.",`CREATE TEMP TABLE daily_scores(
 run_id text,event_id text,score real,PRIMARY KEY(run_id,event_id));
INSERT INTO daily_scores VALUES
 ('R1','A',9),('R1','B',8),('R1','C',8),('R1','D',7),('R1','E',6);
SELECT * FROM daily_scores ORDER BY score DESC,event_id LIMIT 2;`);
 if(n===16)add("Compose · thêm vào services cạnh db","Ví dụ cho một image có hai profile api và worker. Cần khai báo đúng profile trong mã của bạn, để worker kích hoạt consumer và API chỉ phục vụ HTTP. Chạy migration trước khi worker đọc. Không dùng cấu hình lab cho môi trường thật.",`  api:
    build: .
    environment: &lab
      SPRING_DATASOURCE_URL: jdbc:postgresql://db:5432/payai_lab
      SPRING_DATASOURCE_USERNAME: lab
      SPRING_DATASOURCE_PASSWORD: \${PAYAI_LAB_PASSWORD:?Set PAYAI_LAB_PASSWORD}
      SPRING_PROFILES_ACTIVE: api
    ports: ["127.0.0.1:8080:8080"]
    depends_on:
      db: {condition: service_healthy}
  worker:
    build: .
    environment:
      <<: *lab
      SPRING_PROFILES_ACTIVE: worker
    depends_on:
      db: {condition: service_healthy}
# Khởi động theo thứ tự sau để chờ migration của API
# docker compose up -d --build db api
# Kiểm tra status rồi chạy docker compose up -d --build worker`);
 if(n>=17)add("Hồ sơ thực hành · mẫu ghi chép","Tạo một bản ghi riêng cho lần chạy của bạn. Các số trong ví dụ chỉ mô tả một cách trình bày, không dùng làm thành tích.",`Bối cảnh · Mất phản hồi sau khi T7 đã commit
Giả thuyết · Gửi lại cùng key không ghi thêm
Cách thử · Chạy ca lostReply, truy vấn theo transfer_id
Quan sát mẫu · Một ID, hai bút toán, một event
Giới hạn · Một DB local, chưa đo nhiều vùng
Bước tiếp · Nhờ người khác chạy từ thư mục trống`);
 if(t.check){
  const {key,minutes}=t.check;
  const [title,note,code]=checkExamples[key];
  units.unshift({title:"Tự kiểm "+key+" · "+minutes+" phút · "+title,note,code});
 }
 return units;
}

const checkExamples={
 A:["Định danh và giá trị","Chạy trong JShell với Java 21. Dự đoán ba kết quả rồi thử lại với DTO của C1.2. Hai bản ghi khác đối tượng vẫn bằng nhau khi mọi thành phần bằng nhau. Map cần khóa có equals và hashCode nhất quán. Dùng DTO này để học phép so sánh, không dùng nó làm khóa chống lặp thanh toán.",`record Req(String from, String to, long amountMinor, String currency) {}
var a = new Req("A","B",30,"VND");
var b = new Req("A","B",30,"VND");
System.out.println(a == b);                       // false
System.out.println(a.equals(b));                  // true
System.out.println(java.util.Map.of(a,"T7").get(b)); // T7`],
 B:["Chẩn đoán thiếu bean","Dùng spring-boot-starter-test. Đặt hai kiểu và phương thức sau trong lớp test JUnit 5. ApplicationContextRunner chỉ tạo context thử. Lần đầu phải thấy NoSuchBeanDefinitionException ở gốc. Lần sau Spring nối được constructor với Store. Lặp lại trên service thật và ghi tên dependency bị thiếu.",`interface Store {}
static class Transfers {
  final Store store;
  Transfers(Store store) { this.store = store; }
}
@org.junit.jupiter.api.Test
void wiring() {
  var app = new org.springframework.boot.test.context.runner.ApplicationContextRunner()
      .withBean(Transfers.class);
  app.run(c -> org.assertj.core.api.Assertions.assertThat(c.getStartupFailure())
      .hasRootCauseInstanceOf(
          org.springframework.beans.factory.NoSuchBeanDefinitionException.class));
  app.withBean(Store.class, () -> new Store() {})
      .run(c -> org.junit.jupiter.api.Assertions.assertSame(
          c.getBean(Store.class), c.getBean(Transfers.class).store));
}`],
 C:["Hai phiên cùng rút 80","Chỉ dùng DB lab riêng và bảng dùng chung mới, không dùng bảng tạm theo phiên. Mở hai cửa sổ psql. Làm theo chú thích, chạy từng câu riêng. Với READ COMMITTED, sau khi chờ phiên A, B kiểm lại điều kiện trên số dư mới. Khi áp dụng vào service, chỉ ghi cặp bút toán và cộng ví đích nếu trừ thành công trong cùng transaction. Chạy lại cả ca thiếu tiền của bài chính.",`-- A, ngoài transaction
CREATE TABLE lab_debit(id int PRIMARY KEY, balance int NOT NULL);
INSERT INTO lab_debit VALUES (1,100);
-- A và B đều chạy hai câu dưới trước khi ai ghi
BEGIN ISOLATION LEVEL READ COMMITTED;
SELECT balance FROM lab_debit WHERE id=1;
-- A rồi B đều ghi kết quả tự tính 100 - 80
UPDATE lab_debit SET balance=20 WHERE id=1;
-- COMMIT ở A, đợi B hết chờ rồi COMMIT ở B
COMMIT;
-- Cả hai thấy UPDATE 1 dù số dư chỉ giảm một lần.
-- A, ngoài transaction
UPDATE lab_debit SET balance=100 WHERE id=1;
-- A rồi B, chưa commit A cho tới khi B bắt đầu chờ
BEGIN ISOLATION LEVEL READ COMMITTED;
UPDATE lab_debit SET balance=balance-80
 WHERE id=1 AND balance>=80 RETURNING balance;
-- A trả 20, COMMIT A. B trả 0 dòng, ROLLBACK B.
-- Ở A xác nhận balance=20, đối chiếu thêm sổ của service.`],
 D:["Đối chiếu Stream với SQL","Trong JShell dùng ba dòng trích từ hai giao dịch. Đây là mẫu nhóm theo ví, không phải toàn bộ sổ kép. List giữ từng dòng, Map tra tổng theo ví. Chạy phần cuối ở psql. Cả hai phải ra A = −20, B = 30. Thử thêm ví C chưa có bút toán và giải thích vì sao cần LEFT JOIN ở bài chính.",`record Entry(String wallet, long delta) {}
var rows = java.util.List.of(new Entry("A",-30),new Entry("B",30),new Entry("A",10));
var totals = rows.stream().collect(java.util.stream.Collectors.groupingBy(
    Entry::wallet, java.util.stream.Collectors.summingLong(Entry::delta)));
System.out.println(totals);

-- Trong psql
SELECT wallet, SUM(delta) FROM
 (VALUES ('A',-30),('B',30),('A',10)) AS e(wallet,delta)
 GROUP BY wallet ORDER BY wallet;`],
 E:["Khi hàng đợi đã đầy","Lưu thành Demo.java, chạy java Demo.java. Chốt giữ E1 để E2 chắc chắn chiếm ô chờ. E3 phải bị từ chối, tiếp tục ở trạng thái chờ và chỉ được xác nhận khi xử lý thành công. Thay tập trong RAM bằng trạng thái bền của outbox khi đối chiếu worker thật. Kiểm cả trường hợp tiến trình dừng trước xác nhận.",`import java.util.concurrent.*;
class Demo {
  public static void main(String[] args) throws Exception {
    var pending = ConcurrentHashMap.<String>newKeySet();
    pending.addAll(java.util.List.of("E1","E2","E3"));
    var start = new CountDownLatch(1);
    try (var pool = new ThreadPoolExecutor(1,1,0,TimeUnit.SECONDS,
        new ArrayBlockingQueue<>(1), new ThreadPoolExecutor.AbortPolicy())) {
      var first = pool.submit(() -> { start.await(); return pending.remove("E1"); });
      var next = pool.submit(() -> pending.remove("E2"));
      try {
        pool.execute(() -> pending.remove("E3"));
        throw new AssertionError("expected rejection");
      } catch (RejectedExecutionException expected) {
        System.out.println(pending.contains("E3")); // true
      } finally { start.countDown(); }
      first.get(); next.get();
      pool.submit(() -> pending.remove("E3")).get();
      System.out.println(pending.isEmpty()); // true
    }
  }
}`],
 F:["Phân biệt cấp phát và dữ liệu còn sống","Đọc pay.jfr từ bài chính. Trong GCHeapSummary, so heapUsed tại các bản ghi After GC cùng điều kiện tải và cùng loại GC. Với ObjectAllocationSample, tìm stack có trọng số cao. Đây là mẫu cấp phát, không phải tổng số byte còn sống. Nếu thiếu chu kỳ GC, ghi chưa đủ dữ kiện rồi đo lâu hơn. Không công khai file JFR thô.",`jfr summary pay.jfr
jfr print --events jdk.GCHeapSummary pay.jfr
jfr print --events jdk.ObjectAllocationSample --stack-depth 6 pay.jfr
# Mẫu diễn giải, thay bằng số đo thực
# Sau GC: 92, 94, 91 MiB. Chưa có xu hướng tăng bền.
# Tìm đường cấp phát lớn rồi kiểm lại trên cùng workload.`],
 G:["Phát hiện N+1 khi phân trang","Dùng profile lab với dữ liệu giả. Thêm thuộc tính đầu vào application-lab.properties rồi khởi động lại trong profile lab. Trong một phiên psql thử, thêm dữ liệu vào fixture daily_scores. Khi chạy API, dùng cùng bộ dữ liệu trong DB thử mà API truy cập được. Tách log từng request, chỉ đếm các lần thực thi SQL của truy vấn danh sách và truy vấn chi tiết, tránh đếm hai dòng log cho cùng câu. So cùng run R1 và cùng chủ thể có quyền.",`logging.level.org.springframework.jdbc.core.JdbcTemplate=DEBUG

-- psql, sau năm dòng mẫu R1
INSERT INTO daily_scores(run_id,event_id,score)
 SELECT 'R1','X'||lpad(i::text,2,'0'),5 FROM generate_series(1,15) AS s(i);
SELECT event_id,score FROM daily_scores WHERE run_id='R1'
 ORDER BY score DESC,event_id LIMIT 2;
-- Đổi LIMIT thành 20. Hai ID đầu vẫn là A, B.
-- Nếu thấy 3 rồi 21 truy vấn, tìm câu SELECT trong vòng lặp.
-- Lấy đủ cột trong một truy vấn hoặc đọc chi tiết theo lô.
-- Chạy lại cả hai cỡ trang, so ID, quyền đọc và số truy vấn.`]
};
