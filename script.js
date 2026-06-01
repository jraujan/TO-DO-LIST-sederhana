function formatTanggal(date) {
    return date.toLocaleString("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
}

function tambahTugas() {
    const input = document.getElementById("inputTugas");
    const teks = input.value;

    if (teks === "") {
        alert("Tugas tidak boleh kosong!");
        return;
    }

    const tanggalBuat = formatTanggal(new Date());

    const li = document.createElement("li");

    li.innerHTML = `
        <div class="tugas">
            <span onclick="tandaiSelesai(this)">${teks}</span>
            <button class="hapus-btn" onclick="hapusTugas(this)">X</button>
        </div>
        <div class="info">Dibuat: ${tanggalBuat}</div>
        <div class="info selesai-waktu"></div>
    `;

    document.getElementById("daftarTugas").appendChild(li);
    input.value = "";
}

function tandaiSelesai(element) {
    element.classList.toggle("selesai");

    const parent = element.closest("li");
    const infoSelesai = parent.querySelector(".selesai-waktu");

    if (element.classList.contains("selesai")) {
        const waktuSelesai = formatTanggal(new Date());
        infoSelesai.textContent = "Selesai: " + waktuSelesai;
    } else {
        infoSelesai.textContent = "";
    }
}

function hapusTugas(element) {
    element.closest("li").remove();
}