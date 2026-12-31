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
        console.log(response)
        setTimeout(()=>{
            console.log(response.data)
        },2000)
    }
    catch(err){
        console.log(err.response.data)
    }
}
