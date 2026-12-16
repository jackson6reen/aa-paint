/* מדידת המרות. להפעלה: מלאו את המזהים. ריק = לא נטען. */
const TRACKING = {
  metaPixelId: "",   // מזהה פיקסל של Meta
  googleTagId: "",   // AW-XXXXXXXXX או G-XXXXXXXX
};

(function () {
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  if (TRACKING.metaPixelId) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", TRACKING.metaPixelId);
    fbq("track", "PageView");
  }

  if (TRACKING.googleTagId) {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + TRACKING.googleTagId;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag("js", new Date());
    gtag("config", TRACKING.googleTagId);
  }

  document.addEventListener("click", function (e) {
    var link = e.target.closest("[data-track]");
    if (!link) return;
    var method = link.getAttribute("data-track");
    if (window.fbq) fbq("track", "Contact", { method: method });
    if (window.gtag) gtag("event", "generate_lead", { method: method });
  });
})();
