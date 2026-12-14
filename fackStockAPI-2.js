export function getStockDate_2(){
    return {
        name : 'HDFC Bank',
        sym : 'HDFC',
        price : (Math.random()*10).toFixed(2),
        time : new Date().toLocaleTimeString()
    }
}
