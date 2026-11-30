const swiper = new Swiper('.swiper', {
    loop: true,
    slidesPerView: 4,
    spaceBetween: 20,

    pagination: {
        el: '.swiper-pagination',
    },

    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
});

const sections = document.querySelectorAll('section')

window.addEventListener('scroll', () => {

    const currentScroll = window.scrollY

    sections.forEach(item => {

        const currentOff = item.offsetTop - 250

        if (currentScroll >= currentOff) {
            const currentLink = document.querySelector('.link-active')
            const getAttr = item.getAttribute('id')

            if(currentLink) {
                currentLink.classList.remove('link-active')
            }

            const currentId = document.querySelector(`[href="#${getAttr}"]`)
            if(currentId) {
                currentId.classList.add('link-active')
            }
        }
    })
})