const STORAGE_KEY = "futbolQuizSkorlar";

const form = document.getElementById("skorFormu");
const oyuncuInput = document.getElementById("oyuncuAdi");
const modSelect = document.getElementById("oyunModu");
const puanInput = document.getElementById("puan");
const mesaj = document.getElementById("formMesaj");
const kaydetBtn = document.getElementById("kaydetBtn");
const iptalBtn = document.getElementById("iptalBtn");
const tbody = document.getElementById("skorListesi");

let duzenlenenIndex = -1;

function skorlariGetir() {
  const veri = localStorage.getItem(STORAGE_KEY);
  if (!veri) return [];

  try {
    const parsed = JSON.parse(veri);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    return [];
  }
}

function skorlariKaydet(liste) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(liste));
}

function mesajGoster(metin, tip) {
  mesaj.textContent = metin;
  if (tip === "hata") {
    mesaj.style.color = "#ff4d4d";
  } else if (tip === "basari") {
    mesaj.style.color = "#00ff88";
  } else {
    mesaj.style.color = "";
  }
}

function formuSifirla() {
  form.reset();
  duzenlenenIndex = -1;
  kaydetBtn.textContent = "Skoru Kaydet";
  iptalBtn.style.display = "none";
}

function tabloyuCiz() {
  const liste = skorlariGetir();
  tbody.innerHTML = "";

  if (liste.length === 0) {
    const bosSatir = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 5;
    td.textContent = "Henüz kayıtlı skor yok.";
    bosSatir.appendChild(td);
    tbody.appendChild(bosSatir);
    return;
  }

  liste.forEach((kayit, index) => {
    const tr = document.createElement("tr");

    [kayit.ad, kayit.mod, kayit.puan, kayit.tarih].forEach((deger) => {
      const td = document.createElement("td");
      td.textContent = deger;
      tr.appendChild(td);
    });

    const islemTd = document.createElement("td");

    const duzenleBtn = document.createElement("button");
    duzenleBtn.textContent = "Düzenle";
    duzenleBtn.type = "button";
    duzenleBtn.addEventListener("click", () => duzenlemeyeAl(index));

    const silBtn = document.createElement("button");
    silBtn.textContent = "Sil";
    silBtn.type = "button";
    silBtn.addEventListener("click", () => kayitSil(index));

    islemTd.appendChild(duzenleBtn);
    islemTd.appendChild(silBtn);
    tr.appendChild(islemTd);
    tbody.appendChild(tr);
  });
}

function duzenlemeyeAl(index) {
  const liste = skorlariGetir();
  const kayit = liste[index];
  if (!kayit) return;

  oyuncuInput.value = kayit.ad;
  modSelect.value = kayit.mod;
  puanInput.value = kayit.puan;
  duzenlenenIndex = index;
  kaydetBtn.textContent = "Güncelle";
  iptalBtn.style.display = "inline-block";
  mesajGoster("", "");
}

function kayitSil(index) {
  const liste = skorlariGetir();
  liste.splice(index, 1);
  skorlariKaydet(liste);

  if (duzenlenenIndex === index) {
    formuSifirla();
  } else if (duzenlenenIndex > index) {
    duzenlenenIndex--;
  }

  tabloyuCiz();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  mesajGoster("", "");

  const ad = oyuncuInput.value.trim();
  const mod = modSelect.value;
  const puanHam = puanInput.value.trim();
  const puan = Number(puanHam);

  if (ad.length < 2) {
    mesajGoster("Oyuncu adı en az 2 karakter olmalıdır.", "hata");
    oyuncuInput.focus();
    return;
  }
  if (!mod) {
    mesajGoster("Lütfen bir oyun modu seçin.", "hata");
    modSelect.focus();
    return;
  }
  if (puanHam === "" || Number.isNaN(puan) || !Number.isInteger(puan) || puan < 0 || puan > 100) {
    mesajGoster("Puan 0 ile 100 arasında bir tam sayı olmalıdır.", "hata");
    puanInput.focus();
    return;
  }

  const liste = skorlariGetir();
  const yeniKayit = {
    ad,
    mod,
    puan,
    tarih: new Date().toLocaleDateString("tr-TR")
  };

  if (duzenlenenIndex === -1) {
    liste.push(yeniKayit);
    mesajGoster("Skor eklendi.", "basari");
  } else {
    liste[duzenlenenIndex] = yeniKayit;
    mesajGoster("Skor güncellendi.", "basari");
  }

  skorlariKaydet(liste);
  formuSifirla();
  tabloyuCiz();
});

iptalBtn.addEventListener("click", () => {
  formuSifirla();
  mesajGoster("", "");
});

tabloyuCiz();