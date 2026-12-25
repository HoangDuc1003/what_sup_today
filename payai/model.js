"use strict";
// Chapters 19 to 21, shown as G1 to G3: one small model shipped as a service on a GPU. They follow the first 72
// lessons, so positions in older saves never move. The three Python files were run against llama-server b12004
// and b13710. The numbered images server-b12004, server-cuda-b12004 and full-cuda-b12004 were seen on ghcr.io.
{
const refs={
 dockergpu:["Docker • GPU trong Docker Desktop trên Windows","https://docs.docker.com/desktop/features/gpu/"],
 wsl:["NVIDIA • CUDA trên WSL và các giới hạn","https://docs.nvidia.com/cuda/wsl-user-guide/index.html"],
 transfer:["NVIDIA • Chép dữ liệu nhanh hơn bằng bộ nhớ ghim","https://developer.nvidia.com/blog/how-optimize-data-transfers-cuda-cc/"],
 cudabest:["NVIDIA • CUDA Best Practices, mục Zero Copy","https://docs.nvidia.com/cuda/pdf/CUDA_C_Best_Practices_Guide.pdf"],
 llamaserver:["llama.cpp • Máy chủ HTTP","https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md"],
 llamatags:["llama.cpp • Danh sách ảnh có số","https://github.com/ggml-org/llama.cpp/pkgs/container/llama.cpp"],
 llamabench:["llama.cpp • llama-bench","https://github.com/ggml-org/llama.cpp/blob/master/tools/llama-bench/README.md"],
 qwen:["Qwen2.5 0.5B Instruct GGUF, giấy phép Apache 2.0","https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF"],
 nim:["NVIDIA NIM • Chạy thử và hai địa chỉ sức khỏe","https://docs.nvidia.com/nim/large-language-models/get-started/quickstart"],
 vllm:["vLLM • Chạy bằng Docker","https://docs.vllm.ai/en/latest/deployment/docker.html"],
 vllmbench:["vLLM • Nghĩa của TTFT, ITL và TPOT","https://docs.vllm.ai/en/latest/benchmarking/cli.html"],
 addsum:["Docker • ADD --checksum","https://docs.docker.com/reference/dockerfile/"],
 actions:["GitHub Actions • Tài liệu","https://docs.github.com/actions"]
};
const FILE="qwen2.5-0.5b-instruct-q4_k_m.gguf",HF="https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF/resolve/main/";
const server=`docker run --rm --gpus all -p 8080:8080 -v "\${PWD}/models:/models" \`
  ghcr.io/ggml-org/llama.cpp:server-cuda-b12004 \`
  -m /models/${FILE} --host 0.0.0.0 --port 8080 -c 2048 -ngl 99`;
const transfer=`// transfer.cu: ba cách đưa dữ liệu từ RAM sang GPU
#include <cuda_runtime.h>
#include <algorithm>
#include <chrono>
#include <cstdio>
#include <cstdlib>
#include <vector>
#define CHECK(x) do { cudaError_t e = (x); if (e) { puts(cudaGetErrorString(e)); exit(1); } } while (0)
using Clock = std::chrono::steady_clock;

// Đọc cả mảng nhiều lượt, cộng dồn để kiểm lại bằng CPU
__global__ void touch(const int* in, unsigned* sum, size_t n, int passes) {
  size_t step = (size_t)gridDim.x * blockDim.x, first = (size_t)blockIdx.x * blockDim.x + threadIdx.x;
  unsigned s = 0;
  for (int p = 0; p < passes; p++)
    for (size_t k = first; k < n; k += step) s += in[k] + p;
  atomicAdd(sum, s);
}

int main() {
  const char* name[] = {"copy", "ghim", "zero-copy"};
  unsigned* sum;
  CHECK(cudaMalloc(&sum, sizeof *sum));
  puts("cach,MB,lan_doc,ms");
  for (int mb : {1, 16, 64, 256}) for (int passes : {1, 20}) for (int way = 0; way < 3; way++) {
    size_t bytes = (size_t)mb << 20, n = bytes / sizeof(int);
    int *host, *data;
    if (way == 0) host = (int*)malloc(bytes);
    else CHECK(cudaHostAlloc((void**)&host, bytes, way == 2 ? cudaHostAllocMapped : cudaHostAllocDefault));
    if (way == 2) CHECK(cudaHostGetDevicePointer((void**)&data, host, 0));
    else CHECK(cudaMalloc(&data, bytes));
    unsigned want = 0, got;
    for (size_t k = 0; k < n; k++) host[k] = k % 1000;
    for (int p = 0; p < passes; p++) for (size_t k = 0; k < n; k++) want += host[k] + p;
    std::vector<double> ms;
    for (int run = 0; run < 20; run++) {
      CHECK(cudaMemset(sum, 0, sizeof *sum));
      auto start = Clock::now();
      if (way < 2) CHECK(cudaMemcpy(data, host, bytes, cudaMemcpyHostToDevice));
      touch<<<256, 256>>>(data, sum, n, passes);
      CHECK(cudaDeviceSynchronize());
      ms.push_back(std::chrono::duration<double, std::milli>(Clock::now() - start).count());
    }
    CHECK(cudaMemcpy(&got, sum, sizeof got, cudaMemcpyDeviceToHost));
    std::sort(ms.begin(), ms.end());
    printf("%s,%d,%d,%.3f%s\\n", name[way], mb, passes, ms[10], got == want ? "" : "  SAI TONG");
    if (way < 2) CHECK(cudaFree(data));
    if (way == 0) free(host); else CHECK(cudaFreeHost(host));
  }
}`;
const testModel=`import json, os, time, urllib.request as http
import pytest

URL = os.getenv("MODEL_URL", "http://localhost:8080")

def ask(question):
    body = {"messages": [{"role": "user", "content": question}], "temperature": 0, "max_tokens": 60}
    request = http.Request(URL + "/v1/chat/completions", json.dumps(body).encode(), {"Content-Type": "application/json"})
    with http.urlopen(request, timeout=60) as reply:
        return json.load(reply)["choices"][0]["message"]["content"]

@pytest.fixture(scope="session", autouse=True)
def ready():
    for _ in range(120):          # chờ nạp mô hình, tối đa 2 phút
        try:
            http.urlopen(URL + "/health")
            return
        except OSError:           # chưa mở cổng, hoặc còn trả 503
            time.sleep(1)
    pytest.fail("Mô hình chưa sẵn sàng sau 2 phút")

@pytest.mark.parametrize("question, word", [
    ("What is the capital of Vietnam? Answer in one word.", "hanoi"),
    ("What is 2 + 3? Answer with a number.", "5"),
])
def test_answer(question, word):
    assert word in ask(question).lower()`;
const evalPy=`import json, sys
from test_model import ask

rows = [json.loads(line) for line in open("questions.jsonl", encoding="utf-8")]
wrong = [r["q"] for r in rows if r["a"].lower() not in ask(r["q"]).lower()]
score, used = len(rows) - len(wrong), json.load(open("baseline.json"))["score"]
print(f"{score}/{len(rows)}. Bản đang dùng: {used}")
print(*wrong, sep="\\n")
sys.exit(score < used - 2)        # tụt quá 2 câu thì CI đỏ`;
const benchPy=`import json, math, os, statistics, time, urllib.request as http
from concurrent.futures import ThreadPoolExecutor

URL, RUNS = os.getenv("MODEL_URL", "http://localhost:8080"), 100

def once(i):                      # câu hỏi khác nhau, để máy chủ không dùng lại kết quả cũ
    body = {"messages": [{"role": "user", "content": f"Request {i}. Explain what a database index does."}],
            "stream": True, "temperature": 0, "max_tokens": 128}
    request = http.Request(URL + "/v1/chat/completions", json.dumps(body).encode(), {"Content-Type": "application/json"})
    start, first, tokens = time.perf_counter(), None, 0
    with http.urlopen(request, timeout=300) as reply:
        for line in reply:
            if line.startswith(b"data: {") and any(c["delta"].get("content") for c in json.loads(line[6:])["choices"]):
                first, tokens = first or time.perf_counter(), tokens + 1
    return (first - start) * 1000, tokens

for users in (1, 2, 4, 8):
    begin = time.perf_counter()
    with ThreadPoolExecutor(users) as pool:
        rows = list(pool.map(once, range(RUNS)))
    seconds, ttft = time.perf_counter() - begin, sorted(r[0] for r in rows)
    print(f"{users} người: TTFT p50 {statistics.median(ttft):.0f} ms, p99 {ttft[math.ceil(.99 * RUNS) - 1]:.0f} ms, "
          f"{sum(r[1] for r in rows) / seconds:.0f} token/giây")`;

const chapters=[
["Mô hình chạy trong container","Một mô hình có API, chạy trên GPU laptop","dockergpu wsl transfer cudabest llamaserver qwen nim",[
{name:"Thấy GPU từ trong container",
 build:"Cập nhật driver NVIDIA trên Windows và WSL, bật Docker Desktop với WSL 2. Chạy một container thấy được GPU, rồi chạy mẫu n-body của NVIDIA trên GPU và trên CPU.",
 verify:"Lưu bảng nvidia-smi in từ trong container, lỗi khi bỏ cờ GPU, và GFLOP/s của hai lượt n-body.",
 why:"NVIDIA phát hành mô hình dưới dạng container. Máy có driver và Docker là chạy được, không phải cài Python hay CUDA bằng tay.",
 pic:"java Container>lock --gpus all>chart Driver của máy>ok Thấy GPU",
 steps:["Cập nhật driver NVIDIA trên Windows, chạy `wsl --update`. Không cài driver bên trong WSL, vì WSL dùng driver của Windows.",
  "Bật WSL 2 trong Docker Desktop, chạy `docker run --rm --gpus all ubuntu nvidia-smi`. Ghi tên GPU, bộ nhớ và bản driver.",
  "Chạy lại nhưng bỏ `--gpus all`. Đọc lỗi và giải thích vì sao container thường không có lệnh đó.",
  "Chạy mẫu n-body với `-gpu` rồi với `-cpu`, so hai số GFLOP/s."],
 code:`wsl --update
docker run --rm --gpus all ubuntu nvidia-smi
docker run --rm ubuntu nvidia-smi
docker run --rm --gpus all nvcr.io/nvidia/k8s/cuda-sample:nbody nbody -gpu -benchmark
docker run --rm --gpus all nvcr.io/nvidia/k8s/cuda-sample:nbody nbody -cpu -benchmark`,
 rows:[["Lệnh","Cờ GPU","Phải thấy"],["nvidia-smi","Có","Bảng có tên GPU"],["nvidia-smi","Không","Không tìm thấy lệnh"],["nbody -gpu","Có","GFLOP/s cao hơn -cpu"]],
 tip:"Không thấy GPU thì kiểm theo thứ tự: `nvidia-smi` trên Windows, `wsl --status`, rồi khởi động lại Docker Desktop. GPU laptop 4 GB là đủ cho gần hết chặng này.",
 quiz:"Driver NVIDIA nằm trong container hay trên máy thật?",
 answer:"Trên máy thật. Container chỉ mang thư viện CUDA. Cờ `--gpus all` đưa driver của máy vào container lúc chạy.",
 lab:[["PowerShell trên Windows","Docker Desktop phải đang mở. Lần đầu tải ảnh mất vài phút.",0]]},
{name:"Đo copy và bộ nhớ ghim",
 build:"Biên dịch transfer.cu bằng C++ và CUDA. Đo thời gian chép rồi đọc mảng, với malloc và với cudaHostAlloc, ở 1, 16, 64 và 256 MB.",
 verify:"Lưu tệp CSV, lệnh biên dịch, tên GPU và bản driver. Tổng do GPU tính phải bằng tổng do CPU tính ở mọi cỡ.",
 why:"GPU không đọc thẳng vùng nhớ thường. Driver phải chép qua một vùng ghim tạm trước. Tự cấp vùng ghim thì bỏ được bước đó.",
 pic:"file RAM thường>lock Vùng ghim tạm>chart GPU>clock Đo ms",
 steps:["Chạy `transfer.cu` ở phần Lệnh chạy. Đọc kỹ hai cách đầu: `copy` dùng malloc, `ghim` dùng `cudaHostAlloc`.",
  "Với từng cỡ 1, 16, 64, 256 MB, so cột ms của hai cách. MB chia cho ms gần bằng GB mỗi giây.",
  "Bỏ dòng `cudaDeviceSynchronize` rồi chạy lại. Giải thích vì sao số ms nhỏ đi mà không đúng."],
 code:`int *host, *vram;
cudaHostAlloc((void**)&host, bytes, cudaHostAllocDefault);  // vùng ghim, không bị dời đi
cudaMalloc(&vram, bytes);

auto start = std::chrono::steady_clock::now();
cudaMemcpy(vram, host, bytes, cudaMemcpyHostToDevice);
touch<<<256, 256>>>(vram, sum, n, 1);
cudaDeviceSynchronize();          // chờ GPU làm xong rồi mới bấm giờ
double ms = std::chrono::duration<double, std::milli>(
    std::chrono::steady_clock::now() - start).count();`,
 rows:[["Cách","Đường đi của dữ liệu","Dự đoán"],["malloc rồi chép","RAM → vùng ghim tạm → GPU","Chậm hơn"],["Vùng ghim rồi chép","RAM ghim → GPU","Nhanh hơn ở cỡ lớn"],["Quên chờ GPU","Đồng hồ dừng sớm","Số đẹp nhưng sai"]],
 tip:"WSL giới hạn lượng bộ nhớ ghim, nên số trên laptop dùng để tập. Xin chạy lại trên máy Linux của lab để lấy số báo cáo.",
 quiz:"Vì sao không ghim luôn toàn bộ RAM?",
 answer:"Vùng ghim không nhường được cho chương trình khác. Ghim quá nhiều làm cả máy chậm.",
 lab:[["Chương trình đủ ba cách","Lưu thành transfer.cu. Bài này chỉ cần đọc hai cách đầu.",transfer],
  ["Biên dịch và chạy trong container","PowerShell, ở thư mục chứa transfer.cu. Không phải cài CUDA trên máy.",`docker run --rm --gpus all -v "\${PWD}:/w" -w /w nvidia/cuda:12.8.1-devel-ubuntu24.04 \`
  bash -c "nvcc -O2 -o transfer transfer.cu && ./transfer | tee transfer.csv"`]]},
{name:"Thêm zero-copy, gửi bảng cho thầy",
 build:"Đọc cách thứ ba trong transfer.cu: cudaHostAllocMapped và cudaHostGetDevicePointer. So khi GPU đọc mảng 1 lần và 20 lần. Thêm phép thử A đọc bản cũ trong lúc B sửa bản sao.",
 verify:"Nêu được cỡ dữ liệu và số lần đọc mà zero-copy bắt đầu thua. Tổng của A không đổi trong lúc B sửa.",
 why:"Dữ liệu đọc một lần thì zero-copy có lợi. Đọc nhiều lần thì chép sang bộ nhớ GPU rồi đọc ở đó.",
 pic:"file RAM ghim>web Qua PCIe>chart GPU đọc thẳng>test So ba cách",
 steps:["Chạy đủ ba cách. Với mỗi cỡ, so cột đọc 1 lần và cột đọc 20 lần.",
  "Vẽ hai biểu đồ từ `transfer.csv`. Ghi một câu: từ đâu trở đi zero-copy thua.",
  "Thử tình huống thầy hỏi: A và B cùng trỏ một vùng. B chép khối cần sửa ra vùng mới rồi sửa ở đó. Kiểm tổng của A vẫn như cũ.",
  "Gửi thầy một trang: bảng, hai biểu đồ, lệnh chạy lại, và câu hỏi được dùng GPU nào của lab."],
 code:`int *host, *mapped;
cudaHostAlloc((void**)&host, bytes, cudaHostAllocMapped);
cudaHostGetDevicePointer((void**)&mapped, host, 0);
touch<<<256, 256>>>(mapped, sum, n, passes);   // GPU đọc thẳng RAM, không có cudaMemcpy
cudaDeviceSynchronize();

// B sửa khối k trong lúc A vẫn đọc bản cũ
std::vector<int> own(host + k * block, host + (k + 1) * block);
own[0] = -1;            // chỉ B thấy
viewB[k] = own.data();  // bảng con trỏ của B. A giữ bảng cũ`,
 rows:[["Cách","Đọc 1 lần","Đọc 20 lần"],["Chép thường","Trả công chép một lần","Công chép được chia ra"],["Chép từ vùng ghim","Chép nhanh hơn","Thường tốt nhất"],["Zero-copy","Không chép, có thể thắng","Qua PCIe 20 lần, thường thua"]],
 tip:"Máy có CPU và GPU dùng chung bộ nhớ, như Jetson, cho kết quả khác hẳn. Luôn ghi rõ máy đo.",
 quiz:"Zero-copy có nghĩa là không tốn thời gian chuyển dữ liệu?",
 answer:"Không. Nó bỏ bước chép riêng, còn dữ liệu vẫn đi qua PCIe mỗi lần GPU đọc.",
 lab:[["Chạy lại và lấy số","Dùng lại transfer.cu của bài G1.2.",`docker run --rm --gpus all -v "\${PWD}:/w" -w /w nvidia/cuda:12.8.1-devel-ubuntu24.04 \`
  bash -c "nvcc -O2 -o transfer transfer.cu && ./transfer | tee transfer.csv"
Import-Csv transfer.csv | Format-Table`]]},
{name:"Dựng API cho một mô hình nhỏ",
 build:"Tải Qwen2.5 0.5B bản nén Q4 (491 MB, giấy phép Apache 2.0). Chạy ảnh server-cuda của llama.cpp, mở cổng 8080, gọi API cùng kiểu với OpenAI.",
 verify:"Lưu hai phản hồi của /health, một phản hồi chat có phần timings, và tốc độ khi dùng GPU so với CPU.",
 why:"Máy chủ mô hình là một backend như bao backend khác: có cổng, có kiểm tra sức khỏe, có log. Phần khó là nạp lâu và ăn nhiều bộ nhớ.",
 pic:"file Tệp GGUF>java Container>clock 503 → 200>web Chat API",
 steps:["Tải tệp mô hình vào thư mục `models`. Chạy container với `--gpus all` và `-ngl 99` để đưa cả mô hình lên GPU.",
  "Ngay khi chạy, gọi `GET /health` liên tục. Ghi lúc nào 503 đổi thành 200.",
  "Gửi một câu tới `POST /v1/chat/completions`. Đọc `predicted_per_second` trong phần `timings`.",
  "Chạy lại với `-ngl 0` để dùng CPU. So tốc độ hai lượt."],
 code:server,
 rows:[["Lúc","Gọi","Phải thấy"],["Đang nạp","GET /health","503"],["Nạp xong","GET /health","200"],["Sẵn sàng","POST /v1/chat/completions","Câu trả lời và timings"],["Đổi -ngl 0","Gọi lại","Chậm hơn"]],
 tip:"Ảnh `server` chạy bằng CPU, ảnh `server-cuda` chạy bằng GPU, cùng một API. Nhờ vậy CI không có GPU vẫn kiểm được dịch vụ của bạn.",
 quiz:"Vì sao /health trả 503 dù container đang chạy?",
 answer:"Container sống chưa có nghĩa là mô hình sẵn sàng. NIM tách thành hai địa chỉ: `/v1/health/live` và `/v1/health/ready`.",
 lab:[["Tải mô hình rồi chạy máy chủ","PowerShell, trong thư mục repo payai-model.",`mkdir models
curl.exe -L -o models/${FILE} ${HF}${FILE}
${server}`],["Gọi thử ở cửa sổ thứ hai","Gọi /health ngay sau khi chạy để kịp thấy 503.",`curl.exe -i http://localhost:8080/health
$body = @{messages=@(@{role='user';content='What is the capital of Vietnam?'});temperature=0;max_tokens=40} | ConvertTo-Json -Depth 4
$r = Invoke-RestMethod -Method Post -Uri http://localhost:8080/v1/chat/completions -ContentType application/json -Body $body
$r.choices[0].message.content
$r.timings.predicted_per_second`]]}
]],
["Phát hành mô hình có kiểm tra","CI tự chạy, chấm điểm và đo tốc độ mô hình","llamatags actions addsum vllmbench",[
{name:"CI tự chạy mô hình",
 build:"Tạo repo payai-model với test_model.py và một workflow. Mỗi PR: tải mô hình, chạy ảnh server bản CPU, chờ /health, chạy pytest.",
 verify:"Có link một lượt CI đỏ, một lượt xanh, và log cho thấy mô hình đã được nạp.",
 why:"temperature 0 làm câu trả lời gần như cố định, nên máy so được. Vẫn chỉ kiểm ý bắt buộc, không so cả câu.",
 pic:"file Pull request>java Mô hình trên CPU>test Hỏi có đáp án>ok Được gộp",
 steps:["Chép `test_model.py` ở phần Mã mẫu. Hỏi thử từng câu trên máy trước, chỉ giữ câu mô hình trả lời đúng cả ba lần.",
  "Thêm workflow ở phần Lệnh chạy: giữ tệp mô hình bằng `actions/cache`, chạy ảnh `server`, rồi chạy `pytest`.",
  "Mở PR đổi một đáp án cho sai để thấy CI đỏ. Sửa lại, lưu link hai lượt."],
 code:testModel,
 rows:[["Bạn đổi","CI","Vì sao"],["Đáp án mong đợi","Đỏ","Test có kiểm thật"],["Sửa lại đáp án","Xanh","Được gộp"],["Sai tên tệp mô hình","Đỏ ở bước chờ /health","Lỗi không lọt vào nhánh chính"]],
 tip:"Bài C7.1 đủ để đọc tệp Python này. Có ba phần: `ask` gọi API, `ready` chờ mô hình, và danh sách câu hỏi.",
 quiz:"Vì sao không so nguyên văn cả câu trả lời?",
 answer:"Đổi phiên bản hay phần cứng, câu chữ có thể khác mà vẫn đúng. Kiểm phần bắt buộc, như có chữ Hanoi.",
 lab:[["Chạy trên máy trước","Máy chủ của bài G1.4 phải đang chạy.",`pip install pytest
pytest -v test_model.py`],["Workflow cho mỗi PR","Lưu thành .github/workflows/model.yml.",`name: model
on: pull_request
jobs:
  answers:
    runs-on: ubuntu-latest
    env:
      FILE: ${FILE}
    steps:
      - uses: actions/checkout@v7
      - uses: actions/cache@v6
        with:
          path: models
          key: qwen2.5-0.5b-q4_k_m
      - name: Tải mô hình nếu chưa có
        run: |
          mkdir -p models
          test -f models/$FILE || curl -fL -o models/$FILE ${HF}$FILE
      - name: Chạy mô hình trên CPU
        run: >
          docker run -d --name model -p 8080:8080 -v "$PWD/models:/models"
          ghcr.io/ggml-org/llama.cpp:server-b12004
          -m /models/$FILE --host 0.0.0.0 --port 8080 -c 2048
      - run: pip install pytest && pytest -v test_model.py
      - if: failure()
        run: docker logs model`]]},
{name:"Đóng gói ảnh có phiên bản",
 build:"Đóng gói máy chủ và mô hình vào một ảnh. Dùng tag có số thay cho tag trôi, ADD --checksum cho tệp mô hình, chạy bằng người dùng không phải root.",
 verify:"Lưu log build lỗi khi đổi một ký tự trong mã băm, và dòng docker ps có chữ healthy.",
 why:"Tag như `server` trỏ tới bản mới hằng ngày. Hôm nay test xanh, tuần sau build lại có thể ra máy chủ khác.",
 pic:"file Dockerfile>lock Mã băm>java Ảnh có số>ok healthy",
 steps:["Lấy mã băm bằng `Get-FileHash`. Điền vào `ADD --checksum` trong Dockerfile.",
  "Đổi một ký tự trong mã băm, build lại để thấy lỗi. Sửa về đúng.",
  "Chạy ảnh, chờ `docker ps` chuyển từ starting sang healthy. Chạy `docker exec` với lệnh `id` để chắc không phải root."],
 code:`# syntax=docker/dockerfile:1
# Build cho GPU: docker build --build-arg BASE=server-cuda-b12004 .
ARG BASE=server-b12004
FROM ghcr.io/ggml-org/llama.cpp:\${BASE}
ADD --checksum=sha256:<mã băm của bạn> --chmod=644 \\
  ${HF}${FILE} \\
  /models/model.gguf
ENV LLAMA_ARG_MODEL=/models/model.gguf LLAMA_ARG_CTX_SIZE=2048
USER 10001`,
 rows:[["Thử","Phải thấy","Chặn được gì"],["Sai mã băm","Build dừng","Tệp mô hình bị thay"],["Tag có số b12004","Luôn cùng một bản","Máy chủ tự đổi"],["Lệnh id","Không phải root","Lỗ hổng leo quyền"]],
 tip:"Ảnh nặng vì có cả mô hình. Đổi lại, máy chạy không cần mạng. NIM chọn cách khác: tải mô hình lúc chạy rồi giữ trong thư mục cache.",
 quiz:"Mã băm bảo vệ bạn khỏi điều gì mà tên tệp thì không?",
 answer:"Nội dung bị đổi mà tên giữ nguyên, do tải lỗi, do người khác ghi đè hoặc do tấn công.",
 lab:[["Build, chạy và kiểm","PowerShell. Lệnh build cần Docker Desktop bản mới.",`(Get-FileHash models/${FILE} -Algorithm SHA256).Hash.ToLower()
docker build -t payai-model:0.1.0 .
docker run -d --name model -p 8080:8080 payai-model:0.1.0
docker ps --filter name=model
docker exec model id
docker logs model`]]},
{name:"Bộ đề chấm chất lượng",
 build:"Viết questions.jsonl gồm 30 câu thuộc ba nhóm: kiến thức, tính toán, làm theo định dạng. eval.py chấm từng câu rồi so với baseline.json.",
 verify:"Lưu điểm ba lượt chạy của cùng một bản, danh sách câu sai, và một lượt CI đỏ do tụt điểm.",
 why:"Test ở G2.1 chỉ biết mô hình còn chạy. Bộ đề cho biết nó còn giỏi như trước không.",
 pic:"file 30 câu>java Mô hình mới>test Chấm điểm>chart So bản cũ",
 steps:["Viết 30 câu, mỗi câu một dòng JSON có `q` và `a`. Đáp án phải ngắn và chỉ có một cách đúng.",
  "Chạy `eval.py` ba lượt trên cùng một bản. Điểm phải giống nhau, nếu khác thì sửa câu hỏi mơ hồ.",
  "Ghi điểm vào `baseline.json`, thêm `eval.py` vào workflow. Thử một mô hình yếu hơn để thấy CI đỏ."],
 code:evalPy,
 rows:[["Bản mới","Bản đang dùng","CI"],["27 câu","26 câu","Xanh"],["24 câu","26 câu","Xanh, trong mức cho phép"],["23 câu","26 câu","Đỏ"]],
 tip:"Ngưỡng 2 câu là lựa chọn của bạn. Ghi lý do vào README, vì người khác sẽ hỏi.",
 quiz:"30 câu tụt 1 câu. Mô hình kém đi hay do may?",
 answer:"Chưa biết. 1 câu đã là hơn 3 điểm phần trăm. Xem đúng câu nào sai và thêm câu cùng loại trước khi kết luận.",
 lab:[["Hai tệp dữ liệu và lệnh chấm","Mỗi dòng của questions.jsonl là một câu. Ba dòng đầu làm mẫu cho ba nhóm.",`{"q": "What is the capital of Japan? Answer in one word.", "a": "tokyo"}
{"q": "What is 12 + 30? Answer with a number.", "a": "42"}
{"q": "Reply with exactly the word READY.", "a": "ready"}

# baseline.json
{"score": 26}

# lệnh chấm
python eval.py`]]},
{name:"Đo chữ đầu tiên và p99",
 build:"Chạy bench.py gọi API ở chế độ stream, 100 lượt cho mỗi mức 1, 2, 4, 8 người. TTFT là thời gian từ lúc gửi tới lúc nhận chữ đầu tiên.",
 verify:"Chạy lại ba lượt, báo trung vị và khoảng dao động. Ghi GPU, phiên bản ảnh, số khe -np và độ dài câu trả lời.",
 why:"Gộp nhiều yêu cầu vào một lô giúp GPU làm được nhiều hơn mỗi giây, nhưng từng người phải chờ lượt.",
 pic:"user 8 người>clock Chữ đầu tiên>chart Token mỗi giây>test p99",
 steps:["Chạy máy chủ với `-np 8 -c 8192` để có 8 khe phục vụ cùng lúc.",
  "Chạy `bench.py`, chép bảng ra. Vẽ hai đường theo số người: token mỗi giây và TTFT p99.",
  "Sửa cho 100 lượt hỏi cùng một câu rồi so TTFT. Giải thích vì sao số này đẹp giả."],
 code:benchPy,
 rows:[["Số người","Token mỗi giây","TTFT"],["1","Thấp nhất","Thấp nhất"],["4","Tăng","Tăng"],["8","Tăng chậm lại","Tăng rõ"]],
 tip:"Một mẩu stream gần bằng một token. Muốn chắc, so tổng với `predicted_n` trong phần `timings`.",
 quiz:"Token mỗi giây tăng mà TTFT cũng tăng. Có mâu thuẫn không?",
 answer:"Không. Cả máy làm được nhiều hơn nhờ gộp lô, còn mỗi yêu cầu chờ lâu hơn. Chọn mức người dùng mà p99 còn chấp nhận được.",
 lab:[["Máy chủ có 8 khe rồi đo","PowerShell. Tắt trình duyệt và game trước khi đo.",`${server.replace("-c 2048","-c 8192 -np 8")}

# cửa sổ thứ hai
python bench.py`]]}
]],
["Nhanh hơn, có số đo","Bản v1.0 có báo cáo người khác đo lại được","actions llamatags llamabench vllm nim",[
{name:"Phát hành và quay lui",
 build:"Workflow chạy khi có tag v*: build ảnh, chạy test_model.py và eval.py trên chính ảnh đó, đạt mới đẩy lên ghcr.io. Ghi CHANGELOG cho từng bản.",
 verify:"Lưu link hai bản phát hành, một lượt bị chặn vì tụt điểm, và thời gian quay lui.",
 why:"Đẩy đúng ảnh đã test. Build lại lần nữa là một ảnh khác, chưa ai kiểm.",
 pic:"file Tag v0.2.0>java Build ảnh>test Chấm điểm>ok Lên GHCR",
 steps:["Thêm `release.yml` ở phần Mã mẫu. Quyền chỉ cần `contents: read` và `packages: write`.",
  "Phát hành v0.1.0 với b12004, rồi v0.2.0 với một tag llama.cpp mới hơn. Đọc điểm trong log.",
  "Giả sử v0.2.0 bị lỗi: chạy lại v0.1.0, bấm giờ từ lúc phát hiện tới lúc test xanh."],
 code:`name: release
on:
  push:
    tags: ["v*"]
permissions:
  contents: read
  packages: write
jobs:
  image:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - run: docker build -t candidate . && docker run -d --name model -p 8080:8080 candidate
      - run: pip install pytest && pytest -q test_model.py && python eval.py
      - uses: docker/login-action@v4
        with:
          registry: ghcr.io
          username: \${{ github.actor }}
          password: \${{ secrets.GITHUB_TOKEN }}
      - run: |
          IMAGE=ghcr.io/$(echo "$GITHUB_REPOSITORY" | tr A-Z a-z):$GITHUB_REF_NAME
          docker tag candidate $IMAGE
          docker push $IMAGE`,
 rows:[["Việc","Phải thấy","Không được thấy"],["Đẩy tag v0.2.0","Ảnh mới trên GHCR","Phải build tay"],["Điểm tụt","Workflow đỏ","Ảnh lỗi lên GHCR"],["Quay lui","v0.1.0 chạy lại","Build lại từ đầu"]],
 tip:"Token `GITHUB_TOKEN` do GitHub tự cấp cho mỗi lượt chạy. Không tạo khóa riêng, không ghi khóa vào repo.",
 quiz:"Vì sao không ghi đè tag v0.1.0 khi sửa lỗi?",
 answer:"Ai đang chạy v0.1.0 sẽ nhận bản khác mà không biết. Sửa lỗi là một số mới, như v0.1.1.",
 lab:[["Phát hành rồi quay lui","Thay ten-cua-ban bằng tên GitHub viết thường.",`git tag v0.2.0
git push origin v0.2.0

# quay lui
docker rm -f model
docker run -d --name model -p 8080:8080 ghcr.io/ten-cua-ban/payai-model:v0.1.0
pytest -q test_model.py`]]},
{name:"So bản nén và số lớp trên GPU",
 build:"Dùng llama-bench đo Q4_K_M và Q8_0 ở -ngl 0, 6, 12, 18, 99. Chấm hai bản bằng eval.py. Đọc bộ nhớ GPU bằng nvidia-smi.",
 verify:"Giải thích vì sao đưa 18 trên 24 lớp lên GPU vẫn chậm hơn rõ so với đưa hết. Giữ log và lệnh chạy.",
 why:"Mỗi chữ sinh ra phải đi qua đủ các lớp. Lớp nằm trên CPU kéo chậm cả chuỗi.",
 pic:"file Q4 và Q8>chart Lớp trên GPU>clock Token mỗi giây>test Điểm 30 câu",
 steps:["Tải thêm bản q8_0 (676 MB). Chạy `llama-bench` với cả hai tệp và năm mức `-ngl`.",
  "Vẽ tốc độ theo số lớp trên GPU. Tìm chỗ đường cong dựng lên và giải thích.",
  "Chấm hai bản bằng `eval.py`. Viết một câu: chọn bản nào, được gì, mất gì."],
 code:`docker run --rm --gpus all -v "\${PWD}/models:/models" \`
  --entrypoint /app/llama-bench ghcr.io/ggml-org/llama.cpp:full-cuda-b12004 \`
  -m /models/qwen2.5-0.5b-instruct-q4_k_m.gguf,/models/qwen2.5-0.5b-instruct-q8_0.gguf \`
  -ngl 0,6,12,18,99 -p 512 -n 128`,
 rows:[["Bản","Cỡ tệp","Bạn điền"],["Q4_K_M","491 MB","VRAM, token/giây, điểm"],["Q8_0","676 MB","VRAM, token/giây, điểm"]],
 tip:"Đo khi laptop cắm sạc và đã nguội. Laptop nóng tự giảm xung, hai lượt liền nhau có thể lệch nhiều.",
 quiz:"Nửa thời gian nằm ở CPU. GPU nhanh gấp 10 ở nửa kia thì cả mô hình nhanh gấp mấy?",
 answer:"Khoảng 1,8 lần. Nửa ở CPU vẫn tốn như cũ, đó là định luật Amdahl.",
 lab:[["Tải bản Q8 và theo dõi bộ nhớ GPU","Chạy nvidia-smi ở cửa sổ thứ hai trong lúc đo.",`curl.exe -L -o models/qwen2.5-0.5b-instruct-q8_0.gguf ${HF}qwen2.5-0.5b-instruct-q8_0.gguf
nvidia-smi --query-gpu=memory.used,utilization.gpu,temperature.gpu --format=csv -l 1`]]},
{name:"Chạy trên GPU của lab bằng vLLM",
 build:"Chạy ảnh vllm/vllm-openai với Qwen2.5-0.5B-Instruct, rồi một mô hình lớn hơn vừa bộ nhớ GPU của lab. Dùng lại test_model.py, eval.py và bench.py, chỉ đổi MODEL_URL.",
 verify:"Không sửa dòng nào trong ba tệp Python. Ghi tên GPU, driver, phiên bản vLLM và lệnh chạy.",
 why:"Cùng một API nên đổi máy chủ mà không sửa test. Đó là lý do nên viết test theo API, không theo công cụ.",
 pic:"java llama.cpp>web Cùng một API>chart vLLM trên GPU lab>test Cùng bộ đo",
 steps:["Xin thầy lịch dùng GPU. Chạy `nvidia-smi` trước để chắc không ai đang dùng.",
  "Chạy vLLM bằng Docker, mở ra cổng 8080. Chờ /health rồi chạy ba tệp kiểm tra.",
  "Thêm mức 16, 32, 64 người vào `bench.py`. Tìm chỗ vLLM bỏ xa llama.cpp.",
  "Chưa có GPU của lab thì cài vLLM trên Google Colab. Ghi rõ máy đo trong bảng."],
 code:`docker run --rm --gpus all --ipc=host -p 8080:8000 \\
  -v ~/.cache/huggingface:/root/.cache/huggingface \\
  vllm/vllm-openai:v0.36.0 \\
  --model Qwen/Qwen2.5-0.5B-Instruct --gpu-memory-utilization 0.5`,
 rows:[["Đo","llama.cpp, laptop","vLLM, lab"],["test_model.py","Xanh","Xanh, không sửa"],["1 người","Bạn điền","Bạn điền"],["32 người","Bạn điền","Bạn điền"]],
 tip:"vLLM giữ trước phần lớn bộ nhớ GPU ngay khi chạy. Máy dùng chung thì đặt `--gpu-memory-utilization` thấp xuống.",
 quiz:"Vì sao vLLM lợi rõ khi đông người mà ít lợi khi chỉ một người?",
 answer:"Nó giỏi gộp nhiều yêu cầu vào cùng một lô. Một người thì không có gì để gộp.",
 lab:[["Chạy lại cả ba phép kiểm","Bash trên máy Linux của lab.",`export MODEL_URL=http://localhost:8080
pytest -q test_model.py && python eval.py && python bench.py | tee lab.txt
nvidia-smi --query-gpu=name,driver_version,memory.total --format=csv`]]},
{name:"Báo cáo một trang và bản v1.0",
 build:"README tiếng Anh: bài toán, sơ đồ, ba lệnh chạy, bảng số đo, giới hạn. Quay video 2 phút: đẩy tag, CI chấm điểm, ảnh lên GHCR, quay lui.",
 verify:"Nhờ một bạn chạy từ máy sạch và ghi chỗ bị kẹt. Mọi con số trong README có lệnh để đo lại.",
 why:"Repo là bằng chứng. CV chỉ là đường dẫn tới nó.",
 pic:"file README>user Người lạ chạy thử>chart Số đo>ok v1.0",
 steps:["Viết ba dòng đầu README: dịch vụ này làm gì, chạy bằng lệnh nào, số đo chính là bao nhiêu.",
  "Nhờ một bạn chạy từ đầu, bạn chỉ nhìn. Sửa mọi chỗ bạn ấy phải hỏi.",
  "Gắn tag v1.0.0, quay video 2 phút, thêm một dòng vào CV kèm con số thật."],
 code:`# payai-model

A 0.5B language model packaged as a container. CI asks it 30 questions
and blocks the release when the score drops.

| Machine | Server | Users | TTFT p99 | Tokens/s | Score |
|---|---|---|---|---|---|
| Laptop GPU | llama.cpp | 1 | ___ ms | ___ | __/30 |
| Laptop GPU | llama.cpp | 8 | ___ ms | ___ | __/30 |
| Lab GPU | vLLM | 32 | ___ ms | ___ | __/30 |

## Copy, pinned and zero-copy
## Run it in three commands
## Limits`,
 rows:[["Người đọc","Muốn biết","Nằm ở đâu"],["Tuyển dụng","Bạn làm được gì","Ba dòng đầu README"],["Kỹ sư","Chạy lại được không","Lệnh chạy và số đo"],["Thầy","Copy và zero-copy ra sao","Bảng của bài G1.3"]],
 tip:"Đừng làm đẹp số. Số nhỏ mà đo lại được thì đáng tin hơn số to không ai kiểm được.",
 quiz:"Người phỏng vấn hỏi: bản này hỏng lúc 2 giờ sáng thì bạn làm gì?",
 answer:"Biết hỏng nhờ `/health` và log. Quay về bản trước bằng một lệnh. Chạy lại test. Rồi mới tìm nguyên nhân.",
 lab:[["Chốt bản và mẫu dòng CV","Điền số thật của bạn vào chỗ trống.",`git tag v1.0.0
git push origin v1.0.0

# CV
Packaged a 0.5B LLM as a GPU container (llama.cpp, vLLM) with an OpenAI-style API.
CI runs a 30-question eval and blocks bad releases; rollback takes ___ seconds.
Measured TTFT p99 of ___ ms at 8 concurrent users on a laptop GPU.`]]}
]]
];
for(const [title,out,used,rows] of chapters){
 const n=PayCourse.weeks.length+1,w={n,title,out,refs:used.split(" "),rows:[]};
 for(const [i,{name,build,verify,lab,...note}] of rows.entries()){
  const t={id:`pay-w${n}-${i+1}`,n,i,name,build,verify};
  w.rows.push(t);PayCourse.tasks.push(t);
  // A lab without code of its own shows the lesson's commands.
  PayNotes[t.id]={...note,lab:lab.map(([title,note,code])=>({title,note,code:code||rows[i].code}))};
 }
 PayCourse.weeks.push(w);
}
Object.assign(PayCourse.refs,refs);
}
