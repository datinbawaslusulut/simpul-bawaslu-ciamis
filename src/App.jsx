import React, { useState, useEffect, useMemo, useCallback, useRef } from "react";
import {
  LayoutGrid, Building2, Grid2x2, ArrowLeftRight, FileText, LogOut,
  Search, Plus, Pencil, Trash2, ShieldCheck, AlertTriangle,
  RefreshCw, Lock, Download, Printer, Eye, EyeOff, Users, Landmark, Upload,
} from "lucide-react";
import {
  fetchAll, addRecord, updateRecord, deleteRecord, verifyRecord,
  addKolaborasi, updateKolaborasi, deleteKolaborasi,
  login, logout, getSavedSession, APPS_SCRIPT_URL,
  listUsers, addUser, updateUser, resetPassword, deleteUser,
  saveParpolWilayah, deleteParpolWilayah, saveParpolWilayahBulk,
} from "./storage.js";

// ---------- Palet warna & konstanta (mengikuti acuan desain) ----------
// ---------- Logo ----------
const LOGO_SRC = "data:image/png;base64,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";

function LogoMark({ size = 48 }) {
  return (
    <div className="inline-flex items-center justify-center shrink-0" style={{ width: size, height: size, borderRadius: size * 0.22, padding: size * 0.1, backgroundColor: "#fff" }}>
      <img src={LOGO_SRC} alt="Logo SIMPUL" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
    </div>
  );
}

const C = {
  bg: "#f4f6f8", card: "#ffffff", text: "#172033", muted: "#6b7280", line: "#e5e7eb",
  primary: "#173b72", primaryDark: "#102e59", primaryHover: "#214a82", accent: "#d6a84f",
  danger: "#b42318", ok: "#067647",
};
const TAG = {
  green: { bg: "#e7f6ee", fg: "#067647" },
  yellow: { bg: "#fff5d9", fg: "#8a5b00" },
  red: { bg: "#fdecec", fg: "#b42318" },
  blue: { bg: "#eaf0ff", fg: "#234f9b" },
};
const KATEGORI_LIST = ["Pemerintah", "Penyelenggara", "Parpol", "Lembaga Pendidikan", "Ormas/LSM", "Media", "Komunitas"];
const STATUS_TAG = { "Terverifikasi": "green", "Belum Verifikasi": "yellow", "Perlu Update": "red" };
const QUADRANT_TAG = { "Prioritas Utama": "red", "Jaga Hubungan Strategis": "yellow", "Informasi & Pelibatan": "blue", "Pantau": "green" };
const STALE_DAYS = 90;

function classify(influence, interest) {
  const hi = Number(influence) >= 4, hInt = Number(interest) >= 4;
  if (hi && hInt) return "Prioritas Utama";
  if (hi && !hInt) return "Jaga Hubungan Strategis";
  if (!hi && hInt) return "Informasi & Pelibatan";
  return "Pantau";
}
function daysSince(dateStr) {
  if (!dateStr) return 9999;
  return Math.floor((Date.now() - new Date(dateStr).getTime()) / 86400000);
}
function formatTanggal(dateStr) {
  try { return new Date(dateStr).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }); }
  catch { return dateStr; }
}
function initial(name) { return (name || "?").trim().charAt(0).toUpperCase(); }

const emptyForm = { nama: "", kategori: KATEGORI_LIST[0], wilayah: "", namaPIC: "", kontak: "", ketua: "", sekretaris: "", bendahara: "", skKepengurusan: "", namaLO: "", kontakLO: "", rekening: "", jumlahPengurus: "", jumlahPerempuan: "", influence: 3, interest: 3, isuKolaborasi: "" };
const emptyKolabForm = { tanggal: new Date().toISOString().slice(0, 10), stakeholderId: "", kegiatan: "", hasil: "", status: "Tindak Lanjut", catatan: "" };

const SEED = [
  { nama: "KPU Kabupaten Ciamis", kategori: "Penyelenggara", wilayah: "Ciamis", namaPIC: "", kontak: "", influence: 5, interest: 5, isuKolaborasi: "Koordinasi kelembagaan, sinkronisasi data" },
  { nama: "Pemerintah Kabupaten Ciamis", kategori: "Pemerintah", wilayah: "Ciamis", namaPIC: "", kontak: "", influence: 5, interest: 4, isuKolaborasi: "Koordinasi lintas instansi" },
  { nama: "Universitas Islam Darussalam", kategori: "Lembaga Pendidikan", wilayah: "Ciamis", namaPIC: "", kontak: "", influence: 4, interest: 5, isuKolaborasi: "Pendidikan pemilih, riset kepemiluan" },
  { nama: "Media Lokal Ciamis", kategori: "Media", wilayah: "Ciamis", namaPIC: "", kontak: "", influence: 3, interest: 4, isuKolaborasi: "Publikasi dan diseminasi informasi" },
  { nama: "Kesbangpol Kabupaten Ciamis", kategori: "Pemerintah", wilayah: "Ciamis", namaPIC: "", kontak: "", influence: 4, interest: 3, isuKolaborasi: "Stabilitas politik lokal" },
  { nama: "Organisasi Pengawas Partisipatif", kategori: "Ormas/LSM", wilayah: "Ciamis", namaPIC: "", kontak: "", influence: 2, interest: 4, isuKolaborasi: "Pengawasan partisipatif" },
  { nama: "Parpol Peserta Pemilu", kategori: "Ormas/LSM", wilayah: "Ciamis", namaPIC: "", kontak: "", influence: 3, interest: 2, isuKolaborasi: "Kepatuhan kampanye" },
  { nama: "Komunitas Pemuda Ciamis", kategori: "Komunitas", wilayah: "Ciamis", namaPIC: "", kontak: "", influence: 2, interest: 3, isuKolaborasi: "Edukasi pemilih pemula" },
];

export default function App() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const saved = getSavedSession();
    if (saved) setUser(saved.user);
    setChecking(false);
  }, []);

  const notConfigured = !APPS_SCRIPT_URL || APPS_SCRIPT_URL.includes("TEMPEL_URL");
  if (notConfigured) {
    return (
      <div style={{ backgroundColor: C.bg, minHeight: "100vh", fontFamily: "Inter, 'Segoe UI', Arial, sans-serif" }} className="flex items-center justify-center p-6">
        <div className="max-w-md p-6 rounded-2xl border" style={{ backgroundColor: C.card, borderColor: C.line }}>
          <h1 className="font-bold text-lg mb-2">Belum terhubung ke Google Sheets</h1>
          <p className="text-sm" style={{ color: C.muted }}>
            Buka <code>src/storage.js</code>, ganti <code>APPS_SCRIPT_URL</code> dengan URL Web App Apps Script Anda, lalu muat ulang.
          </p>
        </div>
      </div>
    );
  }
  if (checking) return null;
  if (!user) return <LoginScreen onLoggedIn={setUser} />;
  return <Shell user={user} onLoggedOut={() => setUser(null)} />;
}

function LoginScreen({ onLoggedIn }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e) {
    e.preventDefault();
    setBusy(true); setError("");
    try { onLoggedIn(await login(username.trim(), password)); }
    catch (err) { setError(err.message || "Login gagal"); }
    finally { setBusy(false); }
  }

  return (
    <div style={{ backgroundColor: C.primaryDark, minHeight: "100vh", fontFamily: "Inter, 'Segoe UI', Arial, sans-serif" }} className="flex items-center justify-center p-6">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <LogoMark size={104} />
          <div className="text-white font-extrabold text-3xl tracking-wide mt-4">SIMPUL</div>
          <div className="text-xs mt-2" style={{ color: "#9db3d6" }}>Sekretariat Bawaslu Kabupaten Ciamis</div>
        </div>
        <form onSubmit={submit} className="p-6 rounded-2xl" style={{ backgroundColor: C.card }}>
          <div className="flex items-center gap-2 mb-5" style={{ color: C.muted }}><Lock size={15} /><span className="text-sm font-semibold">Masuk ke akun Anda</span></div>
          {error && <div className="mb-4 px-3 py-2 rounded-lg text-sm" style={{ backgroundColor: TAG.red.bg, color: TAG.red.fg }}>{error}</div>}
          <div className="mb-4">
            <label className="text-xs font-semibold block mb-1.5" style={{ color: C.muted }}>Username</label>
            <input autoFocus value={username} onChange={(e) => setUsername(e.target.value)} className="w-full px-3 py-2.5 rounded-lg border text-sm" style={{ borderColor: "#d6dbe2" }} required />
          </div>
          <div className="mb-6">
            <label className="text-xs font-semibold block mb-1.5" style={{ color: C.muted }}>Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2.5 pr-10 rounded-lg border text-sm"
                style={{ borderColor: "#d6dbe2" }}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
                style={{ color: C.muted }}
                aria-label={showPassword ? "Sembunyikan password" : "Lihat password"}
                tabIndex={-1}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
          <button disabled={busy} className="w-full py-2.5 rounded-lg text-sm font-semibold text-white" style={{ backgroundColor: C.primary }}>{busy ? "Memeriksa…" : "Masuk"}</button>
        </form>
        <p className="text-center text-xs mt-5" style={{ color: "#9db3d6" }}>Belum punya akun? Hubungi Verifikator/pengelola SIMPUL.</p>
      </div>
    </div>
  );
}

const NAV_ITEMS = [
  { key: "dashboard", label: "Dashboard", icon: LayoutGrid, title: "Dashboard Strategis" },
  { key: "stakeholder", label: "Data Stakeholder", icon: Building2, title: "Data Stakeholder" },
  { key: "parpol", label: "Partai Politik", icon: Landmark, title: "Data Partai Politik" },
  { key: "mapping", label: "Pemetaan Stakeholder", icon: Grid2x2, title: "Pemetaan Stakeholder" },
  { key: "collab", label: "Kolaborasi", icon: ArrowLeftRight, title: "Kolaborasi" },
  { key: "report", label: "Laporan", icon: FileText, title: "Laporan" },
  { key: "users", label: "Pengguna", icon: Users, title: "Manajemen Pengguna", adminOnly: true },
];
const ROLE_LABEL = { operator: "Operator", verifikator: "Verifikator", admin: "Admin" };

function Shell({ user, onLoggedOut }) {
  const [page, setPage] = useState("dashboard");
  const [stakeholders, setStakeholders] = useState([]);
  const [kolaborasi, setKolaborasi] = useState([]);
  const [parpolWilayah, setParpolWilayah] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [seeding, setSeeding] = useState(false);

  const [query, setQuery] = useState("");
  const [collabQuery, setCollabQuery] = useState("");
  const [reportFilter, setReportFilter] = useState(null);

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [profileItem, setProfileItem] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);
  const [verifyTarget, setVerifyTarget] = useState(null);

  const [kolabFormOpen, setKolabFormOpen] = useState(false);
  const [editingKolabId, setEditingKolabId] = useState(null);
  const [kolabForm, setKolabForm] = useState(emptyKolabForm);
  const [confirmDeleteKolabId, setConfirmDeleteKolabId] = useState(null);

  const isAdmin = user.role === "admin";
  const isVerifikator = user.role === "verifikator" || isAdmin; // admin punya semua hak verifikator

  // Layar "Memuat…" hanya tampil pada pemuatan pertama. Pemuatan ulang setelah simpan/hapus/verifikasi
  // berjalan diam-diam agar halaman (dan nomor halaman paginasi) tidak ter-reset.
  const loadedOnce = useRef(false);
  const load = useCallback(async () => {
    if (!loadedOnce.current) setLoading(true);
    setError("");
    try {
      const { stakeholders, kolaborasi, parpolWilayah } = await fetchAll();
      setStakeholders(stakeholders || []);
      setKolaborasi(kolaborasi || []);
      setParpolWilayah(parpolWilayah || []);
      loadedOnce.current = true;
    } catch (e) { setError("Tidak dapat memuat data dari Google Sheets."); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);

  async function handleLogout() { await logout(); onLoggedOut(); }

  async function seedInitialData() {
    setSeeding(true); setError("");
    try { for (const item of SEED) await addRecord(item); await load(); }
    catch (e) { setError("Gagal mengisi data awal."); }
    finally { setSeeding(false); }
  }

  const enriched = useMemo(() => stakeholders.map((d) => ({ ...d, quadrant: classify(d.influence, d.interest), stale: daysSince(d.updatedAt) > STALE_DAYS })), [stakeholders]);

  const stats = useMemo(() => {
    const total = enriched.length;
    const prioritas = enriched.filter((d) => d.quadrant === "Prioritas Utama").length;
    const perluUpdate = enriched.filter((d) => d.status === "Perlu Update" || d.stale).length;
    const kolaborasiAktif = kolaborasi.filter((k) => k.status === "Tindak Lanjut").length;
    const byKategori = {};
    KATEGORI_LIST.forEach((k) => { byKategori[k] = enriched.filter((d) => d.kategori === k).length; });
    const byStatus = {
      "Terverifikasi": enriched.filter((d) => d.status === "Terverifikasi").length,
      "Belum Verifikasi": enriched.filter((d) => d.status === "Belum Verifikasi").length,
      "Perlu Update": enriched.filter((d) => d.status === "Perlu Update").length,
    };
    const byQuadrant = { "Prioritas Utama": 0, "Jaga Hubungan Strategis": 0, "Informasi & Pelibatan": 0, "Pantau": 0 };
    enriched.forEach((d) => { byQuadrant[d.quadrant] += 1; });
    return { total, prioritas, perluUpdate, kolaborasiAktif, byKategori, byStatus, byQuadrant };
  }, [enriched, kolaborasi]);

  const filteredStakeholders = useMemo(() => {
    let list = enriched;
    if (reportFilter === "prioritas") list = list.filter((d) => d.quadrant === "Prioritas Utama");
    if (reportFilter === "update") list = list.filter((d) => d.status === "Perlu Update" || d.stale);
    if (!query.trim()) return list;
    const q = query.toLowerCase();
    return list.filter((d) => [d.nama, d.kategori, d.wilayah].join(" ").toLowerCase().includes(q));
  }, [enriched, query, reportFilter]);

  const filteredKolaborasi = useMemo(() => {
    if (!collabQuery.trim()) return kolaborasi;
    const q = collabQuery.toLowerCase();
    return kolaborasi.filter((k) => [k.stakeholderNama, k.kegiatan, k.hasil].join(" ").toLowerCase().includes(q));
  }, [kolaborasi, collabQuery]);

  function openAdd() { setEditingId(null); setForm(emptyForm); setFormOpen(true); }
  function openEdit(item) {
    setEditingId(item.id);
    setForm({ nama: item.nama, kategori: item.kategori, wilayah: item.wilayah || "", namaPIC: item.namaPIC || "", kontak: item.kontak || "", ketua: item.ketua || "", sekretaris: item.sekretaris || "", bendahara: item.bendahara || "", skKepengurusan: item.skKepengurusan || "", namaLO: item.namaLO || "", kontakLO: item.kontakLO || "", rekening: item.rekening || "", jumlahPengurus: item.jumlahPengurus ?? "", jumlahPerempuan: item.jumlahPerempuan ?? "", influence: item.influence, interest: item.interest, isuKolaborasi: item.isuKolaborasi || "" });
    setFormOpen(true);
  }
  function closeForm() { setFormOpen(false); setEditingId(null); setForm(emptyForm); }

  async function submitForm(e) {
    e.preventDefault();
    if (!form.nama.trim()) return;
    if (form.kategori === "Parpol" && isNum(form.jumlahPengurus) && isNum(form.jumlahPerempuan) && Number(form.jumlahPerempuan) > Number(form.jumlahPengurus)) {
      setError("Jumlah kepengurusan perempuan tidak boleh melebihi jumlah kepengurusan."); return;
    }
    setSaving(true); setError("");
    try {
      const payload = { ...form, influence: Number(form.influence), interest: Number(form.interest) };
      if (editingId) await updateRecord(editingId, payload); else await addRecord(payload);
      await load(); closeForm();
    } catch (e2) { setError(e2.message); }
    finally { setSaving(false); }
  }

  async function doDelete(id) {
    setSaving(true);
    try { await deleteRecord(id); await load(); }
    catch (e) { setError(e.message); }
    finally { setSaving(false); setConfirmDeleteId(null); }
  }

  async function submitVerify(decision, catatan) {
    setSaving(true);
    try { await verifyRecord(verifyTarget.id, decision, catatan); await load(); setVerifyTarget(null); }
    catch (e) { setError(e.message); }
    finally { setSaving(false); }
  }

  function openAddKolab(stakeholderId) {
    setEditingKolabId(null);
    setKolabForm({ ...emptyKolabForm, stakeholderId: stakeholderId || (stakeholders[0] && stakeholders[0].id) || "" });
    setKolabFormOpen(true);
  }
  function closeKolabForm() { setKolabFormOpen(false); setEditingKolabId(null); setKolabForm(emptyKolabForm); }

  async function submitKolabForm(e) {
    e.preventDefault();
    setSaving(true); setError("");
    try {
      const stakeholder = stakeholders.find((s) => s.id === kolabForm.stakeholderId);
      const payload = { ...kolabForm, stakeholderNama: stakeholder ? stakeholder.nama : "" };
      if (editingKolabId) await updateKolaborasi(editingKolabId, payload); else await addKolaborasi(payload);
      await load(); closeKolabForm();
    } catch (e2) { setError(e2.message); }
    finally { setSaving(false); }
  }

  async function doDeleteKolab(id) {
    setSaving(true);
    try { await deleteKolaborasi(id); await load(); }
    catch (e) { setError(e.message); }
    finally { setSaving(false); setConfirmDeleteKolabId(null); }
  }

  function exportCsv(list) {
    const data = Array.isArray(list) ? list : enriched;
    const header = ["Nama", "Kategori", "Alamat", "PIC", "Kontak PIC", "Ketua", "Sekretaris", "Bendahara", "No. SK Kepengurusan", "Nama LO", "HP LO", "Jumlah Kepengurusan (Kab/Kota)", "Jumlah Kepengurusan Perempuan (Kab/Kota)", "Keterwakilan Perempuan Kab/Kota (%)", "No. Rekening", "Pengaruh", "Kepentingan", "Kuadran", "Status Data", "Catatan Verifikasi", "Diperbarui"];
    const rows = data.map((d) => [d.nama, d.kategori, d.wilayah, d.namaPIC, d.kontak, d.ketua, d.sekretaris, d.bendahara, d.skKepengurusan, d.namaLO, d.kontakLO, d.jumlahPengurus, d.jumlahPerempuan, pctPerempuan(d.jumlahPengurus, d.jumlahPerempuan) ?? "", hasText(d.rekening) ? `="${d.rekening}"` : "", d.influence, d.interest, d.quadrant, d.status, d.catatanVerifikasi, d.updatedAt]);
    const csv = [header, ...rows].map((r) => r.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "simpul-stakeholder.csv"; a.click();
    URL.revokeObjectURL(url);
  }

  const activeNav = NAV_ITEMS.find((n) => n.key === page);

  return (
    <div style={{ fontFamily: "Inter, 'Segoe UI', Arial, sans-serif", backgroundColor: C.bg, color: C.text, minHeight: "100vh" }}>
      <style>{`.print-only { display: none; }
@page { size: A4 landscape; margin: 12mm; }
@media print {
  .print-only { display: block !important; }
  .no-print { display:none !important; }
  .print-area { border: none !important; padding: 0 !important; margin: 0 !important; }
  .print-area * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
}`}</style>
      <div className="flex min-h-screen">
        <aside className="no-print w-60 shrink-0 hidden md:block sticky top-0 self-start h-screen overflow-y-auto" style={{ backgroundColor: C.primaryDark, color: "#fff" }}>
          <div className="p-6">
            <div className="flex items-center gap-3">
              <LogoMark size={44} />
              <div className="font-extrabold text-2xl tracking-wide">SIMPUL</div>
            </div>
            <div className="text-[10px] mt-3 opacity-70 leading-snug">Sistem Informasi Manajemen Pemutakhiran Data Stakeholder</div>
          </div>
          <nav className="px-3">
            {NAV_ITEMS.filter((it) => !it.adminOnly || isAdmin).map((it) => {
              const Icon = it.icon; const active = page === it.key;
              return (
                <button key={it.key} onClick={() => { setPage(it.key); setReportFilter(null); }}
                  className="w-full flex items-center gap-3 px-3.5 py-2.5 mb-1 rounded-lg text-sm text-left"
                  style={{ backgroundColor: active ? C.primaryHover : "transparent", color: active ? "#fff" : "#dbe7f5" }}>
                  <Icon size={16} strokeWidth={2} />{it.label}
                  {it.key === "stakeholder" && stats.byStatus["Belum Verifikasi"] > 0 && (
                    <span className="ml-auto text-[10px] px-1.5 py-0.5 rounded-full font-bold" style={{ backgroundColor: C.accent, color: C.primaryDark }}>{stats.byStatus["Belum Verifikasi"]}</span>
                  )}
                </button>
              );
            })}
          </nav>
          <div className="px-6 py-5 mt-4" style={{ borderTop: "1px solid #22406e" }}>
            <div className="flex items-center gap-2 mb-1">
              {isVerifikator ? <ShieldCheck size={13} style={{ color: C.accent }} /> : <Pencil size={13} style={{ color: "#9db3d6" }} />}
              <span className="text-sm font-semibold">{user.nama}</span>
            </div>
            <div className="text-xs mb-3" style={{ color: "#9db3d6" }}>{ROLE_LABEL[user.role] || "Operator"}</div>
            <button onClick={handleLogout} className="flex items-center gap-1.5 text-xs" style={{ color: "#9db3d6" }}><LogOut size={12} /> Keluar</button>
          </div>
        </aside>

        <main className="flex-1 min-w-0">
          <header className="no-print h-[70px] flex items-center justify-between px-8" style={{ backgroundColor: C.card, borderBottom: `1px solid ${C.line}` }}>
            <strong>{activeNav.title}</strong>
            <div className="flex items-center gap-3">
              {saving && <span className="text-xs flex items-center gap-1.5" style={{ color: C.muted }}><RefreshCw size={12} className="animate-spin" /> Menyimpan…</span>}
              <button onClick={load} className="p-2 rounded-lg hover:bg-black/5" aria-label="Muat ulang"><RefreshCw size={15} style={{ color: C.muted }} /></button>
              <div className="text-sm" style={{ color: C.muted }}>● {user.nama}</div>
            </div>
          </header>

          <div className="p-7 max-w-[1400px] mx-auto">
            {error && (
              <div className="mb-4 px-4 py-3 rounded-lg flex items-center gap-2 text-sm" style={{ backgroundColor: TAG.red.bg, color: TAG.red.fg }}>
                <AlertTriangle size={16} /> {error}
              </div>
            )}

            {page === "users" && isAdmin ? (
              <UsersPage currentUser={user} />
            ) : loading ? (
              <div className="text-sm" style={{ color: C.muted }}>Memuat data dari Google Sheets…</div>
            ) : stakeholders.length === 0 ? (
              <div>
                <p className="text-sm mb-3" style={{ color: C.muted }}>Spreadsheet masih kosong. Isi dengan data contoh?</p>
                <button onClick={seedInitialData} disabled={seeding} className="px-4 py-2.5 rounded-lg text-sm font-semibold text-white" style={{ backgroundColor: C.primary }}>
                  {seeding ? "Mengisi…" : "Isi data contoh"}
                </button>
              </div>
            ) : page === "dashboard" ? (
              <DashboardPage stats={stats} enriched={enriched} setPage={setPage} setReportFilter={setReportFilter} />
            ) : page === "stakeholder" ? (
              <StakeholderPage
                data={filteredStakeholders} query={query} setQuery={setQuery} onAdd={openAdd} onEdit={openEdit}
                onProfile={setProfileItem} onDelete={(id) => setConfirmDeleteId(id)} onVerify={setVerifyTarget}
                isVerifikator={isVerifikator} reportFilter={reportFilter} clearFilter={() => setReportFilter(null)}
              />
            ) : page === "parpol" ? (
              <ParpolPage
                parpol={stakeholders.filter((d) => d.kategori === "Parpol")} wilayah={parpolWilayah}
                isVerifikator={isVerifikator} onChanged={load} goStakeholder={() => setPage("stakeholder")}
              />
            ) : page === "mapping" ? (
              <MappingPage enriched={enriched} stats={stats} />
            ) : page === "collab" ? (
              <CollabPage
                data={filteredKolaborasi} query={collabQuery} setQuery={setCollabQuery}
                onAdd={() => openAddKolab()} onDelete={(id) => setConfirmDeleteKolabId(id)}
                isVerifikator={isVerifikator}
              />
            ) : (
              <ReportPage stats={stats} enriched={enriched} userName={user.nama} onPreview={(f) => { setReportFilter(f); setPage("stakeholder"); }} onExportCsv={exportCsv} />
            )}
          </div>
        </main>
      </div>

      {formOpen && <StakeholderForm form={form} setForm={setForm} editing={!!editingId} onClose={closeForm} onSubmit={submitForm} />}
      {profileItem && <ProfileModal item={profileItem} onClose={() => setProfileItem(null)} />}
      {confirmDeleteId && (
        <ConfirmDialog title="Hapus stakeholder ini?" desc={`"${stakeholders.find((d) => d.id === confirmDeleteId)?.nama}" akan dihapus dari basis data.`}
          onCancel={() => setConfirmDeleteId(null)} onConfirm={() => doDelete(confirmDeleteId)} />
      )}
      {verifyTarget && <VerifyDialog item={verifyTarget} onClose={() => setVerifyTarget(null)} onSubmit={submitVerify} />}

      {kolabFormOpen && (
        <KolaborasiForm form={kolabForm} setForm={setKolabForm} stakeholders={stakeholders} editing={!!editingKolabId} onClose={closeKolabForm} onSubmit={submitKolabForm} />
      )}
      {confirmDeleteKolabId && (
        <ConfirmDialog title="Hapus catatan kegiatan ini?" desc="Riwayat kolaborasi ini akan dihapus."
          onCancel={() => setConfirmDeleteKolabId(null)} onConfirm={() => doDeleteKolab(confirmDeleteKolabId)} />
      )}
    </div>
  );
}

// ---------- Komponen kecil ----------

function Tag({ children, color = "blue" }) {
  const t = TAG[color] || TAG.blue;
  return <span className="inline-block px-2.5 py-1 rounded-full text-xs font-bold" style={{ backgroundColor: t.bg, color: t.fg }}>{children}</span>;
}
function StatusTag({ status }) { return <Tag color={STATUS_TAG[status] || "yellow"}>{status || "Belum Verifikasi"}</Tag>; }
function QuadrantTag({ quadrant }) { return <Tag color={QUADRANT_TAG[quadrant] || "blue"}>{quadrant}</Tag>; }

function Card({ label, value, hint, hintColor }) {
  return (
    <div className="rounded-2xl p-5" style={{ backgroundColor: C.card, border: `1px solid ${C.line}` }}>
      <div className="text-sm" style={{ color: C.muted }}>{label}</div>
      <div className="text-3xl font-extrabold my-2">{value}</div>
      <div className="text-xs" style={{ color: hintColor || C.ok }}>{hint}</div>
    </div>
  );
}
function Panel({ title, children, style }) {
  return (
    <div className="rounded-2xl p-5" style={{ backgroundColor: C.card, border: `1px solid ${C.line}`, ...style }}>
      {title && <h3 className="text-base font-bold mb-4">{title}</h3>}
      {children}
    </div>
  );
}
function BarRow({ label, value, max }) {
  const pct = max > 0 ? Math.round((value / max) * 100) : 0;
  return (
    <div className="flex items-center gap-2.5 my-3">
      <span className="text-sm" style={{ width: 125 }}>{label}</span>
      <div className="flex-1 h-2.5 rounded-lg overflow-hidden" style={{ backgroundColor: "#edf0f4" }}>
        <div className="h-full rounded-lg" style={{ width: `${pct}%`, backgroundColor: "#315f9d" }} />
      </div>
      <span className="text-xs" style={{ color: C.muted }}>{value}</span>
    </div>
  );
}
function Toolbar({ children }) { return <div className="flex gap-2.5 mb-4">{children}</div>; }
function SearchInput({ value, onChange, placeholder }) {
  return (
    <div className="relative flex-1">
      <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: C.muted }} />
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder}
        className="w-full pl-10 pr-3 py-2.5 rounded-lg border text-sm" style={{ borderColor: "#d6dbe2" }} />
    </div>
  );
}
function Btn({ children, onClick, variant = "primary", type = "button", disabled }) {
  const styles = {
    primary: { backgroundColor: C.primary, color: "#fff" },
    secondary: { backgroundColor: "#eef2f7", color: C.primary },
    gold: { backgroundColor: C.accent, color: C.text },
    danger: { backgroundColor: TAG.red.bg, color: TAG.red.fg },
  };
  return (
    <button type={type} onClick={onClick} disabled={disabled} className="rounded-lg px-4 py-2.5 text-sm font-semibold whitespace-nowrap" style={styles[variant]}>
      {children}
    </button>
  );
}

// ---------- Paginasi ----------

const PAGE_SIZES = [10, 25, 50];

function usePagination(items, resetKey) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  useEffect(() => { setPage(1); }, [resetKey, pageSize]);
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const current = Math.min(page, totalPages);
  const pageItems = useMemo(() => items.slice((current - 1) * pageSize, current * pageSize), [items, current, pageSize]);
  return { page: current, setPage, pageSize, setPageSize, totalPages, pageItems, total: items.length };
}

function pageNumbers(current, total) {
  const nums = [...new Set([1, total, current - 1, current, current + 1])].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b);
  const out = [];
  nums.forEach((n, i) => { if (i > 0 && n - nums[i - 1] > 1) out.push("…" + n); out.push(n); });
  return out;
}

function Pagination({ p }) {
  if (p.total === 0) return null;
  const from = (p.page - 1) * p.pageSize + 1;
  const to = Math.min(p.page * p.pageSize, p.total);
  const btn = "min-w-[34px] h-[34px] px-2 rounded-lg text-sm font-semibold";
  return (
    <div className="no-print flex flex-wrap items-center justify-between gap-3 mt-4 pt-4" style={{ borderTop: `1px solid ${C.line}` }}>
      <div className="flex items-center gap-3 text-sm" style={{ color: C.muted }}>
        <span>Menampilkan {from}–{to} dari {p.total}</span>
        <select value={p.pageSize} onChange={(e) => p.setPageSize(Number(e.target.value))} className="px-2 py-1 rounded-lg border text-sm" style={{ borderColor: "#d6dbe2" }} aria-label="Baris per halaman">
          {PAGE_SIZES.map((n) => <option key={n} value={n}>{n} / halaman</option>)}
        </select>
      </div>
      <div className="flex items-center gap-1">
        <button disabled={p.page <= 1} onClick={() => p.setPage(p.page - 1)} className={btn} style={{ backgroundColor: "#eef2f7", color: C.primary, opacity: p.page <= 1 ? 0.4 : 1 }}>‹ Sebelumnya</button>
        {pageNumbers(p.page, p.totalPages).map((n) => typeof n === "string"
          ? <span key={n} className="px-1" style={{ color: C.muted }}>…</span>
          : <button key={n} onClick={() => p.setPage(n)} className={btn} style={n === p.page ? { backgroundColor: C.primary, color: "#fff" } : { backgroundColor: "#eef2f7", color: C.primary }}>{n}</button>)}
        <button disabled={p.page >= p.totalPages} onClick={() => p.setPage(p.page + 1)} className={btn} style={{ backgroundColor: "#eef2f7", color: C.primary, opacity: p.page >= p.totalPages ? 0.4 : 1 }}>Berikutnya ›</button>
      </div>
    </div>
  );
}

// ---------- Dashboard ----------

function DashboardPage({ stats, enriched, setPage, setReportFilter }) {
  const maxKategori = Math.max(1, ...Object.values(stats.byKategori));
  const maxStatus = Math.max(1, ...Object.values(stats.byStatus));
  const prioritasList = enriched.filter((d) => d.quadrant === "Prioritas Utama").slice(0, 6);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-1.5">Dashboard Strategis Stakeholder</h1>
      <div className="text-sm mb-6" style={{ color: C.muted }}>Ringkasan kondisi data stakeholder dan informasi strategis Bawaslu Kabupaten Ciamis.</div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card label="Total Stakeholder" value={stats.total} hint="Basis data terintegrasi" />
        <Card label="Stakeholder Prioritas" value={stats.prioritas}
          hint={`${stats.total ? Math.round((stats.prioritas / stats.total) * 100) : 0}% dari total`} />
        <Card label="Perlu Pemutakhiran" value={stats.perluUpdate} hint="Perlu tindak lanjut" hintColor={C.danger} />
        <Card label="Kolaborasi Aktif" value={stats.kolaborasiAktif} hint="Status tindak lanjut" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        <Panel title="Stakeholder berdasarkan kategori">
          {KATEGORI_LIST.map((k) => <BarRow key={k} label={k} value={stats.byKategori[k]} max={maxKategori} />)}
        </Panel>
        <Panel title="Status kualitas data">
          {Object.entries(stats.byStatus).map(([k, v]) => <BarRow key={k} label={k} value={v} max={maxStatus} />)}
        </Panel>
      </div>

      <Panel title="Stakeholder prioritas terbaru" style={{ marginTop: 18 }}>
        {prioritasList.length === 0 ? (
          <p className="text-sm" style={{ color: C.muted }}>Belum ada stakeholder pada kuadran Prioritas Utama.</p>
        ) : (
          <table className="w-full text-sm">
            <thead><tr style={{ color: C.muted }}><th className="text-left font-semibold py-2.5">Stakeholder</th><th className="text-left font-semibold py-2.5">Kategori</th><th className="text-left font-semibold py-2.5">Pengaruh</th><th className="text-left font-semibold py-2.5">Kepentingan</th><th className="text-left font-semibold py-2.5">Posisi</th></tr></thead>
            <tbody>
              {prioritasList.map((d) => (
                <tr key={d.id} style={{ borderTop: `1px solid ${C.line}` }}>
                  <td className="py-3 font-bold">{d.nama}</td>
                  <td className="py-3">{d.kategori}</td>
                  <td className="py-3">{d.influence}/5</td>
                  <td className="py-3">{d.interest}/5</td>
                  <td className="py-3"><QuadrantTag quadrant={d.quadrant} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Panel>
    </div>
  );
}

// ---------- Data Stakeholder ----------

function StakeholderPage({ data, query, setQuery, onAdd, onEdit, onProfile, onDelete, onVerify, isVerifikator, reportFilter, clearFilter }) {
  const p = usePagination(data, query + "|" + reportFilter);
  return (
    <div>
      <h1 className="text-2xl font-bold mb-1.5">Data Stakeholder</h1>
      <div className="text-sm mb-6" style={{ color: C.muted }}>Database terintegrasi, terverifikasi, dan dapat dimutakhirkan secara berkala.</div>

      {reportFilter && (
        <div className="mb-4 px-4 py-2.5 rounded-lg text-sm flex items-center justify-between" style={{ backgroundColor: TAG.blue.bg, color: TAG.blue.fg }}>
          <span>Menampilkan hasil saring dari halaman Laporan.</span>
          <button onClick={clearFilter} className="font-semibold underline">Tampilkan semua</button>
        </div>
      )}

      <Toolbar>
        <SearchInput value={query} onChange={setQuery} placeholder="Cari nama stakeholder, kategori, atau alamat..." />
        <Btn onClick={onAdd}><span className="inline-flex items-center gap-1.5"><Plus size={15} /> Tambah Stakeholder</span></Btn>
      </Toolbar>

      <Panel>
        <table className="w-full text-sm">
          <thead>
            <tr style={{ color: C.muted }}>
              <th className="text-left font-semibold py-2.5">Stakeholder</th>
              <th className="text-left font-semibold py-2.5">Kategori</th>
              <th className="text-left font-semibold py-2.5">Alamat</th>
              <th className="text-left font-semibold py-2.5">Pengaruh</th>
              <th className="text-left font-semibold py-2.5">Kepentingan</th>
              <th className="text-left font-semibold py-2.5">Status Data</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {p.pageItems.map((d) => (
              <tr key={d.id} style={{ borderTop: `1px solid ${C.line}` }}>
                <td className="py-3 font-bold">{d.nama}</td>
                <td className="py-3">{d.kategori}</td>
                <td className="py-3">{d.wilayah}</td>
                <td className="py-3">{d.influence}</td>
                <td className="py-3">{d.interest}</td>
                <td className="py-3">
                  <StatusTag status={d.status} />
                  {d.status === "Perlu Update" && d.catatanVerifikasi && (
                    <div className="text-xs mt-1" style={{ color: C.danger }}>{d.catatanVerifikasi}</div>
                  )}
                </td>
                <td className="py-3">
                  <div className="flex items-center justify-end gap-1.5">
                    {isVerifikator && d.status === "Belum Verifikasi" && (
                      <button onClick={() => onVerify(d)} className="text-xs px-2.5 py-1.5 rounded-lg font-semibold" style={{ backgroundColor: TAG.green.bg, color: TAG.green.fg }}>Verifikasi</button>
                    )}
                    {isVerifikator && d.status === "Terverifikasi" && (
                      <button onClick={() => onVerify(d)} className="text-xs px-2.5 py-1.5 rounded-lg font-semibold" style={{ backgroundColor: TAG.yellow.bg, color: TAG.yellow.fg }} title="Kembalikan ke Operator untuk diinput ulang">Kembalikan</button>
                    )}
                    <Btn variant="secondary" onClick={() => onProfile(d)}>Profil</Btn>
                    <button onClick={() => onEdit(d)} className="p-1.5 rounded-lg hover:bg-black/5" aria-label="Ubah"><Pencil size={15} style={{ color: C.muted }} /></button>
                    {isVerifikator && <button onClick={() => onDelete(d.id)} className="p-1.5 rounded-lg hover:bg-black/5" aria-label="Hapus"><Trash2 size={15} style={{ color: C.muted }} /></button>}
                  </div>
                </td>
              </tr>
            ))}
            {data.length === 0 && <tr><td colSpan={7} className="py-10 text-center text-sm" style={{ color: C.muted }}>Tidak ada stakeholder yang cocok.</td></tr>}
          </tbody>
        </table>
        <Pagination p={p} />
      </Panel>
    </div>
  );
}

function FieldLabel({ children }) { return <label className="text-xs font-semibold block mb-1.5" style={{ color: C.muted }}>{children}</label>; }
function Field({ label, children, full }) {
  return <div className={full ? "col-span-2" : ""}><FieldLabel>{label}</FieldLabel>{children}</div>;
}
const inputCls = "w-full px-3 py-2.5 rounded-lg border text-sm";
const inputStyle = { borderColor: "#d7dce3" };

function ModalShell({ title, sub, onClose, children, wide }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: "#00000077" }}>
      <div className={`w-full ${wide ? "max-w-2xl" : "max-w-lg"} rounded-2xl p-6 max-h-[90vh] overflow-auto`} style={{ backgroundColor: C.card }}>
        <div className="flex items-start justify-between">
          <div><h2 className="text-xl font-bold">{title}</h2>{sub && <p className="text-sm mt-1" style={{ color: C.muted }}>{sub}</p>}</div>
          <button onClick={onClose} className="text-2xl leading-none" aria-label="Tutup">×</button>
        </div>
        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}

function StakeholderForm({ form, setForm, editing, onClose, onSubmit }) {
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  return (
    <ModalShell title={editing ? "Ubah Stakeholder" : "Tambah Stakeholder"} sub="Data akan masuk antrean verifikasi bila diperlukan." onClose={onClose} wide>
      <form onSubmit={onSubmit}>
        {editing && (
          <div className="text-xs px-3 py-2 rounded-lg mb-4" style={{ backgroundColor: "#f1efe7", color: C.muted }}>
            Perubahan pada data terverifikasi akan mengembalikannya ke status "Belum Verifikasi" (kecuali Anda Verifikator).
          </div>
        )}
        <div className="grid grid-cols-2 gap-3.5">
          <Field label="Nama Lembaga/Organisasi" full>
            <input required value={form.nama} onChange={set("nama")} placeholder="Contoh: KPU Kabupaten Ciamis" className={inputCls} style={inputStyle} />
          </Field>
          <Field label="Kategori">
            <select value={form.kategori} onChange={set("kategori")} className={inputCls} style={inputStyle}>
              {KATEGORI_LIST.map((k) => <option key={k}>{k}</option>)}
            </select>
          </Field>
          <Field label="Alamat">
            <input value={form.wilayah} onChange={set("wilayah")} placeholder="Alamat lengkap" className={inputCls} style={inputStyle} />
          </Field>
          <Field label="Nama PIC">
            <input value={form.namaPIC} onChange={set("namaPIC")} placeholder="Nama penanggung jawab" className={inputCls} style={inputStyle} />
          </Field>
          <Field label="Kontak PIC (opsional)">
            <input value={form.kontak} onChange={set("kontak")} placeholder="No. HP / email" className={inputCls} style={inputStyle} />
          </Field>
          <div className="col-span-2 text-xs font-semibold pt-1" style={{ color: C.muted }}>Struktur Organisasi (opsional)</div>
          <Field label="Ketua/Kepala/Pimpinan">
            <input value={form.ketua} onChange={set("ketua")} placeholder="Nama Ketua/Kepala/Pimpinan" className={inputCls} style={inputStyle} />
          </Field>
          <Field label="Sekretaris">
            <input value={form.sekretaris} onChange={set("sekretaris")} placeholder="Nama Sekretaris" className={inputCls} style={inputStyle} />
          </Field>
          <Field label="Bendahara">
            <input value={form.bendahara} onChange={set("bendahara")} placeholder="Nama Bendahara" className={inputCls} style={inputStyle} />
          </Field>
          {form.kategori === "Parpol" && (
            <>
              <div className="col-span-2 text-xs font-semibold pt-2" style={{ color: TAG.blue.fg }}>Data Khusus Partai Politik</div>
              <Field label="Nomor SK Kepengurusan (Kemenkumham)">
                <input value={form.skKepengurusan} onChange={set("skKepengurusan")} placeholder="Contoh: AHU-0001234.AH.11.01 Tahun 2023" className={inputCls} style={inputStyle} />
              </Field>
              <Field label="Nama LO (Liaison Officer)">
                <input value={form.namaLO} onChange={set("namaLO")} placeholder="Nama penghubung resmi partai" className={inputCls} style={inputStyle} />
              </Field>
              <Field label="Nomor HP LO" full>
                <input value={form.kontakLO} onChange={set("kontakLO")} placeholder="Nomor HP yang bisa dihubungi" className={inputCls} style={inputStyle} />
              </Field>
              <Field label="Jumlah kepengurusan (tingkat kabupaten/kota)">
                <input type="number" min="0" step="1" value={form.jumlahPengurus} onChange={set("jumlahPengurus")} placeholder="Jumlah seluruh pengurus" className={inputCls} style={inputStyle} />
              </Field>
              <Field label="Jumlah kepengurusan perempuan (kab/kota)">
                <input type="number" min="0" step="1" value={form.jumlahPerempuan} onChange={set("jumlahPerempuan")} placeholder="Jumlah pengurus perempuan" className={inputCls} style={inputStyle} />
                <p className="text-xs mt-1" style={{ color: C.muted }}>Keterwakilan perempuan: {fmtPct(pctPerempuan(form.jumlahPengurus, form.jumlahPerempuan))}</p>
              </Field>
              <Field label="Nomor rekening" full>
                <input value={form.rekening} onChange={set("rekening")} placeholder="Nama bank dan nomor rekening" className={inputCls} style={inputStyle} />
              </Field>
            </>
          )}
          <Field label="Pengaruh (1–5)">
            <select value={form.influence} onChange={set("influence")} className={inputCls} style={inputStyle}>
              {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </Field>
          <Field label="Kepentingan (1–5)">
            <select value={form.interest} onChange={set("interest")} className={inputCls} style={inputStyle}>
              {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </Field>
          <Field label="Isu/Potensi Kolaborasi" full>
            <textarea rows={3} value={form.isuKolaborasi} onChange={set("isuKolaborasi")} placeholder="Pendidikan pemilih, pengawasan partisipatif, dll." className={inputCls} style={inputStyle} />
          </Field>
        </div>
        <div className="flex justify-end gap-2 mt-5">
          <Btn variant="secondary" onClick={onClose}>Batal</Btn>
          <button type="submit" className="rounded-lg px-4 py-2.5 text-sm font-semibold text-white" style={{ backgroundColor: C.primary }}>
            {editing ? "Simpan Perubahan" : "Simpan & Ajukan Verifikasi"}
          </button>
        </div>
      </form>
    </ModalShell>
  );
}

function ProfileModal({ item, onClose }) {
  return (
    <ModalShell title="" onClose={onClose} wide>
      <div className="grid grid-cols-[110px_1fr] gap-5">
        <div className="w-[110px] h-[110px] rounded-full flex items-center justify-center text-3xl font-extrabold" style={{ backgroundColor: "#e9eef5", color: "#315f9d" }}>{initial(item.nama)}</div>
        <div>
          <h2 className="text-xl font-bold">{item.nama}</h2>
          <p className="text-sm mt-0.5" style={{ color: C.muted }}>Profil Stakeholder Strategis</p>
          <div className="flex gap-2 mt-2"><StatusTag status={item.status} /><QuadrantTag quadrant={item.quadrant} /></div>
        </div>
      </div>
      <hr className="my-5" style={{ borderColor: C.line }} />
      <div className="grid grid-cols-2 gap-3.5">
        <Field label="Kategori"><input readOnly value={item.kategori} className={inputCls} style={inputStyle} /></Field>
        <Field label="Alamat"><input readOnly value={item.wilayah || "-"} className={inputCls} style={inputStyle} /></Field>
        <Field label="Nama PIC"><input readOnly value={item.namaPIC || "-"} className={inputCls} style={inputStyle} /></Field>
        <Field label="Kontak PIC"><input readOnly value={item.kontak || "-"} className={inputCls} style={inputStyle} /></Field>
        <Field label="Ketua/Kepala/Pimpinan"><input readOnly value={item.ketua || "-"} className={inputCls} style={inputStyle} /></Field>
        <Field label="Sekretaris"><input readOnly value={item.sekretaris || "-"} className={inputCls} style={inputStyle} /></Field>
        <Field label="Bendahara"><input readOnly value={item.bendahara || "-"} className={inputCls} style={inputStyle} /></Field>
        {item.kategori === "Parpol" && (
          <>
            <Field label="Nomor SK Kepengurusan (Kemenkumham)"><input readOnly value={item.skKepengurusan || "-"} className={inputCls} style={inputStyle} /></Field>
            <Field label="Nama LO (Liaison Officer)"><input readOnly value={item.namaLO || "-"} className={inputCls} style={inputStyle} /></Field>
            <Field label="Nomor HP LO"><input readOnly value={item.kontakLO || "-"} className={inputCls} style={inputStyle} /></Field>
            <Field label="Jumlah kepengurusan (kab/kota)"><input readOnly value={item.jumlahPengurus === "" || item.jumlahPengurus == null ? "-" : item.jumlahPengurus} className={inputCls} style={inputStyle} /></Field>
            <Field label="Jumlah kepengurusan perempuan (kab/kota)"><input readOnly value={item.jumlahPerempuan === "" || item.jumlahPerempuan == null ? "-" : `${item.jumlahPerempuan} (${fmtPct(pctPerempuan(item.jumlahPengurus, item.jumlahPerempuan))})`} className={inputCls} style={inputStyle} /></Field>
            <Field label="Nomor rekening"><input readOnly value={item.rekening || "-"} className={inputCls} style={inputStyle} /></Field>
          </>
        )}
        <Field label="Pengaruh"><input readOnly value={`${item.influence} / 5`} className={inputCls} style={inputStyle} /></Field>
        <Field label="Kepentingan"><input readOnly value={`${item.interest} / 5`} className={inputCls} style={inputStyle} /></Field>
        <Field label="Isu/Potensi Kolaborasi" full><textarea readOnly rows={3} value={item.isuKolaborasi || "-"} className={inputCls} style={inputStyle} /></Field>
        <Field label="Terakhir diperbarui"><input readOnly value={formatTanggal(item.updatedAt)} className={inputCls} style={inputStyle} /></Field>
        <Field label="Dibuat oleh"><input readOnly value={item.dibuatOleh || "-"} className={inputCls} style={inputStyle} /></Field>
      </div>
    </ModalShell>
  );
}

function VerifyDialog({ item, onClose, onSubmit }) {
  const [catatan, setCatatan] = useState("");
  // Data yang sudah Terverifikasi dapat dikembalikan ke Operator (status menjadi Perlu Update)
  if (item.status === "Terverifikasi") {
    return (
      <ModalShell title="Kembalikan ke Operator" onClose={onClose}>
        <p className="text-sm font-bold">{item.nama}</p>
        <p className="text-xs mb-4" style={{ color: C.muted }}>{item.kategori} · {item.wilayah}</p>
        <p className="text-sm mb-4">Status data akan menjadi <b>Perlu Update</b> dan alasan di bawah tampil kepada Operator. Setelah Operator memperbaiki dan menyimpan, data masuk kembali ke antrean verifikasi.</p>
        <FieldLabel>Alasan / bagian yang perlu diinput ulang (wajib diisi)</FieldLabel>
        <textarea rows={3} value={catatan} onChange={(e) => setCatatan(e.target.value)} className={inputCls} style={{ ...inputStyle, marginBottom: 20 }} placeholder="Contoh: mohon input ulang data pengurus dan nomor SK" />
        <div className="flex justify-end gap-2">
          <Btn variant="secondary" onClick={onClose}>Batal</Btn>
          <button disabled={!catatan.trim()} onClick={() => onSubmit("update", catatan.trim())} className="rounded-lg px-4 py-2.5 text-sm font-semibold text-white" style={{ backgroundColor: C.danger, opacity: catatan.trim() ? 1 : 0.5 }}>Kembalikan</button>
        </div>
      </ModalShell>
    );
  }
  return (
    <ModalShell title="Verifikasi Data" onClose={onClose}>
      <p className="text-sm font-bold">{item.nama}</p>
      <p className="text-xs mb-4" style={{ color: C.muted }}>{item.kategori} · {item.wilayah}</p>
      <FieldLabel>Catatan (opsional, terutama jika meminta update)</FieldLabel>
      <textarea rows={3} value={catatan} onChange={(e) => setCatatan(e.target.value)} className={inputCls} style={{ ...inputStyle, marginBottom: 20 }} placeholder="Contoh: mohon lengkapi kontak PIC" />
      <div className="flex justify-end gap-2">
        <Btn variant="danger" onClick={() => onSubmit("update", catatan)}>Minta Update</Btn>
        <button onClick={() => onSubmit("approve", catatan)} className="rounded-lg px-4 py-2.5 text-sm font-semibold text-white" style={{ backgroundColor: C.ok }}>Setujui / Verifikasi</button>
      </div>
    </ModalShell>
  );
}

function ConfirmDialog({ title, desc, onCancel, onConfirm }) {
  return (
    <ModalShell title={title} onClose={onCancel}>
      <p className="text-sm mb-5" style={{ color: C.muted }}>{desc} Tindakan ini tidak dapat dibatalkan.</p>
      <div className="flex justify-end gap-2">
        <Btn variant="secondary" onClick={onCancel}>Batal</Btn>
        <button onClick={onConfirm} className="rounded-lg px-4 py-2.5 text-sm font-semibold text-white" style={{ backgroundColor: C.danger }}>Hapus</button>
      </div>
    </ModalShell>
  );
}

// ---------- Pemetaan Stakeholder ----------

function MappingPage({ enriched, stats }) {
  const groups = { "Jaga Hubungan Strategis": [], "Prioritas Utama": [], "Pantau": [], "Informasi & Pelibatan": [] };
  enriched.forEach((d) => groups[d.quadrant].push(d));

  const quadBox = (name) => (
    <div key={name} className="border p-3.5 text-xs min-w-0" style={{ borderColor: "#dfe4ea", minHeight: 150 }}>
      <b>{name.toUpperCase()} <span className="font-normal" style={{ color: C.muted }}>({groups[name].length})</span></b>
      <div className="flex flex-wrap gap-1.5 mt-2 overflow-y-auto pr-1" style={{ maxHeight: 260 }}>
        {groups[name].length === 0 && <span style={{ color: C.muted }}>Belum ada</span>}
        {groups[name].map((d) => (
          <span key={d.id} className="px-2 py-1 rounded-full" style={{ backgroundColor: "#eaf0f8" }}>{d.nama}</span>
        ))}
      </div>
    </div>
  );

  return (
    <div>
      <h1 className="text-2xl font-bold mb-1.5">Pemetaan Stakeholder</h1>
      <div className="text-sm mb-6" style={{ color: C.muted }}>Matriks Pengaruh × Kepentingan untuk menentukan prioritas pendekatan.</div>

      <Panel>
        <div className="flex gap-3">
          <div className="flex items-center justify-center font-bold text-sm shrink-0" style={{ writingMode: "vertical-rl", color: C.muted, width: 28 }}>PENGARUH →</div>
          <div className="flex-1 min-w-0">
            <div className="grid" style={{ gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)" }}>
              {quadBox("Jaga Hubungan Strategis")}
              {quadBox("Prioritas Utama")}
              {quadBox("Pantau")}
              {quadBox("Informasi & Pelibatan")}
            </div>
            <div className="text-center font-bold text-sm pt-3" style={{ color: C.muted }}>KEPENTINGAN →</div>
          </div>
        </div>
      </Panel>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        <Panel title="Prioritas">
          <p className="mb-2"><QuadrantTag quadrant="Prioritas Utama" /> <span className="ml-1.5 text-sm">{stats.byQuadrant["Prioritas Utama"]} stakeholder</span></p>
          <p className="mb-2"><QuadrantTag quadrant="Jaga Hubungan Strategis" /> <span className="ml-1.5 text-sm">{stats.byQuadrant["Jaga Hubungan Strategis"]} stakeholder</span></p>
          <p className="mb-2"><QuadrantTag quadrant="Informasi & Pelibatan" /> <span className="ml-1.5 text-sm">{stats.byQuadrant["Informasi & Pelibatan"]} stakeholder</span></p>
          <p><QuadrantTag quadrant="Pantau" /> <span className="ml-1.5 text-sm">{stats.byQuadrant["Pantau"]} stakeholder</span></p>
        </Panel>
        <Panel title="Logika sistem">
          <p className="text-sm" style={{ color: C.muted }}>Operator/Verifikator memasukkan skor Pengaruh dan Kepentingan (1–5) saat menambah atau mengubah data. SIMPUL menentukan kuadran secara otomatis (ambang tinggi ≥4) sehingga pemetaan lebih konsisten dan terdokumentasi.</p>
        </Panel>
      </div>
    </div>
  );
}

// ---------- Kolaborasi ----------

function CollabPage({ data, query, setQuery, onAdd, onDelete, isVerifikator }) {
  const sorted = useMemo(() => [...data].sort((a, b) => String(b.tanggal).localeCompare(String(a.tanggal))), [data]);
  const p = usePagination(sorted, query);
  return (
    <div>
      <h1 className="text-2xl font-bold mb-1.5">Kolaborasi</h1>
      <div className="text-sm mb-6" style={{ color: C.muted }}>Riwayat koordinasi, hasil kegiatan, dan tindak lanjut stakeholder.</div>
      <Panel>
        <Toolbar>
          <SearchInput value={query} onChange={setQuery} placeholder="Cari kegiatan atau stakeholder..." />
          <Btn onClick={onAdd}><span className="inline-flex items-center gap-1.5"><Plus size={15} /> Catat Kegiatan</span></Btn>
        </Toolbar>
        <table className="w-full text-sm">
          <thead><tr style={{ color: C.muted }}><th className="text-left font-semibold py-2.5">Tanggal</th><th className="text-left font-semibold py-2.5">Stakeholder</th><th className="text-left font-semibold py-2.5">Kegiatan</th><th className="text-left font-semibold py-2.5">Hasil</th><th className="text-left font-semibold py-2.5">Status</th><th></th></tr></thead>
          <tbody>
            {p.pageItems.map((k) => (
              <tr key={k.id} style={{ borderTop: `1px solid ${C.line}` }}>
                <td className="py-3">{formatTanggal(k.tanggal)}</td>
                <td className="py-3 font-semibold">{k.stakeholderNama}</td>
                <td className="py-3">{k.kegiatan}</td>
                <td className="py-3">{k.hasil}</td>
                <td className="py-3"><Tag color={k.status === "Selesai" ? "green" : "yellow"}>{k.status}</Tag></td>
                <td className="py-3 text-right">
                  {isVerifikator && <button onClick={() => onDelete(k.id)} className="p-1.5 rounded-lg hover:bg-black/5" aria-label="Hapus"><Trash2 size={15} style={{ color: C.muted }} /></button>}
                </td>
              </tr>
            ))}
            {data.length === 0 && <tr><td colSpan={6} className="py-10 text-center text-sm" style={{ color: C.muted }}>Belum ada riwayat kolaborasi.</td></tr>}
          </tbody>
        </table>
        <Pagination p={p} />
      </Panel>
    </div>
  );
}

function KolaborasiForm({ form, setForm, stakeholders, editing, onClose, onSubmit }) {
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  return (
    <ModalShell title={editing ? "Ubah Kegiatan" : "Catat Kegiatan Kolaborasi"} onClose={onClose} wide>
      <form onSubmit={onSubmit}>
        <div className="grid grid-cols-2 gap-3.5">
          <Field label="Tanggal"><input type="date" required value={form.tanggal} onChange={set("tanggal")} className={inputCls} style={inputStyle} /></Field>
          <Field label="Stakeholder">
            <select required value={form.stakeholderId} onChange={set("stakeholderId")} className={inputCls} style={inputStyle}>
              <option value="" disabled>Pilih stakeholder</option>
              {stakeholders.map((s) => <option key={s.id} value={s.id}>{s.nama}</option>)}
            </select>
          </Field>
          <Field label="Kegiatan" full><input required value={form.kegiatan} onChange={set("kegiatan")} placeholder="Contoh: Koordinasi kelembagaan" className={inputCls} style={inputStyle} /></Field>
          <Field label="Hasil" full><input value={form.hasil} onChange={set("hasil")} placeholder="Contoh: Sinkronisasi agenda" className={inputCls} style={inputStyle} /></Field>
          <Field label="Status">
            <select value={form.status} onChange={set("status")} className={inputCls} style={inputStyle}>
              <option>Tindak Lanjut</option><option>Selesai</option>
            </select>
          </Field>
          <Field label="Catatan (opsional)"><input value={form.catatan} onChange={set("catatan")} className={inputCls} style={inputStyle} /></Field>
        </div>
        <div className="flex justify-end gap-2 mt-5">
          <Btn variant="secondary" onClick={onClose}>Batal</Btn>
          <button type="submit" className="rounded-lg px-4 py-2.5 text-sm font-semibold text-white" style={{ backgroundColor: C.primary }}>Simpan</button>
        </div>
      </form>
    </ModalShell>
  );
}

// ---------- Manajemen Pengguna (khusus Admin) ----------

const ROLE_OPTIONS = [
  { value: "operator", label: "Operator", desc: "Input & ubah data (perlu diverifikasi)" },
  { value: "verifikator", label: "Verifikator", desc: "Verifikasi & hapus data" },
  { value: "admin", label: "Admin", desc: "Semua akses + kelola pengguna" },
];
const ROLE_TAG = { operator: "blue", verifikator: "yellow", admin: "green" };
const emptyUserForm = { username: "", nama: "", role: "operator", password: "" };

function randomPassword(len = 8) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
  const arr = new Uint32Array(len);
  crypto.getRandomValues(arr);
  return Array.from(arr, (n) => chars[n % chars.length]).join("");
}

function UsersPage({ currentUser }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [query, setQuery] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editingUsername, setEditingUsername] = useState(null);
  const [form, setForm] = useState(emptyUserForm);
  const [resetTarget, setResetTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const load = useCallback(async () => {
    setLoading(true); setError("");
    try { setUsers(await listUsers()); }
    catch (e) { setError(e.message || "Gagal memuat pengguna"); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);

  const shown = useMemo(() => {
    if (!query.trim()) return users;
    const q = query.toLowerCase();
    return users.filter((u) => [u.username, u.nama, u.role].join(" ").toLowerCase().includes(q));
  }, [users, query]);

  function openAdd() { setEditingUsername(null); setForm({ ...emptyUserForm, password: randomPassword() }); setFormOpen(true); setNotice(""); }
  function openEdit(u) { setEditingUsername(u.username); setForm({ username: u.username, nama: u.nama, role: u.role, password: "" }); setFormOpen(true); setNotice(""); }
  function closeForm() { setFormOpen(false); setEditingUsername(null); setForm(emptyUserForm); }

  async function submitForm(e) {
    e.preventDefault();
    setBusy(true); setError("");
    try {
      if (editingUsername) {
        await updateUser(editingUsername, { nama: form.nama.trim(), role: form.role });
        setNotice(`Data pengguna "${editingUsername}" berhasil diperbarui.`);
      } else {
        await addUser({ username: form.username.trim(), nama: form.nama.trim(), role: form.role, password: form.password });
        setNotice(`Pengguna "${form.username.trim()}" ditambahkan. Berikan password awal ini kepadanya: ${form.password}`);
      }
      closeForm(); await load();
    } catch (e2) { setError(e2.message); }
    finally { setBusy(false); }
  }

  async function submitReset(password) {
    setBusy(true); setError("");
    try {
      await resetPassword(resetTarget.username, password);
      setNotice(`Password "${resetTarget.username}" direset. Password baru: ${password}. Pengguna tersebut harus login ulang.`);
      setResetTarget(null);
    } catch (e) { setError(e.message); }
    finally { setBusy(false); }
  }

  async function doDelete() {
    setBusy(true); setError("");
    try {
      await deleteUser(deleteTarget.username);
      setNotice(`Pengguna "${deleteTarget.username}" dihapus.`);
      setDeleteTarget(null); await load();
    } catch (e) { setError(e.message); setDeleteTarget(null); }
    finally { setBusy(false); }
  }

  const isSelf = (u) => u.username === currentUser.username;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-1.5">Manajemen Pengguna</h1>
      <div className="text-sm mb-6" style={{ color: C.muted }}>Tambah, ubah, hapus akun, reset password, dan atur peran pengguna SIMPUL.</div>

      {error && <div className="mb-4 px-4 py-3 rounded-lg flex items-center gap-2 text-sm" style={{ backgroundColor: TAG.red.bg, color: TAG.red.fg }}><AlertTriangle size={16} /> {error}</div>}
      {notice && (
        <div className="mb-4 px-4 py-3 rounded-lg flex items-start justify-between gap-3 text-sm" style={{ backgroundColor: TAG.green.bg, color: TAG.green.fg }}>
          <span className="break-all">{notice}</span>
          <button onClick={() => setNotice("")} className="font-semibold underline shrink-0">Tutup</button>
        </div>
      )}

      <Toolbar>
        <SearchInput value={query} onChange={setQuery} placeholder="Cari username, nama, atau role..." />
        <Btn onClick={openAdd}><span className="inline-flex items-center gap-1.5"><Plus size={15} /> Tambah Pengguna</span></Btn>
      </Toolbar>

      <Panel>
        {loading ? (
          <div className="text-sm" style={{ color: C.muted }}>Memuat pengguna…</div>
        ) : (
          <table className="w-full text-sm">
            <thead><tr style={{ color: C.muted }}>
              <th className="text-left font-semibold py-2.5">Nama</th>
              <th className="text-left font-semibold py-2.5">Username</th>
              <th className="text-left font-semibold py-2.5">Role</th>
              <th></th>
            </tr></thead>
            <tbody>
              {shown.map((u) => (
                <tr key={u.username} style={{ borderTop: `1px solid ${C.line}` }}>
                  <td className="py-3 font-bold">{u.nama}{isSelf(u) && <span className="ml-2 text-xs font-normal" style={{ color: C.muted }}>(Anda)</span>}</td>
                  <td className="py-3">{u.username}</td>
                  <td className="py-3"><Tag color={ROLE_TAG[u.role] || "blue"}>{(ROLE_OPTIONS.find((r) => r.value === u.role) || {}).label || u.role}</Tag></td>
                  <td className="py-3">
                    <div className="flex items-center justify-end gap-1.5">
                      <button onClick={() => openEdit(u)} className="p-1.5 rounded-lg hover:bg-black/5" aria-label="Ubah" title="Ubah nama / role"><Pencil size={15} style={{ color: C.muted }} /></button>
                      <button onClick={() => setResetTarget(u)} className="p-1.5 rounded-lg hover:bg-black/5" aria-label="Reset password" title="Reset password"><Lock size={15} style={{ color: C.muted }} /></button>
                      {!isSelf(u) && <button onClick={() => setDeleteTarget(u)} className="p-1.5 rounded-lg hover:bg-black/5" aria-label="Hapus" title="Hapus pengguna"><Trash2 size={15} style={{ color: C.muted }} /></button>}
                    </div>
                  </td>
                </tr>
              ))}
              {shown.length === 0 && <tr><td colSpan={4} className="py-10 text-center text-sm" style={{ color: C.muted }}>Tidak ada pengguna.</td></tr>}
            </tbody>
          </table>
        )}
      </Panel>

      {formOpen && (
        <ModalShell title={editingUsername ? "Ubah Pengguna" : "Tambah Pengguna"} onClose={closeForm}>
          <form onSubmit={submitForm}>
            <div className="grid gap-3.5">
              <Field label="Username">
                <input required disabled={!!editingUsername} value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })}
                  placeholder="contoh: budi.staf" className={inputCls} style={inputStyle} />
              </Field>
              <Field label="Nama lengkap">
                <input required value={form.nama} onChange={(e) => setForm({ ...form, nama: e.target.value })} className={inputCls} style={inputStyle} />
              </Field>
              <Field label="Role">
                <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} disabled={editingUsername && editingUsername === currentUser.username} className={inputCls} style={inputStyle}>
                  {ROLE_OPTIONS.map((r) => <option key={r.value} value={r.value}>{r.label} — {r.desc}</option>)}
                </select>
                {editingUsername === currentUser.username && <p className="text-xs mt-1" style={{ color: C.muted }}>Role akun Anda sendiri tidak dapat diubah.</p>}
              </Field>
              {!editingUsername && (
                <Field label="Password awal (min. 6 karakter)">
                  <div className="flex gap-2">
                    <input required minLength={6} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className={inputCls} style={inputStyle} />
                    <Btn variant="secondary" onClick={() => setForm({ ...form, password: randomPassword() })}>Acak</Btn>
                  </div>
                </Field>
              )}
            </div>
            <div className="flex justify-end gap-2 mt-5">
              <Btn variant="secondary" onClick={closeForm}>Batal</Btn>
              <button type="submit" disabled={busy} className="rounded-lg px-4 py-2.5 text-sm font-semibold text-white" style={{ backgroundColor: C.primary }}>{busy ? "Menyimpan…" : "Simpan"}</button>
            </div>
          </form>
        </ModalShell>
      )}

      {resetTarget && <ResetPasswordDialog user={resetTarget} busy={busy} onClose={() => setResetTarget(null)} onSubmit={submitReset} />}

      {deleteTarget && (
        <ConfirmDialog title="Hapus pengguna ini?" desc={`Akun "${deleteTarget.username}" (${deleteTarget.nama}) akan dihapus dan tidak bisa login lagi.`}
          onCancel={() => setDeleteTarget(null)} onConfirm={doDelete} />
      )}
    </div>
  );
}

function ResetPasswordDialog({ user, busy, onClose, onSubmit }) {
  const [password, setPassword] = useState(randomPassword());
  return (
    <ModalShell title="Reset Password" sub={`${user.nama} (${user.username})`} onClose={onClose}>
      <form onSubmit={(e) => { e.preventDefault(); onSubmit(password); }}>
        <FieldLabel>Password baru (min. 6 karakter)</FieldLabel>
        <div className="flex gap-2 mb-5">
          <input required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} className={inputCls} style={inputStyle} />
          <Btn variant="secondary" onClick={() => setPassword(randomPassword())}>Acak</Btn>
        </div>
        <div className="flex justify-end gap-2">
          <Btn variant="secondary" onClick={onClose}>Batal</Btn>
          <button type="submit" disabled={busy} className="rounded-lg px-4 py-2.5 text-sm font-semibold text-white" style={{ backgroundColor: C.primary }}>{busy ? "Menyimpan…" : "Reset Password"}</button>
        </div>
      </form>
    </ModalShell>
  );
}

// ---------- Partai Politik: rekapitulasi kepengurusan per kecamatan ----------

const KECAMATAN_LIST = ["Sukamantri", "Sindangkasih", "Purwadadi", "Sukadana", "Panawangan", "Jatinagara", "Panjalu", "Pamarican", "Banjaranyar", "Cikoneng", "Cisaga", "Panumbangan", "Banjarsari", "Lumbung", "Kawali", "Cimaragas", "Rajadesa", "Tambaksari", "Rancah", "Lakbok", "Cihaurbeuti", "Cijeungjing", "Cidolog", "Baregbeg", "Ciamis", "Cipaku", "Sadananya"];
const STATUS_KANTOR_OPTIONS = ["Milik Sendiri", "Sewa", "Pinjam Pakai", "Belum Ada"];
const emptyWilayahForm = { ketua: "", sekretaris: "", bendahara: "", jumlahPengurus: "", jumlahPerempuan: "", alamatKantor: "", statusKantor: "", rekening: "", jumlahAnggota: "" };
const CSV_HEADER_PARPOL = ["Nama Partai Politik", "Kecamatan", "Ketua", "Sekretaris", "Bendahara", "Jumlah Pengurus", "Jumlah Pengurus Perempuan", "Keterwakilan Perempuan (%)", "Alamat Kantor", "Status Kantor", "Rekening", "Jumlah Anggota", "Terakhir Diperbarui", "Diperbarui Oleh"];

const hasText = (v) => String(v ?? "").trim() !== "";
const isNum = (v) => hasText(v) && !isNaN(Number(v));

function pctPerempuan(pengurus, perempuan) {
  if (!isNum(pengurus) || !isNum(perempuan) || Number(pengurus) <= 0) return null;
  return Math.round((Number(perempuan) / Number(pengurus)) * 1000) / 10;
}
const fmtPct = (p) => (p === null || p === undefined ? "-" : `${p.toLocaleString("id-ID")}%`);
const fmtNum = (v) => (isNum(v) ? Number(v).toLocaleString("id-ID") : "-");

// rows: daftar data kecamatan milik satu partai
function summarizeParpol(rows) {
  let berstruktur = 0, pengurus = 0, anggota = 0, perempuan = 0, pengurusBerGender = 0, latest = "";
  rows.forEach((r) => {
    if (hasText(r.ketua)) berstruktur++;
    if (isNum(r.jumlahPengurus)) {
      pengurus += Number(r.jumlahPengurus);
      if (isNum(r.jumlahPerempuan)) { perempuan += Number(r.jumlahPerempuan); pengurusBerGender += Number(r.jumlahPengurus); }
    }
    if (isNum(r.jumlahAnggota)) anggota += Number(r.jumlahAnggota);
    if (String(r.updatedAt || "") > latest) latest = String(r.updatedAt);
  });
  return { berstruktur, pengurus, anggota, pct: pengurusBerGender > 0 ? Math.round((perempuan / pengurusBerGender) * 1000) / 10 : null, latest };
}

function downloadCsv(filename, header, rows) {
  const csv = [header, ...rows].map((r) => r.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}

function csvRowsForParpol(item, byKec) {
  return KECAMATAN_LIST.map((kec) => {
    const r = byKec[kec] || {};
    const pct = pctPerempuan(r.jumlahPengurus, r.jumlahPerempuan);
    return [item.nama, kec, r.ketua, r.sekretaris, r.bendahara, r.jumlahPengurus, r.jumlahPerempuan, pct === null ? "" : pct,
      r.alamatKantor, r.statusKantor, hasText(r.rekening) ? `="${r.rekening}"` : "", r.jumlahAnggota, r.updatedAt, r.diperbaruiOleh];
  });
}

function ParpolPage({ parpol, wilayah, isVerifikator, onChanged, goStakeholder }) {
  const [selectedId, setSelectedId] = useState(null);
  const byParpol = useMemo(() => {
    const m = {};
    wilayah.forEach((r) => {
      if (!m[r.stakeholderId]) m[r.stakeholderId] = {};
      m[r.stakeholderId][r.wilayah] = r;
    });
    return m;
  }, [wilayah]);
  const selected = parpol.find((d) => d.id === selectedId);
  if (selected) {
    return <ParpolDetail item={selected} byKec={byParpol[selected.id] || {}} isVerifikator={isVerifikator} onBack={() => setSelectedId(null)} onChanged={onChanged} />;
  }
  return <ParpolList parpol={parpol} byParpol={byParpol} onOpen={setSelectedId} goStakeholder={goStakeholder} onChanged={onChanged} />;
}

function ParpolList({ parpol, byParpol, onOpen, goStakeholder, onChanged }) {
  const [query, setQuery] = useState("");
  const [importOpen, setImportOpen] = useState(false);
  const rows = useMemo(() => parpol.map((d) => ({ d, sum: summarizeParpol(Object.values(byParpol[d.id] || {})) })), [parpol, byParpol]);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? rows.filter((x) => String(x.d.nama).toLowerCase().includes(q)) : rows;
  }, [rows, query]);
  const p = usePagination(filtered, query);
  const today = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  const th = "text-left font-semibold py-2.5 px-2";

  function downloadTemplate() {
    const header = ["Nama Partai Politik", "Kecamatan", "Ketua", "Sekretaris", "Bendahara", "Jumlah Pengurus", "Jumlah Pengurus Perempuan", "Alamat Kantor", "Status Kantor", "Rekening", "Jumlah Anggota"];
    const num = (v) => (isNum(v) ? Number(v) : "");
    const rows = [header];
    parpol.forEach((d) => KECAMATAN_LIST.forEach((kec) => {
      const r = (byParpol[d.id] || {})[kec] || {};
      rows.push([d.nama, kec, r.ketua || "", r.sekretaris || "", r.bendahara || "", num(r.jumlahPengurus), num(r.jumlahPerempuan), r.alamatKantor || "", r.statusKantor || "", r.rekening || "", num(r.jumlahAnggota)]);
    }));
    downloadBlob(buildXlsx(rows, [42, 16, 24, 24, 24, 16, 24, 40, 16, 26, 16], [{ col: 8, list: STATUS_KANTOR_OPTIONS }]), "template-partai-politik.xlsx");
  }

  function exportAll() {
    const all = [];
    parpol.forEach((d) => all.push(...csvRowsForParpol(d, byParpol[d.id] || {})));
    downloadCsv("simpul-partai-politik.csv", CSV_HEADER_PARPOL, all);
  }

  return (
    <div>
      <div className="no-print">
        <h1 className="text-2xl font-bold mb-1.5">Data Partai Politik</h1>
        <div className="text-sm mb-6" style={{ color: C.muted }}>
          Rekapitulasi kepengurusan dan anggota partai politik per kecamatan. Daftar partai diambil dari Data Stakeholder (kategori Parpol).
        </div>
      </div>

      {parpol.length === 0 ? (
        <Panel>
          <p className="text-sm mb-3" style={{ color: C.muted }}>Belum ada stakeholder berkategori Parpol. Tambahkan partai di menu Data Stakeholder dengan kategori "Parpol", lalu data kecamatannya dapat diisi di sini.</p>
          <Btn onClick={goStakeholder}>Ke Data Stakeholder</Btn>
        </Panel>
      ) : (
        <>
          <div className="no-print">
            <Toolbar>
              <SearchInput value={query} onChange={setQuery} placeholder="Cari nama partai..." />
              <Btn variant="secondary" onClick={() => window.print()}><span className="inline-flex items-center gap-1.5"><Printer size={15} /> Cetak Rekap</span></Btn>
              <Btn variant="secondary" onClick={exportAll}><span className="inline-flex items-center gap-1.5"><Download size={15} /> Export CSV</span></Btn>
              <Btn variant="secondary" onClick={downloadTemplate}><span className="inline-flex items-center gap-1.5"><Download size={15} /> Unduh Template Excel</span></Btn>
              <Btn onClick={() => setImportOpen(true)}><span className="inline-flex items-center gap-1.5"><Upload size={15} /> Impor dari Excel</span></Btn>
            </Toolbar>
            <Panel>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead><tr style={{ color: C.muted }}>
                    <th className={th}>No</th><th className={th}>Nama Partai Politik</th><th className={th}>Kecamatan Berstruktur</th>
                    <th className={th}>Total Pengurus</th><th className={th}>Keterwakilan Perempuan</th><th className={th}>Total Anggota</th>
                    <th className={th}>Terakhir Diperbarui</th><th></th>
                  </tr></thead>
                  <tbody>
                    {p.pageItems.map(({ d, sum }, i) => (
                      <tr key={d.id} style={{ borderTop: `1px solid ${C.line}` }}>
                        <td className="py-3 px-2">{(p.page - 1) * p.pageSize + i + 1}</td>
                        <td className="py-3 px-2 font-bold">{d.nama}</td>
                        <td className="py-3 px-2">
                          <div className="flex items-center gap-2">
                            <div className="h-2 rounded-lg overflow-hidden" style={{ width: 90, backgroundColor: "#edf0f4" }}>
                              <div className="h-full rounded-lg" style={{ width: `${Math.round((sum.berstruktur / KECAMATAN_LIST.length) * 100)}%`, backgroundColor: "#315f9d" }} />
                            </div>
                            <span className="text-xs">{sum.berstruktur} / {KECAMATAN_LIST.length}</span>
                          </div>
                        </td>
                        <td className="py-3 px-2">{sum.pengurus ? sum.pengurus.toLocaleString("id-ID") : "-"}</td>
                        <td className="py-3 px-2">{fmtPct(sum.pct)}</td>
                        <td className="py-3 px-2">{sum.anggota ? sum.anggota.toLocaleString("id-ID") : "-"}</td>
                        <td className="py-3 px-2">{sum.latest ? formatTanggal(sum.latest) : "Belum ada data"}</td>
                        <td className="py-3 px-2 text-right"><Btn onClick={() => onOpen(d.id)}>Buka</Btn></td>
                      </tr>
                    ))}
                    {filtered.length === 0 && <tr><td colSpan={8} className="py-10 text-center text-sm" style={{ color: C.muted }}>Tidak ada partai yang cocok.</td></tr>}
                  </tbody>
                </table>
              </div>
              <Pagination p={p} />
            </Panel>
          </div>

          {importOpen && <ImportParpolDialog parpol={parpol} byParpol={byParpol} onClose={() => setImportOpen(false)} onDone={onChanged} />}

          {/* Versi cetak: memuat seluruh partai (tanpa paginasi) */}
          <div className="print-only">
            <div className="text-center mb-4">
              <div className="text-lg font-bold">REKAPITULASI DATA PRIMER PARTAI POLITIK</div>
              <div className="text-sm font-semibold">Sekretariat Bawaslu Kabupaten Ciamis — SIMPUL</div>
            </div>
            <div className="text-xs mb-3">Dicetak: {today}</div>
            <table className="w-full text-xs" style={{ borderCollapse: "collapse" }}>
              <thead><tr style={{ backgroundColor: "#eef2f7", borderBottom: `1px solid ${C.line}` }}>
                <th className={th}>No</th><th className={th}>Nama Partai Politik</th><th className={th}>Kecamatan Berstruktur</th>
                <th className={th}>Total Pengurus</th><th className={th}>Keterwakilan Perempuan</th><th className={th}>Total Anggota</th><th className={th}>Terakhir Diperbarui</th>
              </tr></thead>
              <tbody>
                {filtered.map(({ d, sum }, i) => (
                  <tr key={d.id} style={{ borderBottom: `1px solid ${C.line}`, pageBreakInside: "avoid" }}>
                    <td className="py-2 px-2">{i + 1}</td><td className="py-2 px-2 font-bold">{d.nama}</td>
                    <td className="py-2 px-2">{sum.berstruktur} / {KECAMATAN_LIST.length}</td>
                    <td className="py-2 px-2">{sum.pengurus ? sum.pengurus.toLocaleString("id-ID") : "-"}</td>
                    <td className="py-2 px-2">{fmtPct(sum.pct)}</td>
                    <td className="py-2 px-2">{sum.anggota ? sum.anggota.toLocaleString("id-ID") : "-"}</td>
                    <td className="py-2 px-2">{sum.latest ? formatTanggal(sum.latest) : "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

function ParpolDetail({ item, byKec, isVerifikator, onBack, onChanged }) {
  const [editing, setEditing] = useState(null); // nama kecamatan yang sedang diisi
  const [form, setForm] = useState(emptyWilayahForm);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [confirmClear, setConfirmClear] = useState(false);
  const [q, setQ] = useState("");

  const rows = useMemo(() => Object.values(byKec), [byKec]);
  const sum = useMemo(() => summarizeParpol(rows), [rows]);
  const kecList = useMemo(() => {
    const all = KECAMATAN_LIST.map((kec, i) => ({ kec, no: i + 1 }));
    const k = q.trim().toLowerCase();
    if (!k) return all;
    return all.filter(({ kec }) => {
      const r = byKec[kec] || {};
      return [kec, r.ketua, r.sekretaris, r.bendahara].join(" ").toLowerCase().includes(k);
    });
  }, [q, byKec]);
  const pg = usePagination(kecList, q);
  const pctKab = pctPerempuan(item.jumlahPengurus, item.jumlahPerempuan);
  const today = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  const th = "text-left font-semibold py-2 px-2";
  const td = "py-2 px-2 align-top";

  function openEdit(kec) {
    const r = byKec[kec] || {};
    const f = {};
    Object.keys(emptyWilayahForm).forEach((k) => { f[k] = r[k] === undefined || r[k] === null ? "" : String(r[k]); });
    setForm(f); setError(""); setEditing(kec);
  }
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const livePct = pctPerempuan(form.jumlahPengurus, form.jumlahPerempuan);

  async function submit(e) {
    e.preventDefault();
    if (isNum(form.jumlahPengurus) && isNum(form.jumlahPerempuan) && Number(form.jumlahPerempuan) > Number(form.jumlahPengurus)) {
      setError("Jumlah pengurus perempuan tidak boleh melebihi jumlah pengurus."); return;
    }
    setBusy(true); setError("");
    try {
      await saveParpolWilayah(item.id, editing, form);
      await onChanged();
      setEditing(null);
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }

  async function clearData() {
    setBusy(true); setError("");
    try {
      await deleteParpolWilayah(byKec[editing].id);
      await onChanged();
      setConfirmClear(false); setEditing(null);
    } catch (err) { setError(err.message); setConfirmClear(false); }
    finally { setBusy(false); }
  }

  const dash = (v) => (hasText(v) ? v : "-");
  const head = (forPrint) => (
    <thead>
      <tr style={{ backgroundColor: "#eef2f7", borderBottom: `1px solid ${C.line}` }}>
        <th className={th}>No</th><th className={th}>Kecamatan</th><th className={th}>Ketua</th><th className={th}>Sekretaris</th><th className={th}>Bendahara</th>
        <th className={th}>Pengurus</th><th className={th}>Perempuan</th><th className={th}>Alamat Kantor</th><th className={th}>Status Kantor</th>
        <th className={th}>Rekening</th><th className={th}>Anggota</th>{!forPrint && <th className={th}></th>}
      </tr>
    </thead>
  );
  const kecRow = ({ kec, no }, forPrint) => {
    const r = byKec[kec];
    return (
      <tr key={kec} style={{ borderBottom: `1px solid ${C.line}`, pageBreakInside: "avoid" }}>
        <td className={td}>{no}</td>
        <td className={`${td} font-bold`}>{kec}</td>
        <td className={td}>{r ? dash(r.ketua) : "-"}</td>
        <td className={td}>{r ? dash(r.sekretaris) : "-"}</td>
        <td className={td}>{r ? dash(r.bendahara) : "-"}</td>
        <td className={td}>{r ? fmtNum(r.jumlahPengurus) : "-"}</td>
        <td className={td}>{r ? fmtPct(pctPerempuan(r.jumlahPengurus, r.jumlahPerempuan)) : "-"}</td>
        <td className={td}>{r ? dash(r.alamatKantor) : "-"}</td>
        <td className={td}>{r ? dash(r.statusKantor) : "-"}</td>
        <td className={td}>{r ? dash(r.rekening) : "-"}</td>
        <td className={td}>{r ? fmtNum(r.jumlahAnggota) : "-"}</td>
        {!forPrint && <td className={td}><Btn variant={r ? "secondary" : "primary"} onClick={() => openEdit(kec)}>{r ? "Ubah" : "Isi"}</Btn></td>}
      </tr>
    );
  };

  function exportOne() {
    downloadCsv(`simpul-${String(item.nama).replace(/[^A-Za-z0-9]+/g, "-").slice(0, 40)}.csv`, CSV_HEADER_PARPOL, csvRowsForParpol(item, byKec));
  }

  return (
    <div>
      <div className="no-print">
        <button onClick={onBack} className="text-sm font-semibold mb-3" style={{ color: C.primary }}>‹ Kembali ke daftar partai</button>
        <h1 className="text-2xl font-bold mb-1.5">{item.nama}</h1>
        <div className="text-sm mb-5" style={{ color: C.muted }}>Rekening tingkat kabupaten/kota: <b>{hasText(item.rekening) ? item.rekening : "-"}</b>. Klik "Isi" atau "Ubah" pada kecamatan untuk mengisi data kepengurusannya.</div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
          <Card label="Kepengurusan Kab/Kota" value={fmtNum(item.jumlahPengurus)}
            hint={isNum(item.jumlahPerempuan) ? `${item.jumlahPerempuan} orang perempuan` : "Isi di Data Stakeholder"} />
          <Card label="Keterwakilan Perempuan Kab/Kota" value={fmtPct(pctKab)}
            hint={pctKab === null ? "Isi jumlah pengurus & perempuan di Data Stakeholder" : `${item.jumlahPerempuan} dari ${item.jumlahPengurus} pengurus`} />
          <Card label="Kecamatan Berstruktur" value={`${sum.berstruktur} / ${KECAMATAN_LIST.length}`} hint="Ketua kecamatan sudah terisi" />
          <Card label="Total Pengurus Kecamatan" value={sum.pengurus ? sum.pengurus.toLocaleString("id-ID") : "-"} hint="Jumlah dari seluruh kecamatan" />
          <Card label="Keterwakilan Perempuan Kecamatan" value={fmtPct(sum.pct)} hint="Dari data kecamatan yang terisi" />
          <Card label="Total Anggota" value={sum.anggota ? sum.anggota.toLocaleString("id-ID") : "-"} hint={sum.latest ? `Diperbarui ${formatTanggal(sum.latest)}` : "Belum ada data"} />
        </div>
        <Toolbar>
          <SearchInput value={q} onChange={setQ} placeholder="Cari kecamatan atau nama pengurus..." />
          <Btn variant="secondary" onClick={() => window.print()}><span className="inline-flex items-center gap-1.5"><Printer size={15} /> Cetak</span></Btn>
          <Btn onClick={exportOne}><span className="inline-flex items-center gap-1.5"><Download size={15} /> Export CSV</span></Btn>
        </Toolbar>
      </div>

      <div className="no-print rounded-2xl p-5" style={{ backgroundColor: C.card, border: `1px solid ${C.line}` }}>
        <div className="overflow-x-auto">
          <table className="w-full text-xs" style={{ borderCollapse: "collapse", minWidth: 980 }}>
            {head(false)}
            <tbody>
              {pg.pageItems.map((x) => kecRow(x, false))}
              {kecList.length === 0 && <tr><td colSpan={12} className="py-8 text-center text-sm" style={{ color: C.muted }}>Tidak ada kecamatan yang cocok.</td></tr>}
            </tbody>
          </table>
        </div>
        <Pagination p={pg} />
      </div>

      {/* Versi cetak: seluruh kecamatan, tanpa paginasi dan tanpa filter pencarian */}
      <div className="print-only">
        <div className="text-center mb-3">
          <div className="text-base font-bold">ALAT KERJA PENGAWASAN PEMUTAKHIRAN DATA PARTAI POLITIK BERKELANJUTAN (PDPPB)</div>
          <div className="text-sm font-bold">REKAPITULASI DATA PRIMER PARTAI POLITIK</div>
          <div className="text-sm font-semibold mt-1">{item.nama}</div>
        </div>
        <div className="text-xs mb-3">
          Tingkat kabupaten/kota — jumlah kepengurusan: {fmtNum(item.jumlahPengurus)} · pengurus perempuan: {fmtNum(item.jumlahPerempuan)} ({fmtPct(pctKab)}) · rekening: {hasText(item.rekening) ? item.rekening : "-"}<br />
          Kecamatan berstruktur: {sum.berstruktur} dari {KECAMATAN_LIST.length} · Total pengurus kecamatan: {sum.pengurus || "-"} · Keterwakilan perempuan: {fmtPct(sum.pct)} · Total anggota: {sum.anggota || "-"}<br />
          Data terakhir diperbarui: {sum.latest ? formatTanggal(sum.latest) : "-"} · Dicetak: {today}
        </div>
        <table className="w-full text-xs" style={{ borderCollapse: "collapse" }}>
          {head(true)}
          <tbody>{KECAMATAN_LIST.map((kec, i) => kecRow({ kec, no: i + 1 }, true))}</tbody>
        </table>
      </div>

      {editing && (
        <ModalShell title={`Kecamatan ${editing}`} sub={item.nama} onClose={() => setEditing(null)} wide>
          <form onSubmit={submit}>
            {error && <div className="mb-4 px-3 py-2 rounded-lg text-sm" style={{ backgroundColor: TAG.red.bg, color: TAG.red.fg }}>{error}</div>}
            <div className="grid grid-cols-2 gap-3.5">
              <Field label="Ketua" full><input value={form.ketua} onChange={set("ketua")} className={inputCls} style={inputStyle} /></Field>
              <Field label="Sekretaris"><input value={form.sekretaris} onChange={set("sekretaris")} className={inputCls} style={inputStyle} /></Field>
              <Field label="Bendahara"><input value={form.bendahara} onChange={set("bendahara")} className={inputCls} style={inputStyle} /></Field>
              <Field label="Jumlah pengurus"><input type="number" min="0" step="1" value={form.jumlahPengurus} onChange={set("jumlahPengurus")} className={inputCls} style={inputStyle} /></Field>
              <Field label="Jumlah pengurus perempuan">
                <input type="number" min="0" step="1" value={form.jumlahPerempuan} onChange={set("jumlahPerempuan")} className={inputCls} style={inputStyle} />
                <p className="text-xs mt-1" style={{ color: C.muted }}>Keterwakilan perempuan: {fmtPct(livePct)}</p>
              </Field>
              <Field label="Alamat kantor" full><input value={form.alamatKantor} onChange={set("alamatKantor")} className={inputCls} style={inputStyle} /></Field>
              <Field label="Status kantor">
                <select value={form.statusKantor} onChange={set("statusKantor")} className={inputCls} style={inputStyle}>
                  <option value="">— Pilih —</option>
                  {STATUS_KANTOR_OPTIONS.map((s) => <option key={s}>{s}</option>)}
                </select>
              </Field>
              <Field label="Rekening"><input value={form.rekening} onChange={set("rekening")} placeholder="Bank dan nomor rekening" className={inputCls} style={inputStyle} /></Field>
              <Field label="Jumlah anggota"><input type="number" min="0" step="1" value={form.jumlahAnggota} onChange={set("jumlahAnggota")} className={inputCls} style={inputStyle} /></Field>
            </div>
            <div className="flex items-center justify-between gap-2 mt-5">
              <div>{isVerifikator && byKec[editing] && <Btn variant="danger" onClick={() => setConfirmClear(true)}>Kosongkan data</Btn>}</div>
              <div className="flex gap-2">
                <Btn variant="secondary" onClick={() => setEditing(null)}>Batal</Btn>
                <button type="submit" disabled={busy} className="rounded-lg px-4 py-2.5 text-sm font-semibold text-white" style={{ backgroundColor: C.primary }}>{busy ? "Menyimpan…" : "Simpan"}</button>
              </div>
            </div>
          </form>
        </ModalShell>
      )}

      {confirmClear && (
        <ConfirmDialog title="Kosongkan data kecamatan ini?" desc={`Seluruh isian Kecamatan ${editing} untuk ${item.nama} akan dihapus.`}
          onCancel={() => setConfirmClear(false)} onConfirm={clearData} />
      )}
    </div>
  );
}

// ---------- Impor / ekspor Excel (.xlsx dan .csv) tanpa pustaka tambahan ----------

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; }
  return t;
})();
function crc32(bytes) {
  let c = 0xFFFFFFFF;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}

function zipStore(files) {
  const enc = new TextEncoder();
  const parts = [], central = [];
  let offset = 0;
  files.forEach((f) => {
    const name = enc.encode(f.name), crc = crc32(f.data), size = f.data.length;
    const lh = new DataView(new ArrayBuffer(30));
    lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint16(8, 0, true);
    lh.setUint16(10, 0, true); lh.setUint16(12, 0x21, true); lh.setUint32(14, crc, true); lh.setUint32(18, size, true);
    lh.setUint32(22, size, true); lh.setUint16(26, name.length, true); lh.setUint16(28, 0, true);
    parts.push(new Uint8Array(lh.buffer), name, f.data);
    const ch = new DataView(new ArrayBuffer(46));
    ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true);
    ch.setUint16(10, 0, true); ch.setUint16(12, 0, true); ch.setUint16(14, 0x21, true); ch.setUint32(16, crc, true);
    ch.setUint32(20, size, true); ch.setUint32(24, size, true); ch.setUint16(28, name.length, true);
    ch.setUint32(42, offset, true);
    central.push(new Uint8Array(ch.buffer), name);
    offset += 30 + name.length + size;
  });
  const cdSize = central.reduce((a, b) => a + b.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true);
  end.setUint32(12, cdSize, true); end.setUint32(16, offset, true);
  return new Blob([...parts, ...central, new Uint8Array(end.buffer)], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
}

const xmlEsc = (v) => String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const xmlUnesc = (s) => s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
  .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");
function colName(i) { let s = ""; i++; while (i > 0) { const m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; }

// rows: array of arrays (baris pertama = judul kolom, dicetak tebal). widths: lebar kolom.
function buildXlsx(rows, widths, validations) {
  const enc = new TextEncoder();
  const NS = 'xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"';
  const REL = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
  const sheetData = rows.map((r, ri) => `<row r="${ri + 1}">` + r.map((v, ci) => {
    if (v === null || v === undefined || v === "") return "";
    const ref = colName(ci) + (ri + 1);
    if (typeof v === "number" && isFinite(v)) return `<c r="${ref}"><v>${v}</v></c>`;
    return `<c r="${ref}" t="inlineStr"${ri === 0 ? ' s="1"' : ""}><is><t xml:space="preserve">${xmlEsc(v)}</t></is></c>`;
  }).join("") + "</row>").join("");
  const cols = (widths || []).map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("");
  // validations: [{ col: indeks kolom, list: [pilihan] }] -> daftar pilihan (dropdown) di Excel
  const dv = (validations && validations.length)
    ? `<dataValidations count="${validations.length}">` + validations.map((v) => `<dataValidation type="list" allowBlank="1" showErrorMessage="1" sqref="${colName(v.col)}2:${colName(v.col)}${Math.max(rows.length, 2)}"><formula1>"${xmlEsc(v.list.join(","))}"</formula1></dataValidation>`).join("") + "</dataValidations>"
    : "";
  const head = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  const files = [
    ["[Content_Types].xml", `${head}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`],
    ["_rels/.rels", `${head}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${REL}/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
    ["xl/workbook.xml", `${head}<workbook ${NS} xmlns:r="${REL}"><sheets><sheet name="Data" sheetId="1" r:id="rId1"/></sheets></workbook>`],
    ["xl/_rels/workbook.xml.rels", `${head}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${REL}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${REL}/styles" Target="styles.xml"/></Relationships>`],
    ["xl/styles.xml", `${head}<styleSheet ${NS}><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`],
    ["xl/worksheets/sheet1.xml", `${head}<worksheet ${NS}><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>${cols ? `<cols>${cols}</cols>` : ""}<sheetData>${sheetData}</sheetData>${dv}</worksheet>`],
  ].map(([name, xml]) => ({ name, data: enc.encode(xml) }));
  return zipStore(files);
}

async function inflateRaw(bytes) {
  const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

async function readZip(buf) {
  const u8 = new Uint8Array(buf), dv = new DataView(buf);
  let e = -1;
  for (let i = u8.length - 22; i >= Math.max(0, u8.length - 65557); i--) { if (dv.getUint32(i, true) === 0x06054b50) { e = i; break; } }
  if (e < 0) throw new Error("Berkas bukan format .xlsx yang valid");
  const count = dv.getUint16(e + 10, true);
  let p = dv.getUint32(e + 16, true);
  const dec = new TextDecoder(), entries = {};
  for (let i = 0; i < count; i++) {
    if (dv.getUint32(p, true) !== 0x02014b50) break;
    const method = dv.getUint16(p + 10, true), csize = dv.getUint32(p + 20, true);
    const nlen = dv.getUint16(p + 28, true), xlen = dv.getUint16(p + 30, true), clen = dv.getUint16(p + 32, true), off = dv.getUint32(p + 42, true);
    entries[dec.decode(u8.subarray(p + 46, p + 46 + nlen))] = { method, csize, off };
    p += 46 + nlen + xlen + clen;
  }
  const read = async (name) => {
    const en = entries[name];
    if (!en) return null;
    const start = en.off + 30 + dv.getUint16(en.off + 26, true) + dv.getUint16(en.off + 28, true);
    const data = u8.subarray(start, start + en.csize);
    if (en.method === 0) return data;
    if (en.method === 8) return inflateRaw(data);
    throw new Error("Metode kompresi berkas tidak didukung");
  };
  return { names: Object.keys(entries), read };
}

// Mengembalikan baris-baris sheet pertama sebagai array of array string
async function parseXlsx(buf) {
  const zip = await readZip(buf), dec = new TextDecoder();
  const text = async (n) => { const d = await zip.read(n); return d ? dec.decode(d) : ""; };
  let sheetPath = "xl/worksheets/sheet1.xml";
  const wb = await text("xl/workbook.xml"), rels = await text("xl/_rels/workbook.xml.rels");
  const sm = wb.match(/<sheet\b[^>]*\br:id="([^"]+)"/);
  if (sm) {
    const rm = rels.match(new RegExp(`<Relationship\\b[^>]*\\bId="${sm[1]}"[^>]*>`));
    const tm = rm && rm[0].match(/\bTarget="([^"]+)"/);
    if (tm) sheetPath = tm[1].startsWith("/") ? tm[1].slice(1) : "xl/" + tm[1];
  }
  if (!zip.names.includes(sheetPath)) sheetPath = zip.names.filter((n) => /^xl\/worksheets\/sheet\d+\.xml$/.test(n)).sort()[0];
  if (!sheetPath) throw new Error("Sheet pada berkas Excel tidak ditemukan");

  const shared = [];
  for (const si of (await text("xl/sharedStrings.xml")).matchAll(/<si\b[^>]*?(?:\/>|>[\s\S]*?<\/si>)/g)) {
    let t = "";
    for (const m of si[0].matchAll(/<t\b[^>]*>([\s\S]*?)<\/t>/g)) t += xmlUnesc(m[1]);
    shared.push(t);
  }
  const xml = await text(sheetPath), rows = [];
  let seq = 0;
  for (const rm of xml.matchAll(/<row\b([^>]*?)(?:\/>|>([\s\S]*?)<\/row>)/g)) {
    const rn = (rm[1].match(/\br="(\d+)"/) || [])[1];
    const ri = rn ? Number(rn) - 1 : seq;
    seq = ri + 1;
    const row = [];
    for (const cm of (rm[2] || "").matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const letters = (cm[1].match(/\br="([A-Z]+)\d+"/) || [])[1];
      if (!letters) continue;
      let ci = 0;
      for (const ch of letters) ci = ci * 26 + (ch.charCodeAt(0) - 64);
      ci -= 1;
      const t = (cm[1].match(/\bt="([^"]+)"/) || [])[1], inner = cm[2] || "";
      let val = "";
      if (t === "inlineStr") val = [...inner.matchAll(/<t\b[^>]*>([\s\S]*?)<\/t>/g)].map((x) => xmlUnesc(x[1])).join("");
      else {
        const v = (inner.match(/<v>([\s\S]*?)<\/v>/) || [])[1];
        if (v !== undefined) val = t === "s" ? (shared[Number(v)] ?? "") : t === "b" ? (v === "1" ? "TRUE" : "FALSE") : xmlUnesc(v);
      }
      row[ci] = val;
    }
    rows[ri] = row;
  }
  return Array.from(rows, (r) => r || []);
}

function parseCsv(text) {
  text = text.replace(/^\uFEFF/, "");
  if (/^sep=./i.test(text)) text = text.slice(text.indexOf("\n") + 1);
  const first = text.split(/\r?\n/, 1)[0];
  const cnt = (ch) => first.split(ch).length - 1;
  const delim = [",", ";", "\t"].map((d) => [d, cnt(d)]).sort((a, b) => b[1] - a[1])[0][0];
  const rows = [];
  let row = [], cur = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) {
      if (ch === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch;
    } else if (ch === '"') q = true;
    else if (ch === delim) { row.push(cur); cur = ""; }
    else if (ch === "\n" || ch === "\r") { if (ch === "\r" && text[i + 1] === "\n") i++; row.push(cur); rows.push(row); row = []; cur = ""; }
    else cur += ch;
  }
  if (cur !== "" || row.length) { row.push(cur); rows.push(row); }
  return rows;
}

async function readSpreadsheetFile(file) {
  const name = String(file.name || "").toLowerCase();
  if (name.endsWith(".xlsx")) return parseXlsx(await file.arrayBuffer());
  if (name.endsWith(".csv") || name.endsWith(".txt")) return parseCsv(await file.text());
  if (name.endsWith(".xls")) throw new Error("Format .xls lama tidak didukung. Simpan ulang di Excel sebagai .xlsx lalu impor kembali.");
  throw new Error("Pilih berkas Excel (.xlsx) atau .csv");
}

// ---- Rencana impor data kecamatan partai ----
const normKey = (s) => String(s ?? "").toLowerCase().replace(/[^a-z0-9]/g, "");
const IMPORT_ALIASES = {
  nama: ["namapartaipolitik", "namapartai", "partaipolitik", "partai", "namalembaga", "nama"],
  kecamatan: ["kecamatan", "wilayah"],
  ketua: ["ketua"], sekretaris: ["sekretaris"], bendahara: ["bendahara"],
  jumlahPengurus: ["jumlahpengurus", "pengurus"],
  jumlahPerempuan: ["jumlahpengurusperempuan", "jumlahperempuan", "pengurusperempuan"],
  alamatKantor: ["alamatkantor", "alamat"], statusKantor: ["statuskantor"],
  rekening: ["rekening", "nomorrekening", "norekening"], jumlahAnggota: ["jumlahanggota", "anggota"],
};
const IMPORT_FIELDS = ["ketua", "sekretaris", "bendahara", "jumlahPengurus", "jumlahPerempuan", "alamatKantor", "statusKantor", "rekening", "jumlahAnggota"];
const IMPORT_NUM = ["jumlahPengurus", "jumlahPerempuan", "jumlahAnggota"];
const IMPORT_LABEL = { jumlahPengurus: "Jumlah pengurus", jumlahPerempuan: "Jumlah pengurus perempuan", jumlahAnggota: "Jumlah anggota" };

function buildImportPlan(rows, parpol, byParpol) {
  let hi = -1, cols = {};
  for (let i = 0; i < Math.min(rows.length, 15); i++) {
    const m = {};
    (rows[i] || []).forEach((h, ci) => {
      const k = normKey(h);
      for (const f in IMPORT_ALIASES) if (m[f] === undefined && IMPORT_ALIASES[f].includes(k)) m[f] = ci;
    });
    if (m.nama !== undefined && m.kecamatan !== undefined) { hi = i; cols = m; break; }
  }
  if (hi < 0) return { fatal: 'Baris judul tidak ditemukan. Pastikan ada kolom "Nama Partai Politik" dan "Kecamatan". Gunakan tombol Unduh Template Excel.' };

  const kecMap = {};
  KECAMATAN_LIST.forEach((k) => { kecMap[normKey(k)] = k; });
  const parpolNorm = parpol.map((d) => ({ d, n: normKey(d.nama) }));
  const findParpol = (nama) => {
    const n = normKey(nama);
    const exact = parpolNorm.find((x) => x.n === n);
    if (exact) return exact.d;
    if (n.length >= 6) {
      const near = parpolNorm.filter((x) => x.n.includes(n) || n.includes(x.n));
      if (near.length === 1) return near[0].d;
    }
    return null;
  };
  const cell = (r, f) => {
    if (cols[f] === undefined) return "";
    let v = String(r[cols[f]] ?? "").trim();
    const m = v.match(/^="(.*)"$/);
    if (m) v = m[1];
    return v;
  };

  const items = [], errors = [], seen = {};
  let lastNama = "";
  for (let i = hi + 1; i < rows.length; i++) {
    const r = rows[i] || [], row = i + 1;
    let nama = cell(r, "nama");
    if (nama) lastNama = nama; else nama = lastNama; // nama partai pada sel gabungan hanya ada di baris pertama
    if (!IMPORT_FIELDS.some((f) => cell(r, f) !== "")) continue; // baris kerangka tanpa data
    const kecRaw = cell(r, "kecamatan");
    const d = findParpol(nama);
    if (!d) { errors.push({ row, message: `Partai "${nama || "(kosong)"}" tidak ditemukan di Data Stakeholder (kategori Parpol)` }); continue; }
    const kec = kecMap[normKey(kecRaw).replace(/^(kecamatan|kec)/, "")];
    if (!kec) { errors.push({ row, message: `Kecamatan "${kecRaw || "(kosong)"}" tidak dikenali` }); continue; }
    const key = d.id + "|" + kec;
    if (seen[key]) { errors.push({ row, message: `Duplikat: ${d.nama} / ${kec} sudah ada di baris ${seen[key]}` }); continue; }

    const data = {};
    let bad = "";
    for (const f of IMPORT_FIELDS) {
      let v = cell(r, f);
      if (v === "") continue;
      if (IMPORT_NUM.includes(f)) {
        if (/^\d{1,3}(\.\d{3})+$/.test(v)) v = v.replace(/\./g, "");
        const n = Number(v.replace(",", "."));
        if (!isFinite(n) || n < 0 || Math.floor(n) !== n) { bad = `${IMPORT_LABEL[f]} harus bilangan bulat 0 atau lebih (isi: "${v}")`; break; }
        data[f] = n;
      } else if (f === "statusKantor") {
        const opt = STATUS_KANTOR_OPTIONS.find((o) => normKey(o) === normKey(v));
        if (!opt) { bad = `Status kantor "${v}" tidak valid (pilihan: ${STATUS_KANTOR_OPTIONS.join(", ")})`; break; }
        data[f] = opt;
      } else data[f] = v;
    }
    if (bad) { errors.push({ row, message: bad }); continue; }

    const old = (byParpol[d.id] || {})[kec];
    const m = { ...(old || {}), ...data };
    if (isNum(m.jumlahPengurus) && isNum(m.jumlahPerempuan) && Number(m.jumlahPerempuan) > Number(m.jumlahPengurus)) {
      errors.push({ row, message: "Jumlah pengurus perempuan melebihi jumlah pengurus" }); continue;
    }
    seen[key] = row;
    const same = old && Object.keys(data).every((f) => String(old[f] ?? "") === String(data[f]));
    items.push({ row, stakeholderId: d.id, nama: d.nama, wilayah: kec, data, kind: !old ? "baru" : same ? "sama" : "ubah" });
  }
  const count = (k) => items.filter((x) => x.kind === k).length;
  return { items, errors, counts: { baru: count("baru"), ubah: count("ubah"), sama: count("sama"), error: errors.length } };
}


function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}

function ImportParpolDialog({ parpol, byParpol, onClose, onDone }) {
  const [stage, setStage] = useState("pilih"); // pilih | pratinjau | simpan | selesai
  const [fileName, setFileName] = useState("");
  const [plan, setPlan] = useState(null);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [progress, setProgress] = useState("");

  async function onFile(e) {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    setError("");
    try {
      const rows = await readSpreadsheetFile(f);
      const pl = buildImportPlan(rows, parpol, byParpol);
      if (pl.fatal) { setError(pl.fatal); return; }
      setFileName(f.name); setPlan(pl); setStage("pratinjau");
    } catch (err) { setError(err.message || "Gagal membaca berkas"); }
  }

  async function save() {
    const toSend = plan.items.filter((x) => x.kind !== "sama");
    setStage("simpan"); setError("");
    let saved = 0;
    const errs = [];
    try {
      for (let i = 0; i < toSend.length; i += 200) {
        const chunk = toSend.slice(i, i + 200);
        setProgress(`${Math.min(i + chunk.length, toSend.length)} / ${toSend.length}`);
        const res = await saveParpolWilayahBulk(chunk.map((x) => ({ stakeholderId: x.stakeholderId, wilayah: x.wilayah, data: x.data })));
        saved += res.saved;
        res.errors.forEach((er) => errs.push({ row: chunk[er.index].row, message: er.error }));
      }
      setResult({ saved, errs }); setStage("selesai");
    } catch (err) {
      setError(err.message || "Gagal menyimpan");
      setResult({ saved, errs }); setStage(saved ? "selesai" : "pratinjau");
    }
    await onDone();
  }

  const toSaveCount = plan ? plan.counts.baru + plan.counts.ubah : 0;
  const stat = (label, n, tag) => (
    <div className="rounded-xl p-3 text-center" style={{ backgroundColor: TAG[tag].bg, color: TAG[tag].fg }}>
      <div className="text-2xl font-extrabold">{n}</div><div className="text-xs font-semibold">{label}</div>
    </div>
  );
  const errList = (list) => list.length > 0 && (
    <div className="mt-3 rounded-lg p-3 text-xs max-h-40 overflow-auto" style={{ backgroundColor: TAG.red.bg, color: TAG.red.fg }}>
      {list.slice(0, 15).map((er, i) => <div key={i}>Baris {er.row}: {er.message}</div>)}
      {list.length > 15 && <div className="mt-1 font-semibold">dan {list.length - 15} baris lainnya.</div>}
    </div>
  );

  return (
    <ModalShell title="Impor Data Kecamatan dari Excel" sub={fileName || "Berkas .xlsx atau .csv"} onClose={stage === "simpan" ? () => {} : onClose} wide>
      {error && <div className="mb-3 px-3 py-2 rounded-lg text-sm" style={{ backgroundColor: TAG.red.bg, color: TAG.red.fg }}>{error}</div>}

      {stage === "pilih" && (
        <div>
          <ul className="text-sm mb-4 list-disc pl-5 space-y-1" style={{ color: C.muted }}>
            <li>Mulai dari <b>Unduh Template Excel</b>: berisi semua partai × 27 kecamatan beserta data yang sudah ada.</li>
            <li>Baris dicocokkan lewat <b>Nama Partai Politik + Kecamatan</b>. Nama partai harus sama dengan di Data Stakeholder.</li>
            <li>Sel yang dikosongkan <b>tidak menghapus</b> data yang sudah tersimpan.</li>
            <li>Nama partai boleh hanya di baris pertama tiap blok (sel gabungan).</li>
          </ul>
          <input type="file" accept=".xlsx,.csv,.txt" onChange={onFile} className="text-sm" />
        </div>
      )}

      {stage === "pratinjau" && plan && (
        <div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
            {stat("Data baru", plan.counts.baru, "green")}
            {stat("Diperbarui", plan.counts.ubah, "blue")}
            {stat("Tanpa perubahan", plan.counts.sama, "yellow")}
            {stat("Bermasalah", plan.counts.error, "red")}
          </div>
          <p className="text-sm" style={{ color: C.muted }}>
            {toSaveCount > 0 ? `Baris yang bermasalah dilewati. ${toSaveCount} baris akan disimpan.` : "Tidak ada baris baru atau perubahan yang bisa disimpan."}
          </p>
          {errList(plan.errors)}
          <div className="flex justify-between gap-2 mt-5">
            <Btn variant="secondary" onClick={() => { setPlan(null); setStage("pilih"); }}>Ganti berkas</Btn>
            <div className="flex gap-2">
              <Btn variant="secondary" onClick={onClose}>Batal</Btn>
              <button disabled={toSaveCount === 0} onClick={save} className="rounded-lg px-4 py-2.5 text-sm font-semibold text-white" style={{ backgroundColor: C.primary, opacity: toSaveCount ? 1 : 0.5 }}>Simpan {toSaveCount} baris</button>
            </div>
          </div>
        </div>
      )}

      {stage === "simpan" && <p className="text-sm py-6 text-center" style={{ color: C.muted }}>Menyimpan… {progress}. Jangan tutup halaman ini.</p>}

      {stage === "selesai" && result && (
        <div>
          <p className="text-sm font-semibold mb-1">{result.saved} baris berhasil disimpan.</p>
          {result.errs.length > 0 && <p className="text-sm" style={{ color: C.muted }}>{result.errs.length} baris ditolak oleh server:</p>}
          {errList(result.errs)}
          <div className="flex justify-end mt-5"><Btn onClick={onClose}>Tutup</Btn></div>
        </div>
      )}
    </ModalShell>
  );
}

// ---------- Laporan ----------

function ReportPage({ stats, enriched, userName, onPreview, onExportCsv }) {
  const [fKategori, setFKategori] = useState("Semua");
  const [fKuadran, setFKuadran] = useState("Semua");
  const [fStatus, setFStatus] = useState("Semua");

  const rows = useMemo(() => enriched.filter((d) =>
    (fKategori === "Semua" || d.kategori === fKategori) &&
    (fKuadran === "Semua" || d.quadrant === fKuadran) &&
    (fStatus === "Semua" || (d.status || "Belum Verifikasi") === fStatus)
  ), [enriched, fKategori, fKuadran, fStatus]);

  const sum = useMemo(() => {
    const s = { "Terverifikasi": 0, "Belum Verifikasi": 0, "Perlu Update": 0 };
    rows.forEach((d) => { s[d.status || "Belum Verifikasi"] = (s[d.status || "Belum Verifikasi"] || 0) + 1; });
    return s;
  }, [rows]);

  const today = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
  const selectCls = "w-full px-3 py-2.5 rounded-lg border text-sm bg-white";
  const th = "text-left font-semibold py-2 px-2";
  const td = "py-2 px-2 align-top";

  return (
    <div>
      <div className="no-print">
        <h1 className="text-2xl font-bold mb-1.5">Laporan</h1>
        <div className="text-sm mb-6" style={{ color: C.muted }}>Output informasi strategis untuk kebutuhan pimpinan dan pelaporan.</div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="rounded-2xl p-5" style={{ backgroundColor: C.card, border: `1px solid ${C.line}` }}>
            <div className="text-sm" style={{ color: C.muted }}>Daftar Stakeholder</div>
            <div className="text-3xl font-extrabold my-2">{stats.total}</div>
            <Btn variant="secondary" onClick={() => onPreview(null)}>Lihat Data</Btn>
          </div>
          <div className="rounded-2xl p-5" style={{ backgroundColor: C.card, border: `1px solid ${C.line}` }}>
            <div className="text-sm" style={{ color: C.muted }}>Stakeholder Prioritas</div>
            <div className="text-3xl font-extrabold my-2">{stats.prioritas}</div>
            <Btn variant="secondary" onClick={() => onPreview("prioritas")}>Lihat Data</Btn>
          </div>
          <div className="rounded-2xl p-5" style={{ backgroundColor: C.card, border: `1px solid ${C.line}` }}>
            <div className="text-sm" style={{ color: C.muted }}>Perlu Pemutakhiran</div>
            <div className="text-3xl font-extrabold my-2">{stats.perluUpdate}</div>
            <Btn variant="secondary" onClick={() => onPreview("update")}>Lihat Data</Btn>
          </div>
          <div className="rounded-2xl p-5" style={{ backgroundColor: C.card, border: `1px solid ${C.line}` }}>
            <div className="text-sm" style={{ color: C.muted }}>Kolaborasi Aktif</div>
            <div className="text-3xl font-extrabold my-2">{stats.kolaborasiAktif}</div>
          </div>
        </div>

        <Panel title="Cetak / Export Laporan Stakeholder" style={{ marginTop: 18 }}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            <Field label="Kategori stakeholder">
              <select value={fKategori} onChange={(e) => setFKategori(e.target.value)} className={selectCls} style={inputStyle}>
                <option>Semua</option>{KATEGORI_LIST.map((k) => <option key={k}>{k}</option>)}
              </select>
            </Field>
            <Field label="Kuadran pemetaan">
              <select value={fKuadran} onChange={(e) => setFKuadran(e.target.value)} className={selectCls} style={inputStyle}>
                <option>Semua</option>{Object.keys(QUADRANT_TAG).map((k) => <option key={k}>{k}</option>)}
              </select>
            </Field>
            <Field label="Status verifikasi">
              <select value={fStatus} onChange={(e) => setFStatus(e.target.value)} className={selectCls} style={inputStyle}>
                <option>Semua</option>{Object.keys(STATUS_TAG).map((k) => <option key={k}>{k}</option>)}
              </select>
            </Field>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 mt-4">
            <Btn variant="gold" onClick={() => window.print()} disabled={rows.length === 0}><span className="inline-flex items-center gap-1.5"><Printer size={15} /> Cetak / Simpan PDF</span></Btn>
            <Btn onClick={() => onExportCsv(rows)} disabled={rows.length === 0}><span className="inline-flex items-center gap-1.5"><Download size={15} /> Export Excel (CSV)</span></Btn>
            <span className="text-sm" style={{ color: C.muted }}>{rows.length} stakeholder sesuai filter</span>
          </div>
          <p className="text-xs mt-3" style={{ color: C.muted }}>Tombol cetak hanya mencetak laporan di bawah ini. Pada dialog cetak pilih "Save as PDF" untuk menyimpan sebagai PDF.</p>
        </Panel>
      </div>

      <div className="print-area rounded-2xl p-5 mt-4" style={{ backgroundColor: C.card, border: `1px solid ${C.line}` }}>
        <div className="text-center mb-4">
          <div className="text-lg font-bold">LAPORAN DATA STAKEHOLDER</div>
          <div className="text-sm font-semibold">Sekretariat Bawaslu Kabupaten Ciamis — SIMPUL</div>
        </div>
        <div className="text-xs mb-3 leading-relaxed">
          <div><b>Filter:</b> Kategori: {fKategori} · Kuadran: {fKuadran} · Status: {fStatus}</div>
          <div><b>Ringkasan:</b> {rows.length} stakeholder — Terverifikasi {sum["Terverifikasi"]}, Belum Verifikasi {sum["Belum Verifikasi"]}, Perlu Update {sum["Perlu Update"]}</div>
          <div><b>Dicetak:</b> {today}{userName ? ` oleh ${userName}` : ""}</div>
        </div>
        <table className="w-full text-xs" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ backgroundColor: "#eef2f7", borderBottom: `1px solid ${C.line}` }}>
              <th className={th}>No</th><th className={th}>Stakeholder</th><th className={th}>Kategori</th><th className={th}>Alamat</th>
              <th className={th}>PIC / Kontak</th><th className={th}>Ketua</th><th className={th}>Peng.</th><th className={th}>Kep.</th>
              <th className={th}>Kuadran</th><th className={th}>Status Data</th><th className={th}>Diperbarui</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((d, i) => (
              <tr key={d.id} style={{ borderBottom: `1px solid ${C.line}`, pageBreakInside: "avoid" }}>
                <td className={td}>{i + 1}</td>
                <td className={`${td} font-bold`}>{d.nama}</td>
                <td className={td}>{d.kategori}</td>
                <td className={td}>{d.wilayah || "-"}</td>
                <td className={td}>{d.namaPIC || "-"}{d.kontak ? ` (${d.kontak})` : ""}</td>
                <td className={td}>{d.ketua || "-"}</td>
                <td className={td}>{d.influence}</td>
                <td className={td}>{d.interest}</td>
                <td className={td}>{d.quadrant}</td>
                <td className={td}><StatusTag status={d.status} />{d.status === "Perlu Update" && d.catatanVerifikasi ? <div className="mt-1" style={{ color: C.danger }}>{d.catatanVerifikasi}</div> : null}</td>
                <td className={td}>{formatTanggal(d.updatedAt)}</td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={11} className="py-8 text-center" style={{ color: C.muted }}>Tidak ada stakeholder yang sesuai filter.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
