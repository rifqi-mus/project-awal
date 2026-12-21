// app.js — Logika Aplikasi Kopi Senja Tuban (Native ES6+)

const LOCAL_MENUS = [
  { id: 1, nama_menu: "Es Kopi Susu Senja", kategori: "Kopi", harga: 18000, deskripsi: "Espresso house blend dengan susu segar dan gula aren Tuban.", tersedia: true },
  { id: 2, nama_menu: "Americano Dingin", kategori: "Kopi", harga: 15000, deskripsi: "Espresso ganda dengan air dingin, segar dan ringan di siang hari.", tersedia: true },
  { id: 3, nama_menu: "Kopi Tubruk Rempah", kategori: "Kopi", harga: 16000, deskripsi: "Racikan kopi robusta lokal dengan sentuhan kayu manis dan jahe.", tersedia: true },
  { id: 4, nama_menu: "Matcha Latte Krem", kategori: "Non-Kopi", harga: 22000, deskripsi: "Bubuk matcha Jepang premium dipadu susu creamy lembut.", tersedia: true },
  { id: 5, nama_menu: "Cokelat Klasik Panas", kategori: "Non-Kopi", harga: 20000, deskripsi: "Cokelat hitam pekat dengan rasa manis seimbang, cocok saat senja.", tersedia: true },
  { id: 6, nama_menu: "Teh Leci Segar", kategori: "Non-Kopi", harga: 14000, deskripsi: "Teh hitam dingin dengan sirup dan buah leci asli.", tersedia: true },
  { id: 7, nama_menu: "Croissant Mentega", kategori: "Makanan", harga: 20000, deskripsi: "Pastry renyah berlapis mentega hangat, teman pas secangkir kopi.", tersedia: true },
  { id: 8, nama_menu: "Nasi Goreng Senja", kategori: "Makanan", harga: 28000, deskripsi: "Nasi goreng kampung dengan telur mata sapi dan kerupuk udang.", tersedia: true },
  { id: 9, nama_menu: "Pisang Goreng Keju", kategori: "Makanan", harga: 17000, deskripsi: "Pisang kepok goreng krispi tabur keju parut dan kental manis.", tersedia: true }
];

const LOCAL_RESERVATIONS = [
  {
    id: 101,
    nama_pelanggan: "Raka Pratama",
    no_wa: "081234567890",
    jumlah_orang: 4,
    waktu_reservasi: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
    status: "Menunggu",
    created_at: new Date().toISOString()
  },
  {
    id: 102,
    nama_pelanggan: "Siti Rahmawati",
    no_wa: "085678901234",
    jumlah_orang: 2,
    waktu_reservasi: new Date(Date.now() + 4 * 60 * 60 * 1000).toISOString(),
    status: "Dikonfirmasi",
    created_at: new Date().toISOString()
  },
  {
    id: 103,
    nama_pelanggan: "Budi Santoso",
    no_wa: "082198765432",
    jumlah_orang: 6,
    waktu_reservasi: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    status: "Menunggu",
    created_at: new Date().toISOString()
  }
];

const state = {
  menus: [],
  reservations: [],
  activeCategory: "Semua",
  usingFallback: false
};

// DOM References
const btnModeCustomer = document.getElementById("btn-mode-customer");
const btnModeAdmin = document.getElementById("btn-mode-admin");
const viewCustomer = document.getElementById("view-customer");
const viewAdmin = document.getElementById("view-admin");
const adminBadge = document.getElementById("admin-badge");
const dbStatusBar = document.getElementById("db-status-bar");
const dbStatusText = document.getElementById("db-status-text");
const categoryFilters = document.getElementById("category-filters");
const menuGrid = document.getElementById("menu-grid");
const reservationsList = document.getElementById("reservations-list");
const statWaiting = document.getElementById("stat-waiting");
const statConfirmed = document.getElementById("stat-confirmed");
const btnRefreshReservations = document.getElementById("btn-refresh-reservations");
const btnOpenReservation = document.getElementById("btn-open-reservation");
const btnCloseModal = document.getElementById("btn-close-modal");
const btnCancelModal = document.getElementById("btn-cancel-modal");
const reservationModal = document.getElementById("reservation-modal");
const reservationForm = document.getElementById("reservation-form");
const inputNama = document.getElementById("input-nama");
const inputWa = document.getElementById("input-wa");
const inputJumlah = document.getElementById("input-jumlah");
const inputWaktu = document.getElementById("input-waktu");
const btnSubmitReservation = document.getElementById("btn-submit-reservation");
const toastContainer = document.getElementById("toast-container");

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = String(text ?? "");
  return div.innerHTML;
}

function formatRupiah(angka) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(Number(angka) || 0);
}

function formatTanggal(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return "-";
  return date.toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }) + " WIB";
}

function getPlaceholderImage(item) {
  const bgMap = {
    "Kopi": "3E2723",
    "Non-Kopi": "5D4037",
    "Makanan": "B45309"
  };
  const bg = bgMap[item.kategori] || "3E2723";
  const label = encodeURIComponent(item.nama_menu);
  return `https://placehold.co/600x400/${bg}/F5EFE6?text=${label}`;
}

function showToast(message, type = "success") {
  if (!toastContainer) return;
  const alertClass =
    type === "error"
      ? "alert-error text-white"
      : type === "info"
        ? "alert-info text-white"
        : "alert-success text-white";

  const toast = document.createElement("div");
  toast.className = `alert ${alertClass} shadow-lg text-sm py-2.5 px-4 pointer-events-auto`;
  toast.innerHTML = `<span>${escapeHtml(message)}</span>`;
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3500);
}

function updateDbStatus(isFallback, customText) {
  state.usingFallback = isFallback;
  if (!dbStatusBar || !dbStatusText) return;
  if (isFallback) {
    dbStatusBar.className = "text-xs px-3 py-2 rounded-lg bg-amber-100 text-amber-900 flex items-center gap-2 border border-amber-200";
    dbStatusText.textContent = customText || "Mode demo lokal aktif (data tersimpan sementara di browser).";
  } else {
    dbStatusBar.className = "text-xs px-3 py-2 rounded-lg bg-emerald-100 text-emerald-900 flex items-center gap-2 border border-emerald-200";
    dbStatusText.textContent = customText || "Terhubung langsung ke database Supabase.";
  }
}

function setMode(mode) {
  const isAdmin = mode === "admin";
  viewCustomer.classList.toggle("hidden", isAdmin);
  viewAdmin.classList.toggle("hidden", !isAdmin);
  btnModeCustomer.classList.toggle("active", !isAdmin);
  btnModeAdmin.classList.toggle("active", isAdmin);
  if (isAdmin) {
    renderReservations();
  }
  refreshIcons();
}

function renderMenus() {
  if (!menuGrid) return;
  const filtered =
    state.activeCategory === "Semua"
      ? state.menus
      : state.menus.filter((item) => item.kategori === state.activeCategory);

  if (filtered.length === 0) {
    menuGrid.innerHTML = `
      <div class="col-span-full text-center py-10 bg-cream-card rounded-2xl border border-[#3e2723]/10">
        <p class="text-sm text-[#6d4c41]">Belum ada menu untuk kategori ini.</p>
      </div>
    `;
    return;
  }

  menuGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="menu-card bg-cream-card rounded-2xl overflow-hidden border border-[#3e2723]/10 shadow-sm flex flex-col">
        <figure class="aspect-[3/2] bg-[#3e2723] overflow-hidden">
          <img
            src="${getPlaceholderImage(item)}"
            alt="${escapeHtml(item.nama_menu)}"
            class="w-full h-full object-cover"
            loading="lazy"
          />
        </figure>
        <div class="p-4 flex-1 flex flex-col gap-2">
          <div class="flex items-center justify-between gap-2">
            <span class="badge badge-sm bg-amber-100 text-amber-900 border-amber-200 font-medium">
              ${escapeHtml(item.kategori)}
            </span>
            <span class="text-xs font-medium ${item.tersedia ? "text-emerald-700" : "text-rose-700"}">
              ${item.tersedia ? "Tersedia" : "Habis"}
            </span>
          </div>
          <h3 class="font-bold text-base text-coffee-dark">${escapeHtml(item.nama_menu)}</h3>
          <p class="text-xs text-[#6d4c41] flex-1 leading-relaxed">${escapeHtml(item.deskripsi)}</p>
          <div class="pt-2 flex items-center justify-between border-t border-[#3e2723]/10">
            <span class="font-extrabold text-amber-700">${formatRupiah(item.harga)}</span>
            <button
              type="button"
              data-pesan-menu="${escapeHtml(item.nama_menu)}"
              class="btn btn-xs bg-[#3e2723] hover:bg-[#5d4037] text-white border-none"
            >
              Pesan Meja
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  menuGrid.querySelectorAll("[data-pesan-menu]").forEach((btn) => {
    btn.addEventListener("click", () => openReservationModal());
  });
}

function renderReservations() {
  if (!reservationsList) return;

  const waitingCount = state.reservations.filter((r) => r.status === "Menunggu").length;
  const confirmedCount = state.reservations.filter((r) => r.status === "Dikonfirmasi").length;

  if (adminBadge) adminBadge.textContent = String(state.reservations.length);
  if (statWaiting) statWaiting.textContent = String(waitingCount);
  if (statConfirmed) statConfirmed.textContent = String(confirmedCount);

  if (state.reservations.length === 0) {
    reservationsList.innerHTML = `
      <div class="text-center py-8 bg-white rounded-xl border border-[#3e2723]/10">
        <p class="text-sm text-[#6d4c41]">Belum ada reservasi masuk.</p>
      </div>
    `;
    return;
  }

  reservationsList.innerHTML = state.reservations
    .map((res) => {
      const isConfirmed = res.status === "Dikonfirmasi";
      return `
        <div class="bg-white rounded-xl p-4 border border-[#3e2723]/10 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="space-y-1 min-w-0">
            <div class="flex flex-wrap items-center gap-2">
              <p class="font-bold text-coffee-dark">${escapeHtml(res.nama_pelanggan)}</p>
              <span class="badge badge-sm ${
                isConfirmed
                  ? "bg-emerald-100 text-emerald-800 border-emerald-200"
                  : "bg-amber-100 text-amber-800 border-amber-200"
              }">
                ${escapeHtml(res.status)}
              </span>
            </div>
            <div class="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#6d4c41]">
              <span class="inline-flex items-center gap-1">
                <i data-lucide="phone" class="w-3.5 h-3.5"></i>
                ${escapeHtml(res.no_wa)}
              </span>
              <span class="inline-flex items-center gap-1">
                <i data-lucide="users" class="w-3.5 h-3.5"></i>
                ${escapeHtml(res.jumlah_orang)} orang
              </span>
              <span class="inline-flex items-center gap-1">
                <i data-lucide="clock" class="w-3.5 h-3.5"></i>
                ${escapeHtml(formatTanggal(res.waktu_reservasi))}
              </span>
            </div>
          </div>

          <div class="shrink-0">
            ${
              isConfirmed
                ? `<span class="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 px-3 py-1.5 rounded-lg bg-emerald-50">
                     <i data-lucide="check-circle-2" class="w-4 h-4"></i>
                     Selesai
                   </span>`
                : `<button
                     type="button"
                     data-confirm-id="${escapeHtml(res.id)}"
                     class="btn btn-xs sm:btn-sm bg-emerald-600 hover:bg-emerald-700 text-white border-none"
                   >
                     <i data-lucide="check" class="w-4 h-4"></i>
                     Konfirmasi
                   </button>`
            }
          </div>
        </div>
      `;
    })
    .join("");

  reservationsList.querySelectorAll("[data-confirm-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-confirm-id");
      confirmReservation(id);
    });
  });

  refreshIcons();
}

function setDefaultDateTime() {
  if (!inputWaktu) return;
  const now = new Date(Date.now() + 2 * 60 * 60 * 1000);
  const pad = (n) => String(n).padStart(2, "0");
  inputWaktu.value = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}`;
}

function openReservationModal() {
  if (!reservationModal) return;
  if (!inputWaktu.value) setDefaultDateTime();
  reservationModal.showModal();
  refreshIcons();
}

function closeReservationModal() {
  if (reservationModal && reservationModal.open) {
    reservationModal.close();
  }
}

async function loadMenus() {
  if (!window.supabaseClient) {
    state.menus = [...LOCAL_MENUS];
    updateDbStatus(true);
    renderMenus();
    return;
  }

  try {
    const { data, error } = await window.supabaseClient
      .from("menus")
      .select("id, nama_menu, kategori, harga, deskripsi, tersedia")
      .order("id", { ascending: true });

    if (error) throw error;
    state.menus = Array.isArray(data) && data.length > 0 ? data : [...LOCAL_MENUS];
    updateDbStatus(false);
  } catch (err) {
    console.warn("Gagal memuat menu dari Supabase, memakai fallback lokal:", err);
    state.menus = [...LOCAL_MENUS];
    updateDbStatus(true, "Supabase belum siap, menampilkan data menu demo lokal.");
  }
  renderMenus();
}

async function loadReservations() {
  if (!window.supabaseClient) {
    state.reservations = [...LOCAL_RESERVATIONS];
    renderReservations();
    return;
  }

  try {
    const { data, error } = await window.supabaseClient
      .from("reservations")
      .select("id, nama_pelanggan, no_wa, jumlah_orang, waktu_reservasi, status, created_at")
      .order("created_at", { ascending: false });

    if (error) throw error;
    state.reservations = Array.isArray(data) ? data : [];
    updateDbStatus(false);
  } catch (err) {
    console.warn("Gagal memuat reservasi dari Supabase, memakai fallback lokal:", err);
    state.reservations = [...LOCAL_RESERVATIONS];
    updateDbStatus(true, "Supabase belum siap, menampilkan data reservasi demo lokal.");
  }
  renderReservations();
}

async function handleReservationSubmit(event) {
  event.preventDefault();

  const nama = inputNama.value.trim();
  const wa = inputWa.value.trim();
  const jumlah = Number.parseInt(inputJumlah.value, 10);
  const waktu = inputWaktu.value;

  if (nama.length < 2) {
    showToast("Nama lengkap minimal 2 karakter.", "error");
    inputNama.focus();
    return;
  }
  if (!/^[0-9+\-\s]{9,16}$/.test(wa)) {
    showToast("Nomor WhatsApp belum valid (9–16 digit).", "error");
    inputWa.focus();
    return;
  }
  if (Number.isNaN(jumlah) || jumlah < 1 || jumlah > 30) {
    showToast("Jumlah orang harus antara 1 sampai 30.", "error");
    inputJumlah.focus();
    return;
  }
  if (!waktu) {
    showToast("Pilih tanggal dan jam reservasi terlebih dahulu.", "error");
    inputWaktu.focus();
    return;
  }

  const payload = {
    nama_pelanggan: nama,
    no_wa: wa,
    jumlah_orang: jumlah,
    waktu_reservasi: new Date(waktu).toISOString(),
    status: "Menunggu"
  };

  btnSubmitReservation.disabled = true;

  try {
    if (window.supabaseClient) {
      const { data, error } = await window.supabaseClient
        .from("reservations")
        .insert([payload])
        .select()
        .single();

      if (error) throw error;
      state.reservations.unshift(data);
    } else {
      state.reservations.unshift({
        id: Date.now(),
        ...payload,
        created_at: new Date().toISOString()
      });
    }

    reservationForm.reset();
    setDefaultDateTime();
    closeReservationModal();
    renderReservations();
    showToast("Reservasi berhasil dicatat! Silakan cek di tab Admin.", "success");
  } catch (err) {
    console.error("Gagal menyimpan reservasi:", err);
    state.reservations.unshift({
      id: Date.now(),
      ...payload,
      created_at: new Date().toISOString()
    });
    reservationForm.reset();
    setDefaultDateTime();
    closeReservationModal();
    renderReservations();
    showToast("Koneksi database kendala; reservasi disimpan sementara di mode demo.", "info");
  } finally {
    btnSubmitReservation.disabled = false;
  }
}

async function confirmReservation(id) {
  const target = state.reservations.find((r) => String(r.id) === String(id));
  if (!target) return;

  try {
    if (window.supabaseClient) {
      const { error } = await window.supabaseClient
        .from("reservations")
        .update({ status: "Dikonfirmasi" })
        .eq("id", target.id);

      if (error) throw error;
    }

    target.status = "Dikonfirmasi";
    renderReservations();
    showToast(`Reservasi ${target.nama_pelanggan} telah dikonfirmasi.`, "success");
  } catch (err) {
    console.error("Gagal mengubah status reservasi:", err);
    target.status = "Dikonfirmasi";
    renderReservations();
    showToast("Status diperbarui secara lokal (mode demo).", "info");
  }
}

function bindEvents() {
  btnModeCustomer.addEventListener("click", () => setMode("customer"));
  btnModeAdmin.addEventListener("click", () => setMode("admin"));
  btnOpenReservation.addEventListener("click", openReservationModal);
  btnCloseModal.addEventListener("click", closeReservationModal);
  btnCancelModal.addEventListener("click", closeReservationModal);
  reservationForm.addEventListener("submit", handleReservationSubmit);

  btnRefreshReservations.addEventListener("click", async () => {
    await loadReservations();
    showToast("Daftar reservasi diperbarui.", "info");
  });

  if (categoryFilters) {
    categoryFilters.querySelectorAll("[data-kategori]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeCategory = btn.getAttribute("data-kategori") || "Semua";
        categoryFilters.querySelectorAll("[data-kategori]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderMenus();
      });
    });
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  setDefaultDateTime();
  bindEvents();
  refreshIcons();
  await Promise.all([loadMenus(), loadReservations()]);
});
