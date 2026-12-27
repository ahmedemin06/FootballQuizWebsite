// --- OYUN MOTORU (Kariyer Yolu, Retro Forma & Stadyum) ---
const soruKartlari = document.querySelectorAll(".soru-kart");

if (soruKartlari.length > 0) {
    let skor = 0;
    let dogruSayisi = 0;
    let aktifSoru = 0;

    const skorYazisi = document.querySelector("#skor-yazisi");
    const ilerlemeDolgu = document.querySelector("#ilerleme-dolgu");
    const butonlar = document.querySelectorAll(".secenek-btn");
    const ipucuButonlari = document.querySelectorAll(".ipucu-btn");
    const sonrakiBtn = document.querySelector("#sonraki-btn");
    const sonucEkrani = document.querySelector("#sonuc-ekrani");
    const toplamSkor = document.querySelector("#toplam-skor");
    const sonucYorumu = document.querySelector("#sonuc-yorumu");
    const tekrarBtn = document.querySelector("#tekrar-btn");

    // Sayfa açıldığında sadece ilk soruyu göster, diğerlerini gizle
    for (let i = 0; i < soruKartlari.length; i++) {
        soruKartlari[i].style.display = i === 0 ? "block" : "none";
    }

    if (ilerlemeDolgu) {
        ilerlemeDolgu.style.width = (1 / soruKartlari.length) * 100 + "%";
    }

    // 7. Hafta: Bluru Azalt (İpucu) butonlarına tıklama olayı
    for (let i = 0; i < ipucuButonlari.length; i++) {
        ipucuButonlari[i].addEventListener("click", function () {
            const ipucuBtn = ipucuButonlari[i];
            const kart = ipucuBtn.parentElement;

            if (kart.classList.contains("cevaplandi") || kart.classList.contains("ipucu-kullanildi")) {
                return;
            }

            kart.classList.add("ipucu-kullanildi");
            ipucuBtn.classList.add("kullanildi");
            ipucuBtn.textContent = "İpucu Kullanıldı (Bu Soru 5 Puan)";

            const forma = kart.querySelector(".forma-resim");
            if (forma) {
                forma.classList.add("yari-acik");
            }
        });
    }

    // Şık butonlarına tıklama etkileşimi
    for (let i = 0; i < butonlar.length; i++) {
        butonlar[i].addEventListener("click", function () {
            const tiklanan = butonlar[i];
            const kart = tiklanan.parentElement.parentElement;
            const mesaj = kart.querySelector(".geri-bildirim");

            if (kart.classList.contains("cevaplandi")) {
                return;
            }

            kart.classList.add("cevaplandi");

            // Cevap verilince formayı tamamen netleştir
            const forma = kart.querySelector(".forma-resim");
            if (forma) {
                forma.classList.remove("yari-acik");
                forma.classList.add("acik");
            }

            if (tiklanan.classList.contains("dogru-cevap")) {
                tiklanan.classList.add("dogru");

                // İpucu kullanıldıysa 5 puan, kullanılmadıysa 10 puan ver
                let kazanilanPuan = 10;
                if (kart.classList.contains("ipucu-kullanildi")) {
                    kazanilanPuan = 5;
                }

                skor = skor + kazanilanPuan;
                dogruSayisi = dogruSayisi + 1;
                mesaj.textContent = "Doğru! (+" + kazanilanPuan + " Puan)";
                mesaj.style.color = "#00ff88";
            } else {
                tiklanan.classList.add("yanlis");
                const dogruButon = kart.querySelector(".dogru-cevap");
                dogruButon.classList.add("dogru");
                mesaj.textContent = "Yanlış! Doğru cevap: " + dogruButon.textContent;
                mesaj.style.color = "#ff4d4d";
            }

            skorYazisi.textContent = "Soru: " + (aktifSoru + 1) + " / " + soruKartlari.length + " | Skor: " + skor + " / 100";

            sonrakiBtn.style.display = "inline-block";
            if (aktifSoru === soruKartlari.length - 1) {
                sonrakiBtn.textContent = "Sonucu Gör";
            } else {
                sonrakiBtn.textContent = "Sonraki Soru ➔";
            }
        });
    }

    // Sonraki soruya geçiş ve test bitimi kontrolü
    sonrakiBtn.addEventListener("click", function () {
        soruKartlari[aktifSoru].style.display = "none";
        sonrakiBtn.style.display = "none";
        aktifSoru = aktifSoru + 1;

        if (aktifSoru < soruKartlari.length) {
            soruKartlari[aktifSoru].style.display = "block";
            skorYazisi.textContent = "Soru: " + (aktifSoru + 1) + " / " + soruKartlari.length + " | Skor: " + skor + " / 100";
            if (ilerlemeDolgu) {
                ilerlemeDolgu.style.width = ((aktifSoru + 1) / soruKartlari.length) * 100 + "%";
            }
        } else {
            skorYazisi.textContent = "Oyun Bitti!";
            sonucEkrani.style.display = "block";
            toplamSkor.textContent = "Toplam Skorun: " + skor + " / 100 (" + dogruSayisi + " Doğru, " + (soruKartlari.length - dogruSayisi) + " Yanlış)";

            if (skor >= 80) {
                sonucYorumu.textContent = "Efsane! Gerçek bir futbol ansiklopedisisin.";
            } else if (skor >= 50) {
                sonucYorumu.textContent = "İyi iş! Futbol tarihine hakimsin.";
            } else {
                sonucYorumu.textContent = "Biraz daha futbol tarihi çalışmalısın!";
            }
        }
    });

    // Tekrar Oyna butonu ile oyunu başa sarma
    tekrarBtn.addEventListener("click", function () {
        skor = 0;
        dogruSayisi = 0;
        aktifSoru = 0;

        sonucEkrani.style.display = "none";
        sonrakiBtn.style.display = "none";

        for (let i = 0; i < soruKartlari.length; i++) {
            soruKartlari[i].classList.remove("cevaplandi", "ipucu-kullanildi");
            soruKartlari[i].querySelector(".geri-bildirim").textContent = "";

            const forma = soruKartlari[i].querySelector(".forma-resim");
            if (forma) {
                forma.classList.remove("acik", "yari-acik");
            }

            const ipucuBtn = soruKartlari[i].querySelector(".ipucu-btn");
            if (ipucuBtn) {
                ipucuBtn.textContent = "🔍 Bluru Azalt (5 Puan)";
                ipucuBtn.classList.remove("kullanildi");
            }

            soruKartlari[i].style.display = i === 0 ? "block" : "none";
        }

        for (let i = 0; i < butonlar.length; i++) {
            butonlar[i].classList.remove("dogru", "yanlis");
        }

        skorYazisi.textContent = "Soru: 1 / " + soruKartlari.length + " | Skor: 0 / 100";
        if (ilerlemeDolgu) {
            ilerlemeDolgu.style.width = (1 / soruKartlari.length) * 100 + "%";
        }
    });
}

// --- İLETİŞİM FORMU ETKİLEŞİMİ (iletisim.html) ---
const iletisimFormu = document.querySelector(".iletisim-formu");

if (iletisimFormu) {
    iletisimFormu.addEventListener("submit", function (event) {
        event.preventDefault();

        const adInput = iletisimFormu.querySelector("#iletisim-ad");
        const emailInput = iletisimFormu.querySelector("#iletisim-email");
        const mesajInput = iletisimFormu.querySelector("#iletisim-mesaj");
        const formSonuc = document.querySelector("#form-sonuc");

        const ad = adInput.value.trim();
        const email = emailInput.value.trim();
        const mesajMetni = mesajInput.value.trim();
        const emailDeseni = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        formSonuc.textContent = "";

        if (ad.length < 2) {
            formSonuc.textContent = "Lütfen adınızı ve soyadınızı girin (en az 2 karakter).";
            formSonuc.style.color = "#ff4d4d";
            adInput.focus();
            return;
        }

        if (!emailDeseni.test(email)) {
            formSonuc.textContent = "Lütfen geçerli bir e-posta adresi girin.";
            formSonuc.style.color = "#ff4d4d";
            emailInput.focus();
            return;
        }

        if (mesajMetni.length < 10) {
            formSonuc.textContent = "Mesajınız en az 10 karakter olmalıdır.";
            formSonuc.style.color = "#ff4d4d";
            mesajInput.focus();
            return;
        }

        formSonuc.textContent = "Teşekkürler " + ad + ", mesajınız başarıyla alındı!";
        formSonuc.style.color = "#00ff88";

        iletisimFormu.reset();
    });
}