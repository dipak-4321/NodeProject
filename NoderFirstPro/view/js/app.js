const toggleMenu = ()=>{
    const menu = document.getElementById('menu')
    const section = document.querySelector('section')
    const menuwidth = menu.style.width
    if(menuwidth === '0px'){
        menu.style.width = "250px"
        section.style.marginLeft = "250px"
    }
    else{
        menu.style.width = "0px"
        section.style.marginLeft = "0px"
    }
}