// HAMBURGER MENU
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', () => {
    nav.classList.toggle('active');
});


// HEADER HIDE ON SCROLL
const header = document.querySelector('.header');

let lastScroll = 0;

window.addEventListener('scroll', () => {

    let currentScroll = window.pageYOffset;

    // SCROLL KE BAWAH
    if(currentScroll > lastScroll){
        header.classList.add('hide');
    }

    // SCROLL KE ATAS
    else{
        header.classList.remove('hide');
    }

    lastScroll = currentScroll;

});

const karirHeader = document.querySelector(".karir-box-header");
const karirBody = document.querySelector(".karir-body");
const karirIcon = document.querySelector(".karir-box-header i");

// DEFAULT
karirBody.style.display = "block";

// CLICK
karirHeader.addEventListener("click", () => {

    // TOGGLE
    if(karirBody.style.display === "none"){

        karirBody.style.display = "block";

        // ICON UP
        karirIcon.classList.remove("fa-caret-down");
        karirIcon.classList.add("fa-caret-up");

    }else{

        karirBody.style.display = "none";

        // ICON DOWN
        karirIcon.classList.remove("fa-caret-up");
        karirIcon.classList.add("fa-caret-down");

    }

});

/* SMOOTH REVEAL */
const reveals = document.querySelectorAll(
'.menu-card, .promo-card, .outlet-box, .outlet-card, .profile-box, .karir-box'
);

window.addEventListener('scroll', () => {

    reveals.forEach((item) => {

        const windowHeight = window.innerHeight;
        const revealTop = item.getBoundingClientRect().top;

        if(revealTop < windowHeight - 100){

            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';

        }

    });

});

/* DEFAULT */
reveals.forEach((item) => {

    item.style.opacity = '0';
    item.style.transform = 'translateY(50px)';
    item.style.transition = 'all 0.8s ease';

});