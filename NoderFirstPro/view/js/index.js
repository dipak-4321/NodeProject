const notify = new Notyf({
    position : {
        x : 'center',
        y : 'top'
    }
})

const login = async (e)=>{
    try{
        e.preventDefault()
        const elements = e.target.elements
        const payload = {
            email : elements.email.value,
            password : elements.password.value
        }
        const {data} = await axios.post('http://localhost:8080/login',payload)
        notify.success(data.message)
        setTimeout(()=>{
            location.href = 'app/dashboard.html'
        },2000)
    }
    catch(err){
        notify.error(err.response ? err.response.data.message : err.message)
    }
}