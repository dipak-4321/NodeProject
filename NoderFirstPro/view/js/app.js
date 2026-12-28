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
const toggleModel = () =>{
    const model = document.querySelector("#model")
    if(model.style.width === "0px"){
        model.style.width = "400px"
    }
    else{
        model.style.width = "0px"
    }
}