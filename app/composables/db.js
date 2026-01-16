export default function () {
    const loginStatus = () =>{
        const loginStatusVal =null
     const login = (localStorage.getItem('login'))
        if (login){
            return localStorage.getItem('login')  === 'true'
        } else{
            localStorage.setItem('login',false)
        }
    }
    return {
       loginStatus
    }
}