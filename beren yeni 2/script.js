// Ortak JavaScript dosyasi - her proje yalnizca kendi sayfasinda calisir.

/* hafta-3-deniz-alti */
if (document.body?.dataset.project === "hafta-3-deniz-alti") {
(()=>{

// Mobil menü
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
    menu.classList.toggle("open");
});

document.querySelectorAll("#menu a").forEach(link => {
    link.addEventListener("click", () => {
        menu.classList.remove("open");
    });
});

// Bilgi penceresi
const modal = document.getElementById("infoModal");
const modalTitle = document.getElementById("modalTitle");
const modalInfo = document.getElementById("modalInfo");
const closeModal = document.getElementById("closeModal");

document.querySelectorAll(".detail-btn").forEach(button => {
    button.addEventListener("click", () => {
        modalTitle.textContent = button.dataset.title;
        modalInfo.textContent = button.dataset.info;
        modal.classList.add("show");
    });
});

closeModal.addEventListener("click", () => {
    modal.classList.remove("show");
});

modal.addEventListener("click", event => {
    if (event.target === modal) {
        modal.classList.remove("show");
    }
});

// Kategori filtreleme
let selectedCategory = "all";

const cards = document.querySelectorAll(".animal-card");
const filters = document.querySelectorAll(".filter");
const searchInput = document.getElementById("searchInput");
const noResult = document.getElementById("noResult");

function filterCards() {
    const searchText = searchInput.value.toLocaleLowerCase("tr");
    let visibleCount = 0;

    cards.forEach(card => {
        const category = card.dataset.category;
        const name = card.dataset.name;
        const matchesCategory =
            selectedCategory === "all" || category === selectedCategory;
        const matchesSearch = name.includes(searchText);

        if (matchesCategory && matchesSearch) {
            card.style.display = "";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    noResult.style.display = visibleCount === 0 ? "block" : "none";
}

filters.forEach(button => {
    button.addEventListener("click", () => {
        filters.forEach(item => item.classList.remove("active"));
        button.classList.add("active");

        selectedCategory = button.dataset.filter;
        filterCards();
    });
});

searchInput.addEventListener("input", filterCards);

// Yukarı çık butonu
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
    topBtn.style.display = window.scrollY > 350 ? "block" : "none";
});

topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

})();
}

/* hafta-5-kahve-sepeti */
if (document.body?.dataset.project === "hafta-5-kahve-sepeti") {
(()=>{
$(function () {

    let adet = 0;
    let toplam = 0;

    function guncelle() {
        $('#adet').text(adet);
        $('#toplam').text(toplam);
    }

    $('.ekle').on('click', function () {

        const kart = $(this).closest('.kart');

        adet++;
        toplam += Number(kart.attr('data-fiyat'));

        guncelle();

    });

    $('#temizle').on('click', function () {
        adet = 0;
        toplam = 0;
        guncelle();
    });
     // Kategori düğmeleri kartları süzer
 $('.filtre').on('click', function () {
 const secim = $(this).data('kategori');
 $('.filtre').removeClass('aktif');
 $(this).addClass('aktif');
 $('.kart').hide();
 if (secim === 'hepsi') {
 $('.kart').fadeIn(300);
 } else {
 $('.kart[data-kategori="' + secim + '"]').fadeIn(300);
 }
 });
  // "Detay" düğmesi açıklamayı kaydırarak açıp kapatır
 $('.detay-dugme').on('click', function () {
 $(this).siblings('.detay').slideToggle(200);
 });


});
})();
}

/* hafta-6-isparta-gulleri */
if (document.body?.dataset.project === "hafta-6-isparta-gulleri") {
(()=>{

// MENÜ AÇMA VE KAPATMA

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuBtn.innerHTML = "✕";
    } else {
        menuBtn.innerHTML = "☰";
    }
});


// MENÜYE TIKLANDIĞINDA MENÜYÜ KAPAT

document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
        menuBtn.innerHTML = "☰";
    });

});


// SIK SORULAN SORULAR

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(function(item) {

    const question = item.querySelector(".faq-question");
    const icon = question.querySelector("span");

    question.addEventListener("click", function() {

        const isOpen = item.classList.contains("active");

        faqItems.forEach(function(otherItem) {
            otherItem.classList.remove("active");
            otherItem.querySelector("span").textContent = "+";
        });

        if (!isOpen) {
            item.classList.add("active");
            icon.textContent = "−";
        }

    });

});


// FOTOĞRAF GALERİSİ

const galleryImages = document.querySelectorAll(".gallery-item");

const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

galleryImages.forEach(function(image) {

    image.addEventListener("click", function() {

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        lightbox.classList.add("show");

    });

});


// FOTOĞRAFI KAPAT

closeLightbox.addEventListener("click", function() {

    lightbox.classList.remove("show");

});


// FOTOĞRAFA DIŞINDAN TIKLAYINCA KAPAT

lightbox.addEventListener("click", function(event) {

    if (event.target === lightbox) {
        lightbox.classList.remove("show");
    }

});


// ESC TUŞU İLE FOTOĞRAFI KAPAT

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        lightbox.classList.remove("show");
    }

});


// YUKARI ÇIK BUTONU

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function() {

    if (window.scrollY > 400) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }

});

backToTop.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// İLETİŞİM FORMU

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {

        formMessage.textContent = "Lütfen bütün alanları doldurun.";

        return;

    }

    formMessage.textContent =
        "Teşekkürler " + name + "! Mesajınız örnek olarak alındı.";

    contactForm.reset();

});

})();
}

/* hafta-11-not-listesi */
if (document.body?.dataset.project === "hafta-11-not-listesi") {
(()=>{
$(function () {
 // Açık ve toplam not sayısını yeniden hesaplar
 function say() {
 const toplam = $('#liste li').length;
 const biten = $('#liste li.bitti').length;
 $('#toplamNot').text(toplam);
 $('#kalan').text(toplam - biten);
 }
 // Form gönderilince yeni not eklenir
 // Liste olayları formun dışında bir kez tanımlanır
 $('#liste').on('click', '.metin', function () {
   $(this).closest('li').toggleClass('bitti');
   say();
 });
 $('#liste').on('click', '.sil', function () {
   $(this).closest('li').slideUp(200, function () {
     $(this).remove();
     say();
   });
 });
 $('#form').on('submit', function (olay) {
 olay.preventDefault();
 const metin = $('#yeni').val().trim();
 if (metin === '') {
 $('#uyari').slideDown(200).delay(1500).slideUp(200);
 return;
 }
 const satir = $('<li></li>');
 satir.append($('<span class="metin"></span>').text(metin));
 satir.append('<button type="button" class="sil">Sil</button>');
 satir.hide().appendTo('#liste').slideDown(200);
 $('#yeni').val('').focus();
 say();
 });
});

})();
}