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
  return veri ? JSON.parse(veri) : [];
}

function skorlariKaydet(liste) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(liste));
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
  oyuncuInput.value = kayit.ad;
  modSelect.value = kayit.mod;
  puanInput.value = kayit.puan;
  duzenlenenIndex = index;
  kaydetBtn.textContent = "Güncelle";
  iptalBtn.style.display = "inline-block";
  mesaj.textContent = "";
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
  mesaj.textContent = "";

  const ad = oyuncuInput.value.trim();
  const mod = modSelect.value;
  const puan = Number(puanInput.value);

  if (ad.length < 2) {
    mesaj.textContent = "Oyuncu adı en az 2 karakter olmalıdır.";
    return;
  }
  if (!mod) {
    mesaj.textContent = "Lütfen bir oyun modu seçin.";
    return;
  }
  if (puanInput.value === "" || Number.isNaN(puan) || puan < 0 || puan > 100) {
    mesaj.textContent = "Puan 0 ile 100 arasında olmalıdır.";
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
    mesaj.textContent = "Skor eklendi.";
  } else {
    liste[duzenlenenIndex] = yeniKayit;
    mesaj.textContent = "Skor güncellendi.";
  }

  skorlariKaydet(liste);
  formuSifirla();
  tabloyuCiz();
});

iptalBtn.addEventListener("click", () => {
  formuSifirla();
  mesaj.textContent = "";
});

tabloyuCiz();