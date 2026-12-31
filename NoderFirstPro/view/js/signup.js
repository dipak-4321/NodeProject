let notify = new Notyf({
    position : {
        x : 'center',
        y : 'top'
    }
})

const formSubmit = async (event)=>{
    try{
        event.preventDefault()
        const elements = event.target.elements
        const payload = {
            fullname : elements.fullname.value,
            email : elements.email.value,
            password : elements.password.value,
            number : elements.password.value
        }
        console.log(payload)
        const response = await axios.post('http://localhost:8080/signup',payload)
        console.log(response.data.message)
        notify.success(response.data.message)
        setTimeout(()=>{
            location.href = 'index.html'
        },2000)
    }
    catch(err){
        notify.error(err.response ? err.response.data.message : err.message)
    }
}
