// The timetable owns the v2 state. Do not let a second copy in a hidden
// document overwrite changes made between the read and the cloud write.
const DeviceSync=(()=>{
  "use strict";
  const CONFIG="hoang-skill-supabase-config-v1",TABLE="skill_universe_progress";
  const ordered=x=>Array.isArray(x)?x.map(ordered):x&&typeof x==="object"?
    Object.fromEntries(Object.keys(x).sort().map(k=>[k,ordered(x[k])])):x;
  const same=(a,b)=>JSON.stringify(ordered(a))===JSON.stringify(ordered(b));
  function fingerprint(day){
    const body=JSON.stringify([day.iso,day.blocks.map(b=>[b.s,b.e,b.items.map(x=>x.id)]),(day.manual||[]).map(e=>[e.time,e.taskId])]);
    let h=2166136261;
    for(const c of body)h=Math.imul(h^c.charCodeAt(0),16777619);
    return (h>>>0).toString(16).toUpperCase().padStart(8,"0");
  }
  // Exported backups may contain old preferences. Only the active track changes.
  function profile(state){
    const at=new Date().toISOString();
    if(state.mode!=="nvidia"){state.mode="nvidia";state.modeAt=at;}
    if(state.intensity!=="hardcore"){state.intensity="hardcore";state.intensityAt=at;}
    return state;
  }
  function adapter(client,uid){
    const table=()=>client.from(TABLE);
    return {
      async get(){
        const row=await table().select("progress,updated_at").eq("user_id",uid).maybeSingle();
        if(row.error)throw Error("Không đọc được dữ liệu. Kiểm tra kết nối và quyền của bảng.");
        return row.data;
      },
      async put(row,progress){
        const stamp=new Date(Math.max(Date.now(),(Date.parse(row?.updated_at)||0)+1)).toISOString();
        const content={progress,updated_at:stamp};
        const result=row?await table().update(content).eq("user_id",uid).eq("updated_at",row.updated_at).select("user_id"):
          await table().insert({...content,user_id:uid}).select("user_id");
        if(!row&&result.error?.code==="23505")return false;
        if(result.error)throw Error("Không ghi được tiến độ. Bản cục bộ vẫn được giữ.");
        return !!result.data?.length;
      }
    };
  }
  async function reconcile(remote,local){
    for(let attempt=0;attempt<4;attempt++){
      const row=await remote.get(), payload=row?.progress;
      if(row&&!payload)throw Error("Dữ liệu đám mây trống hoặc sai định dạng.");
      if(payload&&payload.schemaVersion!==2&&(!payload.nodes||payload.schemaVersion>1))throw Error("Chưa hỗ trợ định dạng đám mây này. Đã giữ nguyên hai bản.");
      const current=local.read();
      const combined=payload?local.merge(payload,current):current;
      if(!row||!same(payload,combined)){
        if(!await remote.put(row,combined))continue;
      }
      // A local edit made during PUT must also be sent, never replaced.
      if(!same(local.read(),current))continue;
      if(!same(combined,current))await local.commit(combined);
      return;
    }
    throw Error("Có thay đổi đồng thời. Bấm đồng bộ lại để gộp phiên bản mới nhất.");
  }
  function mount(local){
    const $=id=>document.getElementById(id);
    const dlg=$("devices"),btn=$("deviceBtn");
    let cfg={},client=null,inFlight=false,dirty=false,timer,auto=true;
    try{cfg=JSON.parse(localStorage.getItem(CONFIG))||{};}catch{}
    const configured=()=>!!(cfg.url&&cfg.key);
    const status=(short,description)=>{
      btn.textContent=short;
      btn.title=description;
      $("deviceState").textContent=description;
    };
    const explain=()=>{
      const day=local.day();
      $("deviceDate").textContent=day.iso.split("-").reverse().join("/")+" · "+Intl.DateTimeFormat().resolvedOptions().timeZone;
      $("deviceCode").textContent=fingerprint(day);
      $("deviceTasks").textContent=day.blocks.flatMap(b=>b.items.map(x=>x.id)).concat(day.manual.map(e=>e.taskId)).filter(Boolean).join(" · ")||"Không có task";
      $("devicePull").disabled=!configured()||inFlight;
    };
    async function connect(){
      if(!client){
        if(!configured())throw Error("Chưa kết nối tài khoản trên trình duyệt này.");
        const mod=await import("https://esm.sh/@supabase/supabase-js@2");
        client=mod.createClient(cfg.url,cfg.key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
      }
      return client;
    }
    const shouldDefer=()=>!dlg.open&&local.busy();
    function queue(delay=1100){
      if(!configured()||!auto)return;
      clearTimeout(timer);
      timer=setTimeout(()=>sync(false),delay);
    }
    async function sync(manual){
      if(!configured()||!manual&&!auto)return;
      if(inFlight){dirty=true;return;}
      if(!manual&&shouldDefer()){queue(3000);return;}
      if(navigator.onLine===false){status("Ngoại tuyến","Đã lưu trên máy. Sẽ thử lại khi có mạng.");return;}
      inFlight=true;
      clearTimeout(timer);
      status("Đang gộp…","Đang so sánh tiến độ hai thiết bị…");
      $("devicePull").disabled=true;
      try{
        const sb=await connect();
        const session=(await sb.auth.getSession()).data?.session;
        if(!session){auto=false;status("Đăng nhập","Chưa đăng nhập trên thiết bị này. Dùng cùng dự án và cùng tài khoản ở cả hai nơi.");return;}
        if(cfg.email&&session.user.email&&cfg.email.trim().toLowerCase()!==session.user.email.toLowerCase()){
          auto=false;status("Kiểm tra","Tài khoản đang đăng nhập khác email đã cấu hình. Chưa gộp tiến độ.");return;
        }
        await reconcile(adapter(sb,session.user.id),local);
        auto=true;
        status("Đã đồng bộ","Lần đồng bộ thành công gần nhất lúc "+new Date().toLocaleString("vi-VN")+".");
        $("deviceAccount").textContent=session.user.email||"Đã đăng nhập";
      }catch(e){
        const known=/^(Không |Dữ liệu|Chưa |Có thay đổi)/.test(e.message||"");
        status("Thử lại",known?e.message:"Chưa kết nối được dịch vụ. Tiến độ hiện tại vẫn lưu tại máy.");
      }finally{
        inFlight=false;
        if(dlg.open)explain();
        if(dirty){dirty=false;queue();}
      }
    }
    function setup(){
      $("deviceUrl").value=cfg.url||"";
      $("deviceKey").value=cfg.key||"";
      $("deviceEmail").value=cfg.email||"";
      $("deviceAccount").textContent="";
      $("devicePull").disabled=!configured();
      if(configured()){status("Đồng bộ","Đang kiểm tra phiên đăng nhập.");queue(0);}
      else status("Chỉ máy này","Tiến độ chỉ lưu trên trình duyệt này. Cùng địa chỉ web chưa đủ để hai máy dùng chung lịch.");
    }
    btn.onclick=()=>{explain();dlg.showModal();};
    $("deviceClose").onclick=()=>dlg.close();
    $("devicePull").onclick=()=>sync(true);
    $("deviceExport").onclick=()=>local.export();
    $("deviceImport").onclick=()=>{dlg.close();$("importBtn").click();};
    $("deviceForm").onsubmit=async e=>{
      e.preventDefault();
      if(inFlight)return;
      const url=$("deviceUrl").value.trim().replace(/\/+$/,""),key=$("deviceKey").value.trim(),email=$("deviceEmail").value.trim();
      if(!/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(url)&&url!==cfg.url){
        status("Kiểm tra","Cần URL dự án Supabase HTTPS hợp lệ.");return;
      }
      let anon=false;
      try{anon=JSON.parse(atob(key.split(".")[1].replace(/-/g,"+").replace(/_/g,"/"))).role==="anon";}catch{}
      if(!key.startsWith("sb_publishable_")&&!anon){status("Kiểm tra","Chỉ dùng khóa publishable hoặc anon của dự án.");return;}
      try{
        localStorage.setItem(CONFIG,JSON.stringify({url,key,email}));
        cfg={url,key,email};auto=true;
        // Reload before changing project, avoiding a second live client.
        if(client){location.reload();return;}
        setup();
      }catch{status("Thử lại","Không lưu được cấu hình trên thiết bị này.");}
    };
    $("deviceLink").onclick=async()=>{
      if(!configured()||!cfg.email){status("Kiểm tra","Hãy lưu cấu hình và email trước.");return;}
      try{
        const sb=await connect();
        const result=await sb.auth.signInWithOtp({email:cfg.email,options:{emailRedirectTo:location.origin+location.pathname,shouldCreateUser:false}});
        if(result.error)throw result.error;
        status("Đăng nhập","Kiểm tra email. Mở liên kết trong cùng trình duyệt trên thiết bị này.");
      }catch{status("Thử lại","Không gửi được liên kết. Kiểm tra tài khoản và cấu hình dự án.");}
    };
    window.addEventListener("online",()=>queue(100));
    window.addEventListener("pageshow",()=>queue(150));
    document.addEventListener("visibilitychange",()=>{if(!document.hidden)queue(150);});
    window.addEventListener("storage",e=>{
      if(e.key===CONFIG){auto=false;clearTimeout(timer);status("Tải lại","Cấu hình vừa thay đổi ở tab khác. Tải lại trang để dùng cấu hình mới.");}
      if(e.key?.startsWith("sb-")&&e.key.endsWith("-auth-token")&&e.newValue&&configured()){auto=true;queue(250);}
    });
    setInterval(()=>{if(!document.hidden&&!inFlight)queue(200);},45000);
    setup();
    return {
      changed(){if(configured()&&auto){status("Chờ gộp","Có thay đổi tại máy. Đang chờ đồng bộ.");queue();}},
      refresh(){if(dlg.open)explain();}
    };
  }
  return {profile,fingerprint,reconcile,adapter,mount};
})();
