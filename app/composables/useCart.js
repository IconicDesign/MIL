export default function () {
    const cart = useState('cart', () => [])
    const sum = useState('sum', () => 0)

    const itemsToCashOut = useState('itemsToCashOut',()=>[])
    const checkCart = () => {
        const savedCart = localStorage.getItem('cart')
        if (savedCart) {
            cart.value = JSON.parse(savedCart)
        }
    }
    
    const removeFromCart = (id) => {
         cart.value = cart.value.filter(item => item.Uid !== id)
    }
    const _changeQty = (id,qty) => {
       console.log(id)
       var temptQty = cart.value[id-1].quantity + qty
        cart.value[id-1].quantity=temptQty
    }
    const total = () => {
        let total =0
        itemsToCashOut.value=[]
        cart.value.forEach(e=>{
            if(e.checked==true){
                console.log(e.price)
                total  += parseInt(e.price * e.quantity)
                itemsToCashOut.value.push({name:e.name,price:e.price,qty:e.quantity,imgPath:e.picPath})  
            }
        })
        sum.value=total
        return total
    }
    const _checkedBook = (status,id )=> {
        console.log('on changed click')
        console.log('id ' + id)
        console.log('status current ' + cart.value[id].checked)
        // console.log('Status '+ status)
        var temptStatus = ''
        if(status==false)temptStatus=true
        if(status==true)temptStatus=false
        cart.value[id].checked=temptStatus

    }
    const clearCart = () => {
        cart.value = []
    }
    const addToCart = (product) => {
        console.log('I click add to cart')
        const existing = cart.value.find(item => item.Uid === product.Uid)
        if (existing) {
            existing.quantity += 1
        } else {
            cart.value.push({ ...product, quantity: 1, checked:false })
        }
    }
    watch(cart, (newCart) => {
        localStorage.setItem('cart', JSON.stringify(newCart))
    }, { deep: true })
    return {
        checkCart,
        cart,
        removeFromCart,
        _changeQty,
        total,
        _checkedBook,
        clearCart,
        addToCart,
        itemsToCashOut,
        sum

    }
}