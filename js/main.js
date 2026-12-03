/* An-Namirah website — konfigurasi & interaksi */
const CONFIG = {
FORM_ENDPOINT: "https://script.google.com/macros/s/AKfycbx_koKOWxq6czj8IXf31XyMTr6g4J7MdYLNNv_-OLsc6nh1Q6yLhsp7KjG3lDnvf_7W/exec",
WA_NUMBER: "6285862461369"
};
const burger = document.querySelector(".burger");
const menu = document.querySelector(".menu");
if (burger && menu) {
burger.addEventListener("click", () => {
const open = menu.classList.toggle("open");
burger.setAttribute("aria-expanded", open);
});
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));
}
const io = new IntersectionObserver(es => es.forEach(e => {
if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));
const form = document.getElementById("psb-form");
if (form) {
const ok = document.getElementById("form-ok");
const err = document.getElementById("form-err");
form.addEventListener("submit", async ev => {
ev.preventDefault();
ok.className = "alert"; err.className = "alert";
if (form.website.value) return; // honeypot
const dob = new Date(form.tanggal_lahir.value);
const now = new Date();
let age = now.getFullYear() - dob.getFullYear();
const m = now.getMonth() - dob.getMonth();
if (m < 0 || (m === 0 && now.getDate() < dob.getDate())) age--;
if (isNaN(age) || age < 12) {
err.textContent = "Mohon maaf, calon santri minimal berusia 12 tahun.";
err.className = "alert err";
return;
}
const data = Object.fromEntries(new FormData(form).entries());
delete data.website;
const btn = form.querySelector("button[type=submit]");
btn.disabled = true; btn.textContent = "Mengirim…";
const waText = [
"Assalamu'alaikum, saya ingin mendaftarkan calon santri An-Namirah (PSB Angkatan Kedua 2027/2028).",
"",
`Nama: ${data.nama}`,
`Tempat/Tgl Lahir: ${data.tempat_lahir}, ${data.tanggal_lahir}`,
`Sekolah Asal: ${data.sekolah_asal}`,
`Jenjang: ${data.jenjang}`,
`Orang Tua/Wali: ${data.wali}`,
`Alamat: ${data.alamat}`,
`No. WhatsApp: ${data.wa}`,
`Info dari: ${data.sumber || "-"}`
].join("\n");
const waUrl = `https://wa.me/${CONFIG.WA_NUMBER}?text=${encodeURIComponent(waText)}`;
try {
if (CONFIG.FORM_ENDPOINT) {
await fetch(CONFIG.FORM_ENDPOINT, {
method: "POST", mode: "no-cors",
headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
body: new URLSearchParams(data).toString()
});
ok.innerHTML = "Alhamdulillah, pendaftaran awal berhasil dikirim. Panitia akan menghubungi via WhatsApp. " +
`<a href="${waUrl}" target="_blank" rel="noopener" style="text-decoration:underline">Konfirmasi ke admin →</a>`;
ok.className = "alert ok";
form.reset();
} else {
window.open(waUrl, "_blank");
ok.textContent = "Data disiapkan. Silakan kirim pesan WhatsApp yang terbuka ke admin kami untuk menyelesaikan pendaftaran awal.";
ok.className = "alert ok";
}
} catch (e) {
err.textContent = "Gagal mengirim. Silakan daftar langsung lewat WhatsApp 0858 6246 1369.";
err.className = "alert err";
} finally {
btn.disabled = false; btn.textContent = "Kirim Pendaftaran Awal";
}
});
}