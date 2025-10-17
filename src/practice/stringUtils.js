export function Capitalize(str){
    if(!str) return ""
    else{
        return str.charAt(0).toUpperCase() + str.slice(1)
    }
}

export function Reverse(str){
    return str.split('').reverse().join('')
}