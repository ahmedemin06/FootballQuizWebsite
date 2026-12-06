let skor = 0;
let dogruSayisi = 0;
let aktifSoru = 0;

const skorYazisi = document.querySelector("#skor-yazisi");
const soruKartlari = document.querySelectorAll(".soru-kart");
const butonlar = document.querySelectorAll(".secenek-btn");
const sonrakiBtn = document.querySelector("#sonraki-btn");
const sonucEkrani = document.querySelector("#sonuc-ekrani");
const toplamSkor = document.querySelector("#toplam-skor");
const sonucYorumu = document.querySelector("#sonuc-yorumu");
const tekrarBtn = document.querySelector("#tekrar-btn");

// Sayfa açıldığında sadece ilk soruyu göster, diğerlerini gizle
for (let i = 0; i < soruKartlari.length; i++) {
    if (i === 0) {
        soruKartlari[i].style.display = "block";
    } else {
        soruKartlari[i].style.display = "none";
    }
}

// Şık butonlarına tıklama etkileşimi
for (let i = 0; i < butonlar.length; i++) {
    butonlar[i].addEventListener("click", function () {
        const tiklanan = butonlar[i];
        const kart = tiklanan.parentElement.parentElement;
        const mesaj = kart.querySelector(".geri-bildirim");

        // Aynı soruya ikinci kez tıklanmasını engelle
        if (kart.classList.contains("cevaplandi")) {
            return;
        }

        kart.classList.add("cevaplandi");

        // 6. Hafta: Eğer kartın içinde forma resmi varsa blur efektini kaldır
        const forma = kart.querySelector(".forma-resim");
        if (forma) {
            forma.classList.add("acik");
        }

        if (tiklanan.classList.contains("dogru-cevap")) {
            tiklanan.classList.add("dogru");
            skor = skor + 10;
            dogruSayisi = dogruSayisi + 1;
            mesaj.textContent = "Doğru! (+10 Puan)";
            mesaj.style.color = "#00ff88";
        } else {
            tiklanan.classList.add("yanlis");
            const dogruButon = kart.querySelector(".dogru-cevap");
            dogruButon.classList.add("dogru");
            mesaj.textContent = "Yanlış! Doğru cevap: " + dogruButon.textContent;
            mesaj.style.color = "#ff4d4d";
        }

        skorYazisi.textContent = "Soru: " + (aktifSoru + 1) + " / " + soruKartlari.length + " | Skor: " + skor + " / 100";

        // Cevap verildikten sonra Sonraki Soru butonunu göster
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
        soruKartlari[i].classList.remove("cevaplandi");
        soruKartlari[i].querySelector(".geri-bildirim").textContent = "";

        // 6. Hafta: Tekrar oynarken formaları yeniden blurla
        const forma = soruKartlari[i].querySelector(".forma-resim");
        if (forma) {
            forma.classList.remove("acik");
        }

        if (i === 0) {
            soruKartlari[i].style.display = "block";
        } else {
            soruKartlari[i].style.display = "none";
        }
    }

    for (let i = 0; i < butonlar.length; i++) {
        butonlar[i].classList.remove("dogru", "yanlis");
    }

    skorYazisi.textContent = "Soru: 1 / " + soruKartlari.length + " | Skor: 0 / 100";
});