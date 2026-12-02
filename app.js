const apiInput = document.getElementById("api-base");
const deviceInput = document.getElementById("device");
const codeInput = document.getElementById("code");
const out = document.getElementById("result");
if (apiInput) apiInput.value = localStorage.getItem("charvi_api_base") || window.location.origin;
const saved = localStorage.getItem("charvi_device_id");
if (saved && deviceInput) deviceInput.value = saved;
document.getElementById("activate").onclick = async () => {
  const base = (apiInput?.value || window.location.origin).trim().replace(/\/+$/, "");
  const device_id = deviceInput.value.trim();
  const code = codeInput.value.trim();
  if (!/^https:\/\/[^/]+$/i.test(base)) { out.textContent = "API URL অবশ্যই https:// দিয়ে শুরু করুন।"; return; }
  if (!device_id || !code) { out.textContent = "Device ID ও Activation Password দিন।"; return; }
  out.textContent = "সংযোগ হচ্ছে…";
  try {
    const r = await fetch(base + "/api/activate", {
      method: "POST", headers: {"Content-Type":"application/json"},
      body: JSON.stringify({device_id, code, device_name:navigator.userAgent.slice(0,100)})
    });
    const d = await r.json();
    if (!r.ok) throw new Error(d.detail || "Activation failed");
    localStorage.setItem("charvi_api_base", base);
    localStorage.setItem("charvi_device_id", device_id);
    out.textContent = d.message || "Activation successful";
  } catch (e) {
    out.textContent = "সমস্যা: " + e.message;
  }
};
