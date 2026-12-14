export function getStockData() {
    return {
        name : 'Reliance Industries',
        sym : 'QTA',
        price : (Math.random()*3).toFixed(2),
        time : new Date().toLocaleTimeString()
    }    
}