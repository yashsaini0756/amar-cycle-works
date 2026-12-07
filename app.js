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
      const matchesText = !query || item.dataset.search.includes(query);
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
    if(document.getElementById("acw-chat-root"))return;document.querySelectorAll(".popular-nav").forEach(function(el){el.addEventListener("mouseenter",function(){el.open=true;});el.addEventListener("mouseleave",function(){el.open=false;});});var navLinks=document.querySelector(".nav-links");if(navLinks){var pfx=location.pathname.indexOf("/pages/")>-1?"../":"./";var ct=null;navLinks.querySelectorAll("a").forEach(function(a){if(!ct&&/contact/i.test(a.textContent))ct=a;});[["Browse","browse.html"],["Posts","posts.html"],["Gallery","gallery.html"]].forEach(function(it){var ex=false;navLinks.querySelectorAll("a").forEach(function(a){var h=a.getAttribute("href")||"";if(h.indexOf(it[1])>-1||a.textContent.trim().toLowerCase()===it[0].toLowerCase())ex=true;});if(!ex){var a=document.createElement("a");a.href=pfx+it[1];a.textContent=it[0];if(ct)navLinks.insertBefore(a,ct);else navLinks.appendChild(a);}});}
    var css=document.createElement("style");
    css.textContent="#acw-chat-root{position:fixed;bottom:18px;right:18px;z-index:99999;font-family:system-ui,-apple-system,sans-serif}#acw-launcher{background:#1B4332;color:#fff;border:none;border-radius:999px;padding:12px 18px;font-weight:700;font-size:14px;cursor:pointer;box-shadow:0 10px 25px rgba(0,0,0,.22);display:flex;align-items:center;gap:8px}#acw-dot{width:9px;height:9px;border-radius:50%;background:#A3E635;display:inline-block}#acw-win{display:none;width:360px;max-width:calc(100vw - 28px);height:480px;max-height:78vh;background:#fff;border-radius:18px;box-shadow:0 18px 40px rgba(0,0,0,.24);overflow:hidden;flex-direction:column;margin-bottom:10px;border:1px solid #e5e7eb}#acw-head{background:#0F291E;color:#fff;padding:14px 16px;display:flex;justify-content:space-between;align-items:center}#acw-msgs{flex:1;overflow-y:auto;padding:12px;background:#F7F8F3;display:flex;flex-direction:column;gap:10px;font-size:13.5px}.acw-bot{align-self:flex-start;background:#fff;color:#111827;padding:10px 13px;border-radius:14px 14px 14px 4px;border:1px solid #e5e7eb;max-width:86%;line-height:1.45}.acw-usr{align-self:flex-end;background:#1B4332;color:#fff;padding:10px 13px;border-radius:14px 14px 4px 14px;max-width:82%;line-height:1.45}#acw-chips{display:flex;gap:6px;overflow-x:auto;padding:8px 10px;background:#fff;border-top:1px solid #f1f5f9}.acw-chip{white-space:nowrap;border:none;background:#E8F1E6;color:#1B4332;padding:5px 10px;border-radius:999px;font-size:12px;font-weight:600;cursor:pointer}#acw-form{display:flex;gap:6px;padding:10px;background:#fff;border-top:1px solid #e5e7eb}#acw-in{flex:1;padding:8px 12px;border-radius:10px;border:1px solid #d1d5db;font-size:13.5px;outline:none}#acw-send{background:#1B4332;color:#fff;border:none;border-radius:10px;padding:8px 14px;font-weight:600;cursor:pointer}.acw-link{display:inline-block;margin-top:6px;color:#1B4332;font-weight:700;text-decoration:underline}";
    document.head.appendChild(css);
    var root=document.createElement("div");
    root.id="acw-chat-root";
    root.innerHTML='<div id="acw-win"><div id="acw-head"><div><strong style="font-size:14px">Amar Cycle AI</strong><div style="font-size:11px;color:#a7f3d0">Tonk Phatak, Jaipur · Instant Answers</div></div><button id="acw-close" type="button" style="background:none;border:none;color:#fff;font-size:20px;cursor:pointer;line-height:1">&times;</button></div><div id="acw-msgs"></div><div id="acw-chips"><button type="button" class="acw-chip" data-q="timings">Hours</button><button type="button" class="acw-chip" data-q="address">Location</button><button type="button" class="acw-chip" data-q="repairs">Repairs</button><button type="button" class="acw-chip" data-q="cycles">Cycles</button><button type="button" class="acw-chip" data-q="parts">Parts</button><button type="button" class="acw-chip" data-q="contact">Contact</button></div><form id="acw-form"><input id="acw-in" type="text" placeholder="Ask anything about cycles or repairs..." autocomplete="off" /><button id="acw-send" type="submit">Send</button></form></div><button id="acw-launcher" type="button"><span id="acw-dot"></span> Ask Amar AI</button>';
    document.body.appendChild(root);
    var S={phone:"097827 07474",email:"yashsaini0756@gmail.com",addr:"25 (B) Amar Cycle Works, near New Saini Flour Mills (\u0928\u094d\u092f\u0942 \u0938\u0948\u0928\u0940 \u092b\u094d\u0932\u094b\u0930 \u092e\u093f\u0932\u094d\u0938), Barkat Nagar, Tonk Phatak, Jaipur, Rajasthan 302015",mapUrl:"https://maps.app.goo.gl/t3pBfyutsGGJK7Y38"};
    var KB=[
      {k:["time","timing","timings","open","close","closed","hour","hours","sunday","monday","saturday","kab","khulta","khulti","band","baje"],a:"We are open Monday to Saturday, 10:00 AM–8:00 PM (Sunday closed; call "+S.phone+" to confirm holiday hours)."},
      {k:["where","address","location","map","maps","direction","directions","tonk","phatak","jaipur","kishan","kaha","kahan","shop,"nearest","best","mechanic","near me","open now","now""],a:"Visit Amar Cycle Works at "+S.addr+".+" Call "+S.phone+" (Mon-Sat, 10 AM-8 PM).",map:true},
      {k:["puncture","tube","tyre","tire","prevent","flat","air","pressure","hawa"],a:"We do quick Puncture Repair, Tube Replacement, and Tyre Replacement, and can check rim/tyre condition to prevent repeat flats. Visit Mon–Sat 10 AM–8 PM or call "+S.phone+"."},
      {k:["brake","brakes","wheel","spoke","truing","pedal","crank","saddle","seat","chain","gear","repair","repairs","service","fix","workshop","theek","kharab","banana","nearest","best","mechanic","near me","open now"],a:"Our workshop handles Puncture Repair, Tube/Tyre Replacement, Brake Adjustment & Repair, Wheel Truing, Spoke Repair, Pedal/Crank Repair, and Saddle Adjustment. Inspection before estimate—call "+S.phone+"!"+" Visit "+S.addr+".",map:true},
      {k:["price","cost","rate","rates","charge","charges","estimate","kitna","paisa","paise","rupees","budget"],a:"Repairs follow inspection before estimate so you know the exact cost upfront. For current cycle or part prices, call "+S.phone+" or email "+S.email+"."},
      {k:["mtb","mountain","road","hybrid","kids","kid","child","ladies","girl","school","teen","single","speed","sports","trainer","second","used","old","cycle","cycles","buy","stock","available","new","lena","kharidna"],a:"We carry Kids', Ladies', School, Teen, Single-Speed, Mountain (MTB), Road, Hybrid, Sports, and Trainer cycles, plus used/second-hand checks. Stock changes regularly—call "+S.phone+" or email "+S.email+" to check today's stock!"},
      {k:["part","parts","accessory","accessories","helmet","lock","light","bell","basket","stand","compatible","compatibility"],a:"We stock cycle parts & accessories (tyres, tubes, brakes, chains, locks, lights, bells, saddles). Share your cycle size or call "+S.phone+" to confirm compatibility."},
      {k:["size","frame","wheel","height","choose","guide","checklist","recommend","suggest","first","kaunsi"],a:"We help you pick the right frame & wheel size for kids, teens, and adults—and inspect used cycles with our checklist. Tell us the rider's age/height at the shop or call "+S.phone+"!"},
      {k:["contact","phone","number","email","mail","call","whatsapp","enquiry","inquiry","book","owner","yash"],a:"Call "+S.phone+" or email "+S.email+" anytime. You can also use the enquiry form on our website!"},
      {k:["hi","hello","hey","namaste","hlo","helo","thanks","thank","ok","good"],a:"Namaste! Welcome to Amar Cycle Works (Tonk Phatak, Jaipur). Ask me anything about cycles, repairs, parts, timings, or our location!"}
    ];
    var win=document.getElementById("acw-win"),msgs=document.getElementById("acw-msgs"),inp=document.getElementById("acw-in");
    function add(txt,cls,mailQ,showMap){
      var d=document.createElement("div");d.className=cls;d.textContent=txt;
      if(mailQ){
        var a=document.createElement("a");a.className="acw-link";
        a.href="mailto:"+S.email+"?subject="+encodeURIComponent("Amar Cycle Works Question")+"&body="+encodeURIComponent("Question: "+mailQ);
        a.textContent="Send this question via Email";
        d.appendChild(document.createElement("br"));d.appendChild(a);
      }
     if(showMap){var m=document.createElement("a");m.className="acw-link";m.href=S.mapUrl;m.target="_blank";m.rel="noopener noreferrer";m.textContent="Open in Google Maps";d.appendChild(document.createElement("br"));d.appendChild(m);}
      msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;
    }
    add("Namaste! I'm Amar Cycle AI. Ask me anything about shop timings, repairs, cycle stock, parts, sizing, or directions.","acw-bot");
    function ask(q){
      if(!q)return;add(q,"acw-usr");
      var l=q.toLowerCase(),best=null,bs=0;
      KB.forEach(function(it){var s=0;it.k.forEach(function(w){if(l.indexOf(w)>-1)s++;});if(s>bs){bs=s;best=it;}});
      if(best){add(best.a,"acw-bot",null,best.map);}
      else{add("Great question! For specific details on \""+q+"\", call "+S.phone+" (Mon–Sat, 10 AM–8 PM) or send it to "+S.email+" below.","acw-bot",q);}
    }
    document.getElementById("acw-launcher").onclick=function(){win.style.display=win.style.display==="flex"?"none":"flex";};
    document.getElementById("acw-close").onclick=function(){win.style.display="none";};
    document.getElementById("acw-form").onsubmit=function(e){e.preventDefault();var v=inp.value.trim();inp.value="";ask(v);};
    document.querySelectorAll(".acw-chip").forEach(function(b){b.onclick=function(){ask(b.getAttribute("data-q"));};});
  }
  if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",initACW);}else{initACW();}
})();
