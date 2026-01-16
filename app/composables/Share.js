export default function(){
    const searchWord = useState('searchWord',()=>'')
    const searching = (key) =>{
        searchWord.value =key
    }
    return {
        searchWord,
        searching,
    }
}