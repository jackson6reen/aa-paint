/* ===================== הגדרות העסק – לעדכן כאן ===================== */
const CONFIG = {
  whatsappNumber: "972503734973",   // פורמט בינלאומי בלי + ובלי מקפים
  phone: "050-373-4973",
  metaPixelId: "",                  // מספר פיקסל של Meta. ריק = לא נטען
  googleTagId: "",                  // AW-XXXXXXXXX או G-XXXXXXXX. ריק = לא נטען
};
/* =================================================================== */
(function(){
  var $=function(s,c){return (c||document).querySelector(s)}, $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var yr=$('#yr'); if(yr) yr.textContent=new Date().getFullYear();

  function track(name,params){
    try{ if(window.fbq) fbq('track',name,params||{}); }catch(e){}
    try{ if(window.gtag) gtag('event', name==='Lead'?'generate_lead':name, params||{}); }catch(e){}
  }
  if(CONFIG.metaPixelId){
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init',CONFIG.metaPixelId); fbq('track','PageView');
  }
  if(CONFIG.googleTagId){
    var s=document.createElement('script'); s.async=true; s.src='https://www.googletagmanager.com/gtag/js?id='+CONFIG.googleTagId; document.head.appendChild(s);
    window.dataLayer=window.dataLayer||[]; window.gtag=function(){dataLayer.push(arguments)}; gtag('js',new Date()); gtag('config',CONFIG.googleTagId);
  }

  function waUrl(text){ return 'https://wa.me/'+CONFIG.whatsappNumber+'?text='+encodeURIComponent(text); }
  $$('.js-wa').forEach(function(a){ a.href=waUrl('היי, הגעתי מהאתר ואשמח לקבל הצעת מחיר לעבודת צבע.'); a.target='_blank'; a.rel='noopener'; a.addEventListener('click',function(){track('Contact',{method:'whatsapp'})}); });
  $$('a[href^="tel:"]').forEach(function(a){ a.addEventListener('click',function(){track('Contact',{method:'phone'})}); });

  /* בחירת סוג בעיה מהקישורים */
  $$('[data-svc]').forEach(function(a){ a.addEventListener('click',function(){
    var r=$$('#svcChips input').filter(function(i){return i.value===a.getAttribute('data-svc')})[0]; if(r) r.checked=true;
  }); });

  var form=$('#quoteForm');
  if(form) form.addEventListener('submit',function(e){
    e.preventDefault();
    var name=form.name.value.trim(), town=form.town.value, sel=form.querySelector('input[name=svc]:checked'), svc=sel?sel.value:'';
    var ok=true;
    [[form.name,name],[form.town,town]].forEach(function(p){ p[0].style.borderColor=p[1]?'':'#c0392b'; if(!p[1]) ok=false; });
    if(!ok){ (name?form.town:form.name).focus(); return; }
    var msg='היי, הגעתי מהאתר של א.א עבודות צביעה\nשם: '+name+'\nיישוב: '+town+(svc?'\nמה הבעיה: '+svc:'')+'\nאצרף עכשיו תמונות של הקיר.';
    track('Lead',{service:svc,town:town});
    window.open(waUrl(msg),'_blank','noopener');
  });
})();
