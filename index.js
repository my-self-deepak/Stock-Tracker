import { getStockData } from '/fackStockAPI.js'


setInterval(function() {
    const stockData = getStockData()
    renderStockData(stockData)

}, 1500)

function renderStockData(stockData) {
    const stockDisplayName = document.getElementById('name')
    const stockDisplaySymbol = document.getElementById('symbol')
    const stockDisplayPrice = document.getElementById('price')
    const stockDisplaypriceIcon = document.getElementById('price-icon')
    const stockDisplayTime = document.getElementById('time')

    const { name, sym, price, time } = stockData
    stockDisplayName.innerText = name
    stockDisplaySymbol.innerText = sym
    stockDisplayPrice.innerText = price 
    stockDisplayTime.innerText = time
}