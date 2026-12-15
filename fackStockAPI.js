export function getStockData() {
    return {
        name : 'Reliance Industries',
        sym : 'Reliance',
        price : (Math.random()*3).toFixed(2),
        time : new Date().toLocaleTimeString()
    }    
}