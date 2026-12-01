const swiper = new Swiper('.swiper', {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 20,

    pagination: {
        el: '.swiper-pagination',
    },

    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },

    breakpoints: {
        768: {
            slidesPerView: 2,
            spaceBetween: 30,
        },
        1024: {
            slidesPerView: 3,
            spaceBetween: 40,
        },
        1280: {
            slidesPerView: 4,
            spaceBetween: 40,
        }
    },
});

var typed = new Typed('.home-title span', {
    strings: ['швидко', 'зручно', 'без черг'],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
});

const sections = document.querySelectorAll('section')

window.addEventListener('scroll', activeLink)

function activeLink() {
    const currentScroll = window.scrollY

    sections.forEach(item => {

        const currentOff = item.offsetTop - 250

        if (currentScroll >= currentOff) {
            const currentLink = document.querySelector('.link-active')
            const getAttr = item.getAttribute('id')

            if (currentLink) {
                currentLink.classList.remove('link-active')
            }

            const currentId = document.querySelector(`[href="#${getAttr}"]`)
            if (currentId) {
                currentId.classList.add('link-active')
            }
        }
    })
}