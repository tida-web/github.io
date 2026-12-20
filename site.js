/* Shared by every page. Set your GoatCounter code here once. */
{
const yr = document.getElementById("yr"); if (yr) yr.textContent = new Date().getFullYear();
/* ============ VISIT TRACKING (GoatCounter) ============
   1. Sign up free at goatcounter.com and pick a code, e.g. "tidasaw".
   2. Put that code below. Visits, referrers, countries and devices
      then show up on https://<code>.goatcounter.com
   3. Optional: in GoatCounter settings tick "Allow adding visitor counts
      on your website" to show the visit counter in the footer. */
const GOATCOUNTER_CODE = "";   // e.g. "tidasaw"

window.track = function (path, title) {
  if (window.goatcounter && goatcounter.count) goatcounter.count({path, title, event: true});
};
document.addEventListener("click", e => {
  const t = e.target.closest("[data-track]"); if (t) track(t.dataset.track, t.textContent.trim());
});
if (GOATCOUNTER_CODE) {
  const s = document.createElement("script");
  s.async = true; s.src = "https://gc.zgo.at/count.js";
  s.dataset.goatcounter = `https://${GOATCOUNTER_CODE}.goatcounter.com/count`;
  document.head.appendChild(s);
  fetch(`https://${GOATCOUNTER_CODE}.goatcounter.com/counter/TOTAL.json`)
    .then(r => r.ok ? r.json() : null)
    .then(d => { if (d && d.count) { const v = document.getElementById("visits"); v.textContent = `${d.count} visits`; v.hidden = false; } })
    .catch(() => {});
}
}
