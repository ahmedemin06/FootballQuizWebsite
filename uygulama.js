let skor = 0;
let cozulen = 0;

const skorYazisi = document.querySelector("#skor-yazisi");
const butonlar = document.querySelectorAll(".secenek-btn");

for (let i = 0; i < butonlar.length; i++) {
    butonlar[i].addEventListener("click", function () {
        const tiklanan = butonlar[i];
        const kart = tiklanan.parentElement.parentElement;
        const mesaj = kart.querySelector(".geri-bildirim");

        if (kart.classList.contains("cevaplandi")) {
            return;
        }

        kart.classList.add("cevaplandi");
        cozulen = cozulen + 1;

        if (tiklanan.classList.contains("dogru-cevap")) {
            tiklanan.classList.add("dogru");
            skor = skor + 10;
            mesaj.textContent = "Doğru! (+10 Puan)";
            mesaj.style.color = "#00ff88";
        } else {
            tiklanan.classList.add("yanlis");
            const dogruButon = kart.querySelector(".dogru-cevap");
            dogruButon.classList.add("dogru");
            mesaj.textContent = "Yanlış! Doğru cevap: " + dogruButon.textContent;
            mesaj.style.color = "#ff4d4d";
        }

        if (cozulen === 10) {
            skorYazisi.textContent = "Test Bitti! Toplam Skorun: " + skor + " / 100";
        } else {
            skorYazisi.textContent = "Skor: " + skor + " / 100 (" + cozulen + "/10 soru)";
        }
    });
}