/* SCORM 1.2 wrapper. Falls back to localStorage (demo mode) when no LMS is found. */
window.SCORM = (function () {
  var api = null, ok = false, nInt = 0, PFX = "nom035demo_";
  function find(w) { var n = 0; while (w && !w.API && w.parent && w.parent !== w && n < 10) { w = w.parent; n++; } return w && w.API ? w.API : null; }
  function init() {
    try { api = find(window) || (window.opener ? find(window.opener) : null); } catch (e) { api = null; }
    if (api) { try { ok = String(api.LMSInitialize("")) === "true"; } catch (e) { ok = false; } }
    return ok;
  }
  function get(k) {
    if (ok) return api.LMSGetValue(k);
    try { return localStorage.getItem(PFX + k) || ""; } catch (e) { return ""; }
  }
  function set(k, v) {
    if (ok) return api.LMSSetValue(k, String(v));
    try { localStorage.setItem(PFX + k, String(v)); } catch (e) {}
  }
  function commit() { if (ok) api.LMSCommit(""); }
  function finish() { if (ok) { api.LMSCommit(""); api.LMSFinish(""); ok = false; } }
  function interaction(id, type, resp, result, secs) {
    if (!ok) return;
    var p = "cmi.interactions." + (nInt++) + ".";
    function hms(s) { s = Math.max(0, Math.round(s)); var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); s = s % 60; return (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s; }
    set(p + "id", id); set(p + "type", type); set(p + "student_response", resp);
    set(p + "result", result); set(p + "latency", hms(secs || 0));
  }
  function reset() { try { Object.keys(localStorage).forEach(function (k) { if (k.indexOf(PFX) === 0) localStorage.removeItem(k); }); } catch (e) {} }
  return { init: init, get: get, set: set, commit: commit, finish: finish, interaction: interaction, reset: reset, connected: function () { return ok; } };
})();
