(() => {
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      menuButton.textContent = open ? '×' : '☰';
    });
    nav.addEventListener('click', event => {
      if (event.target.closest('a')) {
        nav.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.textContent = '☰';
      }
    });
  }

  const list = document.querySelector('#directory-list');
  if (!list) return;
  const items = [...list.querySelectorAll('.directory-item')];
  const search = document.querySelector('#page-search');
  const count = document.querySelector('#result-count');
  const empty = document.querySelector('#empty-search');
  const directoryTitle = document.querySelector('#directory h2');
  const pills = [...document.querySelectorAll('.filter-pill')];
  let activeKind = 'all';
  if (directoryTitle) directoryTitle.textContent = `Explore all ${items.length} topic pages`;

  function update() {
    const query = (search?.value || '').trim().toLowerCase();
    let visible = 0;
    for (const item of items) {
      const matchesKind = activeKind === 'all' || item.dataset.kind === activeKind;
      const matchesText = !query || (item.dataset.search || '').includes(query);
      const show = matchesKind && matchesText;
      item.hidden = !show;
      if (show) visible++;
    }
    if (count) count.textContent = String(visible);
    if (empty) empty.hidden = visible !== 0;
  }

  search?.addEventListener('input', update);
  pills.forEach(pill => pill.addEventListener('click', () => {
    activeKind = pill.dataset.kind || 'all';
    pills.forEach(other => other.classList.toggle('active', other === pill));
    update();
  }));
  document.querySelectorAll('[data-filter-jump]').forEach(link => link.addEventListener('click', () => {
    activeKind = link.dataset.filterJump || 'all';
    const target = pills.find(pill => pill.dataset.kind === activeKind);
    pills.forEach(pill => pill.classList.toggle('active', pill === target));
    update();
  }));
  update();
})();
/* === Amar Cycle Works Global AI Chatbot === */
(function(){
  if(document.getElementById("acw-chat-root"))return;
  function initACW(){
    if(document.getElementById("acw-chat-root"))return;
    var NEW_ADDR="25 (B) Amar Cycle Works, near New Saini Flour Mills & Ganesh Ji Mandir, Kishan Marg, Barkat Nagar, Tonk Phatak, Jaipur, Rajasthan 302015";
    try{
      var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null,false);
      var n;
      while(n=walker.nextNode()){
        if(n.nodeValue&&n.nodeValue.indexOf("Barh Anaj Nagar")>-1){
          n.nodeValue=n.nodeValue.replace(/Kishan Marg,\s*Vinoba Basti,\s*Barh Anaj Nagar,\s*Tonk Phatak,\s*Jaipur,\s*Rajasthan\s*302015/gi,NEW_ADDR).replace(/Barh Anaj Nagar/gi,"Barkat Nagar");
        }
      }
    }catch(e){}
    var nav=document.querySelector(".nav-links");
    if(nav){
      var base=location.pathname.indexOf("/pages/")>-1?"../":"./";
      var contact=nav.querySelector('a[href*="contact.html"]');
      [["browse.html","Browse"],["posts.html","Posts"],["gallery.html","Gallery"]].forEach(function(item){
        if(!nav.querySelector('a[href*="'+item[0]+'"]')){
          var a=document.createElement("a");
          a.href=base+item[0];
          a.textContent=item[1];
          if(contact&&contact.parentNode===nav){nav.insertBefore(a,contact);}else{nav.appendChild(a);}
        }
      });
    }
    document.querySelectorAll(".popular-nav").forEach(function(d){
      d.addEventListener("mouseenter",function(){d.open=true;});
      d.addEventListener("mouseleave",function(){d.open=false;});
    });
    var css=document.createElement("style");
    css.textContent="#acw-chat-root{position:fixed;bottom:18px;right:18px;z-index:99999;font-family:system-ui,-apple-system,sans-serif}#acw-launcher{background:#1B4332;color:#fff;border:none;border-radius:999px;padding:12px 18px;font-weight:700;font-size:14px;cursor:pointer;box-shadow:0 10px 25px rgba(0,0,0,.22);display:flex;align-items:center;gap:8px}#acw-dot{width:9px;height:9px;border-radius:50%;background:#A3E635;display:inline-block}#acw-win{display:none;width:360px;max-width:calc(100vw - 28px);height:480px;max-height:78vh;background:#fff;border-radius:18px;box-shadow:0 18px 40px rgba(0,0,0,.24);overflow:hidden;flex-direction:column;margin-bottom:10px;border:1px solid #e5e7eb}#acw-head{background:#0F291E;color:#fff;padding:14px 16px;display:flex;justify-content:space-between;align-items:center}#acw-msgs{flex:1;overflow-y:auto;padding:12px;background:#F7F8F3;display:flex;flex-direction:column;gap:10px;font-size:13.5px}.acw-bot{align-self:flex-start;background:#fff;color:#111827;padding:10px 13px;border-radius:14px 14px 14px 4px;border:1px solid #e5e7eb;max-width:86%;line-height:1.45}.acw-usr{align-self:flex-end;background:#1B4332;color:#fff;padding:10px 13px;border-radius:14px 14px 4px 14px;max-width:82%;line-height:1.45}#acw-chips{display:flex;gap:6px;overflow-x:auto;padding:8px 10px;background:#fff;border-top:1px solid #f1f5f9}.acw-chip{white-space:nowrap;border:none;background:#E8F1E6;color:#1B4332;padding:5px 10px;border-radius:999px;font-size:12px;font-weight:600;cursor:pointer}#acw-form{display:flex;gap:6px;padding:10px;background:#fff;border-top:1px solid #e5e7eb}#acw-in{flex:1;padding:8px 12px;border-radius:10px;border:1px solid #d1d5db;font-size:13.5px;outline:none}#acw-send{background:#1B4332;color:#fff;border:none;border-radius:10px;padding:8px 14px;font-weight:600;cursor:pointer}.acw-link{display:inline-block;margin-top:6px;color:#1B4332;font-weight:700;text-decoration:underline}";
    document.head.appendChild(css);
    var root=document.createElement("div");
    root.id="acw-chat-root";
    root.innerHTML='<div id="acw-win"><div id="acw-head"><div><strong style="font-size:14px">Amar Cycle AI</strong><div style="font-size:11px;color:#a7f3d0">Barkat Nagar, Tonk Phatak · Instant Answers</div></div><button id="acw-close" type="button" style="background:none;border:none;color:#fff;font-size:20px;cursor:pointer;line-height:1">&times;</button></div><div id="acw-msgs"></div><div id="acw-chips"><button type="button" class="acw-chip" data-q="timings">Hours</button><button type="button" class="acw-chip" data-q="address">Location</button><button type="button" class="acw-chip" data-q="repairs">Repairs</button><button type="button" class="acw-chip" data-q="cycles">Cycles</button><button type="button" class="acw-chip" data-q="parts">Parts</button><button type="button" class="acw-chip" data-q="contact">Contact</button></div><form id="acw-form"><input id="acw-in" type="text" placeholder="Ask anything about cycles or repairs..." autocomplete="off" /><button id="acw-send" type="submit">Send</button></form></div><button id="acw-launcher" type="button"><span id="acw-dot"></span> Ask Amar AI</button>';
    document.body.appendChild(root);
    var S={phone:"097827 07474 / 097721 71731",email:"yashsaini0756@gmail.com",addr:NEW_ADDR,mapUrl:"https://maps.app.goo.gl/t3pBfyutsGGJK7Y38"};
    var KB=[
      {k:["time","timing","timings","open","close","closed","hour","hours","sunday","monday","saturday","kab","khulta","khulti","band","baje"],a:"We are open Sun-Thu & Sat 7:00 AM-8:00 PM, Friday 7:00 AM-9:00 PM. Call "+S.phone+" anytime to confirm."},
      {k:["where","address","location","map","maps","direction","directions","tonk","phatak","jaipur","kisan","kishan","barkat","saini","flour","ganesh","mandir","nearest","best","mechanic","near me","open now","now","kaha","kahan","shop"],a:"Visit Amar Cycle Works at "+S.addr+". Call "+S.phone+".",map:true},
      {k:["puncture","tube","tyre","tire","prevent","flat","air","pressure","hawa"],a:"We do quick Puncture Repair, Tube Replacement, and Tyre Replacement, and check rim/tyre condition to prevent repeat flats. Call "+S.phone+".",map:true},
      {k:["brake","brakes","wheel","spoke","truing","pedal","crank","saddle","seat","chain","gear","repair","repairs","service","fix","workshop","theek","kharab","banana"],a:"Our workshop handles Puncture Repair, Tube/Tyre Replacement, Brake Adjustment & Repair, Wheel Truing, Spoke Repair, Pedal/Crank Repair, and Saddle Adjustment. Inspection before estimate! Call "+S.phone+".",map:true},
      {k:["price","cost","rate","rates","charge","charges","estimate","kitna","paisa","paise","rupees","budget"],a:"Repairs follow inspection before estimate so you know the exact cost upfront. For current cycle or part prices, call "+S.phone+" or email "+S.email+"."},
      {k:["mtb","mountain","road","hybrid","kids","kid","child","ladies","girl","school","teen","single","speed","sports","trainer","second","used","old","cycle","cycles","buy","stock","available","new","lena","kharidna"],a:"We carry Kids', Ladies', School, Teen, Single-Speed, Mountain (MTB), Road, Hybrid, Sports, and Trainer cycles, plus used/second-hand checks. Call "+S.phone+" or email "+S.email+" to check today's stock!"},
      {k:["part","parts","accessory","accessories","helmet","lock","light","bell","basket","stand","compatible","compatibility"],a:"We stock cycle parts & accessories (tyres, tubes, brakes, chains, locks, lights, bells, saddles). Call "+S.phone+" to confirm compatibility."},
      {k:["size","frame","wheel","height","choose","guide","checklist","recommend","suggest","first","kaunsi"],a:"We help you pick the right frame & wheel size for kids, teens, and adults—and inspect used cycles with our checklist. Visit us or call "+S.phone+"!"},
      {k:["contact","phone","number","email","mail","call","whatsapp","enquiry","inquiry","book","owner","yash"],a:"Call "+S.phone+" or email "+S.email+" anytime. You can also use the enquiry form on our website!"},
      {k:["hi","hello","hey","namaste","hlo","helo","thanks","thank","ok","good"],a:"Namaste! Welcome to Amar Cycle Works (Barkat Nagar, Tonk Phatak, Jaipur). Ask me anything about cycles, repairs, parts, timings, or our location!"}
    ];
    var win=document.getElementById("acw-win"),msgs=document.getElementById("acw-msgs"),inp=document.getElementById("acw-in");
    function add(txt,cls,opts){
      var d=document.createElement("div");d.className=cls;d.textContent=txt;
      if(opts&&opts.map){
        var m=document.createElement("a");m.className="acw-link";m.href=S.mapUrl;m.target="_blank";m.rel="noopener noreferrer";m.textContent="Open in Google Maps";
        d.appendChild(document.createElement("br"));d.appendChild(m);
      }
      if(opts&&opts.mailQ){
        var a=document.createElement("a");a.className="acw-link";
        a.href="mailto:"+S.email+"?subject="+encodeURIComponent("Amar Cycle Works Question")+"&body="+encodeURIComponent("Question: "+opts.mailQ);
        a.textContent="Send this question via Email";
        d.appendChild(document.createElement("br"));d.appendChild(a);
      }
      msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;
    }
    add("Namaste! I'm Amar Cycle AI. Ask me anything about shop timings, repairs, cycle stock, parts, sizing, or directions.","acw-bot");
var API_PROXY="https://script.google.com/macros/s/AKfycbxWwBk-QTsVJ2cKJi8YaklMQtdB4co7L1Bw1w4IR7V1L6ZGCOpyCcCEqEmKxUZS750Ugg/exec";    var history=[];
    function ask(q){
      if(!q)return;
      add(q,"acw-usr");
      var typing=add("Thinking...","acw-bot");
      fetch(API_PROXY,{method:"POST",body:JSON.stringify({message:q,history:history})})
        .then(function(r){return r.json();})
        .then(function(data){
          if(typing&&typing.parentNode)typing.parentNode.removeChild(typing);
          var reply=(data&&data.reply)?data.reply:"Sorry, call "+S.phone+" for help.";
          add(reply,"acw-bot",{map:reply.indexOf("maps.app.goo.gl")>-1});
          if(data&&data.reply){
            history.push({role:"user",parts:[{text:q}]});
            history.push({role:"model",parts:[{text:reply}]});
            if(history.length>8)history=history.slice(-8);
          }
        })
        .catch(function(){
          if(typing&&typing.parentNode)typing.parentNode.removeChild(typing);
          add("Visit Amar Cycle Works at "+S.addr+". Call "+S.phone+".","acw-bot",{map:true});
        });
    }    document.getElementById("acw-launcher").onclick=function(){win.style.display=win.style.display==="flex"?"none":"flex";};
    document.getElementById("acw-close").onclick=function(){win.style.display="none";};
    document.getElementById("acw-form").onsubmit=function(e){e.preventDefault();var v=inp.value.trim();inp.value="";ask(v);};
    document.querySelectorAll(".acw-chip").forEach(function(b){b.onclick=function(){ask(b.getAttribute("data-q"));};});
  }
  if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",initACW);}else{initACW();}
})();
/* === Amar Cycle Works Global Photos & Real Google Reviews === */
(function(){
  function injectExtras(){
    if(document.getElementById("acw-reviews-sec"))return;
    var footer=document.querySelector("footer");
    if(!footer||!footer.parentNode)return;
    var base=location.pathname.indexOf("/pages/")>-1?"../":"./";
    var p=location.pathname.toLowerCase();

    var TOPIC_IMGS=[
      {m:["puncture","tube","tyre","tire"],u:"https://lh3.googleusercontent.com/grass-cs/AABkmLemnBQM7bcGuAdNcRIFswATUzWqtKXX14jXW6BDksoXB7JVE5YUYSjfezq1AWjR9XLvsEvBezMU7pzst8eGbMsYgizB1_cqUs-py-9k80kY66A__0pQC30eXLBXaK1wt1ca-6zRWCLr1Tg6=s0",a:"Bicycle puncture and tube repair service at Amar Cycle Works, Tonk Phatak, Jaipur",t:"Fast Puncture, Tube & Tyre Repair"},
      {m:["brake","wheel","spoke"],u:"https://lh3.googleusercontent.com/grass-cs/AABkmLfycXMntWqA-lNmaX_INUNMrjC9b8cUBy7Q8l1vswzr3DrsrhAii6pqaSgsT--pcgW_3-IV9dxkLlzdFYCM7bBSvG3eNz0H8K4_FKRhGbq2ceEykOoT2Gif-m41sB2vGI8TZbQ7AhmVMOM=s0",a:"Cycle brake adjustment and wheel alignment by Amar Cycle Works mechanic in Jaipur",t:"Precision Brake & Wheel Service"},
      {m:["kid","school","teen","trainer"],u:"https://lh3.googleusercontent.com/grass-cs/AABkmLeYYuaMF3uzXWGfYPOS9JNvy_idcai0nrtbqdjtrW8nfAlhNdYPkTu1LI6oSvN8dqHV8T2iiBKN9l5x8YF57gckd8jEhoyZaG4G_Y2VExQtd4qrQiHuugcdRkJiLLCIOMFZYG_myUFBXoI=s0",a:"Kids and school bicycles sized right at Amar Cycle Works, Barkat Nagar, Jaipur",t:"Kids', School & Teen Cycles"},
      {m:["mountain","mtb","sport"],u:"https://lh3.googleusercontent.com/grass-cs/AABkmLeKpQzzqftMMlvCXBvysE5U_188VXiAz1kbbV3H7-Q813PX0D8Q-NRgrHXUkK8CpAWxSwCFf0YoRGsUjSTEJKUq5cHjKEbIGXFPEaaU6itNZMhZpnv601oRb7qwhSlFAbJLqPIQctq4g=s0",a:"Mountain and geared MTB bicycles at Amar Cycle Works Jaipur",t:"Mountain Bikes (MTB) & Gear Cycles"},
      {m:["road","hybrid"],u:"https://lh3.googleusercontent.com/grass-cs/AABkmLdN8-IEZN76IIOh9fNcxv-nmc2p0DbpYz8XPCidz4wmmMV7kcj1HUWDXLKe2ZsxxCLj-MhgfRjfQdhpg_SN_L4Jd8ZsgrgX_ysn6xN8fHGhcnLhcQTwBs8609NUgK1esNqoQ7IDvRh76FE=s0",a:"Road and hybrid bicycles tuned for Jaipur roads at Amar Cycle Works",t:"Road & Hybrid Bicycles"},
      {m:["pedal","crank","chain","gear","saddle","used","second"],u:"https://lh3.googleusercontent.com/grass-cs/AABkmLdMatm6ZL7pQoHiDbp_KPkZAENnvXJOI1wyf3Zc9fUByGl1UmLp-IrT6zvz6pcCk10n6XLGWuVyA79Ncbb3DzgsQa9qJw9Z0IASXuATGtwa708n1rWfy50WRAe6ZqRmzZLIggpZKZp7Skqc=s0",a:"Bicycle chain, gear, and drivetrain maintenance at Amar Cycle Works Jaipur",t:"Drivetrain, Gear & Full Servicing"}
    ];
    var FALLBACK={u:"https://lh3.googleusercontent.com/grass-cs/AABkmLdN8-IEZN76IIOh9fNcxv-nmc2p0DbpYz8XPCidz4wmmMV7kcj1HUWDXLKe2ZsxxCLj-MhgfRjfQdhpg_SN_L4Jd8ZsgrgX_ysn6xN8fHGhcnLhcQTwBs8609NUgK1esNqoQ7IDvRh76FE=s0",a:"Daily commuter cycles and repair services at Amar Cycle Works, Tonk Phatak, Jaipur",t:"Cycles, Parts & Honest Repairs"};

    if(p.indexOf("/pages/")>-1||p.indexOf("browse.html")>-1||p.indexOf("contact.html")>-1){
      var picked=FALLBACK;
      for(var i=0;i<TOPIC_IMGS.length;i++){
        for(var j=0;j<TOPIC_IMGS[i].m.length;j++){
          if(p.indexOf(TOPIC_IMGS[i].m[j])>-1){picked=TOPIC_IMGS[i];break;}
        }
        if(picked!==FALLBACK)break;
      }
      var main=document.querySelector("main");
      if(main&&!document.getElementById("acw-page-photo")){
        var box=document.createElement("div");
        box.id="acw-page-photo";
        box.style.cssText="max-width:1120px;margin:20px auto;padding:0 20px;";
        box.innerHTML='<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px;align-items:center;background:#fff;border:1px solid #e3e6dc;border-radius:20px;padding:14px;box-shadow:0 10px 28px rgba(15,41,30,.08)"><img src="'+picked.u+'" alt="'+picked.a+'" loading="lazy" style="width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:14px;display:block"><div style="padding:6px 8px"><div style="font-size:11.5px;font-weight:700;color:#1B4332;text-transform:uppercase;letter-spacing:.08em">Amar Cycle Works · Tonk Phatak, Jaipur</div><h2 style="margin:6px 0 8px;font-size:21px;color:#0F291E">'+picked.t+'</h2><p style="margin:0 0 12px;font-size:13.5px;color:#49564f;line-height:1.5">25 (B) Amar Cycle Works, near New Saini Flour Mills &amp; Ganesh Ji Mandir, Kishan Marg, Barkat Nagar, Jaipur 302015</p><div style="display:flex;flex-wrap:wrap;gap:10px"><a href="tel:09782707474" style="background:#1B4332;color:#fff;padding:9px 16px;border-radius:999px;font-size:13px;font-weight:600;text-decoration:none">Call 097827 07474</a><a href="'+base+'gallery.html" style="background:#E8F1E6;color:#1B4332;padding:9px 16px;border-radius:999px;font-size:13px;font-weight:600;text-decoration:none">Workshop Gallery</a></div></div></div>';
        main.insertBefore(box,main.firstChild);
      }
    }

    var REVIEWS=[
      {n:"Farsaram Aanjana",r:4,t:"Excellent services"},
      {n:"GL MEENA",r:5,t:"Good services"},
      {n:"Kamal Kappor",r:4,t:"\u0905\u091a\u094d\u091b\u093e \u0939\u0948 (Is good)"},
      {n:"Manju Manish",r:5,t:"5-star Google rating for Amar Cycle Works, Tonk Phatak"},
      {n:"Aasharam Meena",r:5,t:"Hanuman ji — 5-star rated visit"},
      {n:"Chandan Barman",r:5,t:"5-star rated cycle service experience"}
    ];
    var sec=document.createElement("section");
    sec.id="acw-reviews-sec";
    sec.style.cssText="max-width:1120px;margin:40px auto;padding:0 20px;font-family:system-ui,-apple-system,sans-serif;";
    var cards=REVIEWS.map(function(rv){
      var stars="★".repeat(rv.r)+"☆".repeat(5-rv.r);
      return '<div style="background:#fff;border:1px solid #e3e6dc;border-radius:16px;padding:16px;box-shadow:0 4px 14px rgba(15,41,30,.05)"><div style="color:#eab308;font-size:15px;letter-spacing:1px">'+stars+'</div><p style="margin:8px 0;font-size:13.5px;color:#111827;line-height:1.5">'+rv.t+'</p><div style="font-size:12px;font-weight:700;color:#1B4332">— '+rv.n+' (Google Review)</div></div>';
    }).join("");
    sec.innerHTML='<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:12px;margin-bottom:18px"><div><div style="font-size:12px;font-weight:700;color:#1B4332;text-transform:uppercase;letter-spacing:.08em">Verified Google Reviews · 3.9 ★ (10 Reviews)</div><h2 style="margin:4px 0 0;font-size:24px;color:#0F291E">What Jaipur Riders Say About Amar Cycle Works</h2></div><a href="'+base+'posts.html" style="background:#1B4332;color:#fff;padding:10px 16px;border-radius:999px;font-size:13px;font-weight:600;text-decoration:none">Read Daily Workshop Posts</a></div><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px">'+cards+'</div>';
    footer.parentNode.insertBefore(sec,footer);
  }
  if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",injectExtras);}else{injectExtras();}
})();
/* === Amar Cycle Works Floating Video Ad Popup === */
(function(){
  function initVideoAd(){
    if(document.getElementById("acw-video-ad"))return;
    try{if(sessionStorage.getItem("acw_ad_closed")==="1")return;}catch(e){}
    var base=location.pathname.indexOf("/pages/")>-1?"../":"./";
    var box=document.createElement("div");
    box.id="acw-video-ad";
    box.style.cssText="position:fixed;bottom:18px;left:18px;z-index:99998;width:270px;max-width:calc(100vw - 96px);background:#0F291E;border-radius:16px;overflow:hidden;box-shadow:0 14px 34px rgba(0,0,0,.32);border:1px solid rgba(163,230,53,.4);font-family:system-ui,-apple-system,sans-serif;display:none;";
    box.innerHTML='<div style="display:flex;align-items:center;justify-content:space-between;padding:6px 10px;background:#1B4332;color:#fff;font-size:11.5px;font-weight:700"><span>Amar Cycle Works · Ad</span><div style="display:flex;gap:6px;align-items:center"><button id="acw-ad-mute" type="button" style="background:rgba(255,255,255,.15);border:none;color:#A3E635;border-radius:6px;padding:2px 7px;font-size:11px;font-weight:700;cursor:pointer">Sound</button><button id="acw-ad-close" type="button" aria-label="Close ad" style="background:none;border:none;color:#fff;font-size:17px;line-height:1;cursor:pointer;padding:0 3px">&times;</button></div></div><video id="acw-ad-vid" src="'+base+'amar-cycle-works-ad-epic.mp4" autoplay muted loop playsinline controls style="width:100%;display:block;aspect-ratio:16/9;background:#000"></video>';
    document.body.appendChild(box);
    var vid=document.getElementById("acw-ad-vid");
    vid.addEventListener("loadeddata",function(){box.style.display="block";});
    vid.addEventListener("error",function(){if(box.parentNode)box.parentNode.removeChild(box);});
    document.getElementById("acw-ad-close").onclick=function(){
      box.style.display="none";
      try{vid.pause();sessionStorage.setItem("acw_ad_closed","1");}catch(e){}
    };
    document.getElementById("acw-ad-mute").onclick=function(){
      vid.muted=!vid.muted;
      this.textContent=vid.muted?"Sound":"Mute";
    };
  }
  if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",initVideoAd);}else{initVideoAd();}
})();
