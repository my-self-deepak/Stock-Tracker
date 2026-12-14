import { getStockData } from './fackStockAPI.js'
import { getStockDate_2 } from './fackStockAPI-2.js'

setInterval(function(){
    const stockData2 = getStockDate_2()
    renderStockData_2(stockData2)
    
}, 1500)


setInterval(function() {
    const stockData = getStockData()
    renderStockData(stockData)

}, 1500)

let prevPrice = null

function renderStockData(stockData) {
    const stockName = document.getElementById("stock-name")
    const stockDisplayName = document.getElementById('name')
    const stockDisplaySymbol = document.getElementById('symbol')
    const stockDisplayPrice = document.getElementById('price')
    const stockDisplaypriceIcon = document.getElementById('price-icon')
    const stockDisplayTime = document.getElementById('time')
    const { name, sym, price, time } = stockData

    let priceDirection = price > prevPrice ? "/svg/green.svg" : 
                         price < prevPrice ? "/svg/red.svg": null

    
    const priceIconElement = document.createElement('img')

    priceIconElement.src = priceDirection
    priceIconElement.alt = 'Price direction icon'
    stockDisplaypriceIcon.innerHTML = ''

    stockDisplaypriceIcon.appendChild(priceIconElement)
    stockName.innerText = name
    stockDisplayName.innerText = name
    stockDisplaySymbol.innerText = sym
    stockDisplayPrice.innerText = price 
    stockDisplayTime.innerText = time

    prevPrice = price
}

let oldPrice = null

function renderStockData_2(stockData2){
    const stockName = document.getElementById("stock-name-1")
    const stockDisplayName_2 = document.getElementById('name-1')
    const stockDisplaySymbol_2 = document.getElementById('symbol-1')
    const stockDisplayPrice_2 = document.getElementById('price-1')
    const stockDisplaypriceIcon_2 = document.getElementById('price-icon-1')
    const stockDisplayTime_2 = document.getElementById('time-1')
    const {name, sym, price, time} = stockData2
    let priceDirection = price > oldPrice ? "/svg/green.svg" : 
                         price < oldPrice ? "/svg/red.svg": null

    const priceIconElement = document.createElement('img')

    priceIconElement.src = priceDirection
    priceIconElement.alt = "Icon"
    stockDisplaypriceIcon_2.innerHTML =""
    stockDisplaypriceIcon_2.appendChild(priceIconElement)

    stockName.innerHTML = name
    stockDisplayName_2.innerHTML = name
    stockDisplaySymbol_2.innerHTML = sym
    stockDisplayPrice_2.innerHTML = price
    stockDisplayTime_2.innerHTML= time
    oldPrice = price
}