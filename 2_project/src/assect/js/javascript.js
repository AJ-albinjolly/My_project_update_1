const menu_open = document.querySelector('.menuclick_2')
const menu_close = document.querySelector('.menuclick_1')
const menu_nav = document.querySelector('.header-nav')
const head_nav_none = document.querySelector('.disnone')

menu_open.addEventListener("click", () => {
    menu_nav.classList.add('header_nav_open')
    head_nav_none.classList.add('heeader_navver_none')
})

menu_close.addEventListener("click", () => {
    menu_nav.classList.remove('header_nav_open')
    head_nav_none.classList.remove('heeader_navver_none')
})
