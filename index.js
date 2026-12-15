import { getStockData } from './fackStockAPI.js'
import { getStockDate_2 } from './fackStockAPI-2.js'

// setInterval(function(){
//     const stockData2 = getStockDate_2()
//     renderStockData_2(stockData2,)
    
// }, 1500)


// setInterval(function() {
//     const stockData = getStockData()
//     renderStockData(stockData, {
//         stock_name : "stock-name",
//         name : "name",
//         symbol : "symbol",
//         price : "price",
//         time  : "time",
//         icon : price-icon
//     })

// }, 1500)

// let prevPrice = null

// function renderStockData(stockData) {
//     const stockName = document.getElementById("stock-name")
//     const stockDisplayName = document.getElementById('name')
//     const stockDisplaySymbol = document.getElementById('symbol')
//     const stockDisplayPrice = document.getElementById('price')
//     const stockDisplaypriceIcon = document.getElementById('price-icon')
//     const stockDisplayTime = document.getElementById('time')
//     const { name, sym, price, time } = stockData

//     let priceDirection = null; //0

//     if (prevPrice !== null) {
//         if (Number(price) > prevPrice) {
//             priceDirection = "/svg/green.svg";
//         } 
//         else if (Number(price) < prevPrice) {
//             priceDirection = "/svg/red.svg";
//         }
//     }

//     stockDisplaypriceIcon.innerHTML = "";

//     if (priceDirection !== null) {
//         const priceIconElement = document.createElement("img");

//         priceIconElement.src = priceDirection;
//         priceIconElement.alt = "Price direction icon";

//         stockDisplaypriceIcon.appendChild(priceIconElement);
//     }
//     stockName.innerText = name
//     stockDisplayName.innerText = name
//     stockDisplaySymbol.innerText = sym
//     stockDisplayPrice.innerText = price 
//     stockDisplayTime.innerText = time

//     prevPrice = Number(price)
// }

// let oldPrice = null

// function renderStockData_2(stockData2){
//     const stockName = document.getElementById("stock-name-1")
//     const stockDisplayName_2 = document.getElementById('name-1')
//     const stockDisplaySymbol_2 = document.getElementById('symbol-1')
//     const stockDisplayPrice_2 = document.getElementById('price-1')
//     const stockDisplaypriceIcon_2 = document.getElementById('price-icon-1')
//     const stockDisplayTime_2 = document.getElementById('time-1')
//     const {name, sym, price, time} = stockData2

//     let priceDirection = null

//     if (oldPrice!==null){
//         if(Number(price) > oldPrice){
//             priceDirection = "/svg/green.svg"
//         }
//         else if(Number(price) < oldPrice){
//             priceDirection = "/svg/red.svg"
//         }
//     }

//     stockDisplaypriceIcon_2.innerHTML =""
//     if(priceDirection !== null){

//         const priceIconElement = document.createElement('img')

//         priceIconElement.src = priceDirection
//         priceIconElement.alt = "Icon"
//         stockDisplaypriceIcon_2.appendChild(priceIconElement)
//     }

    
//     stockName.innerText = name
//     stockDisplayName_2.innerText = name
//     stockDisplaySymbol_2.innerText = sym
//     stockDisplayPrice_2.innerText = price
//     stockDisplayTime_2.innerText= time
//     oldPrice = Number(price)
// }

    setInterval(function() {
        const stockData = getStockData()
        renderStock(stockData, {
            stock_name : "stock-name",
            name : "name",
            symbol : "symbol",
            price : "price",
            time  : "time",
            icon : "price-icon"
        })

    }, 1500)

    setInterval(function() {
        const stockData = getStockDate_2()
        renderStock(stockData, {
            stock_name : "stock-name-1",
            name : "name-1",
            symbol : "symbol-1",
            price : "price-1",
            time  : "time-1",
            icon : "price-icon-1"
        })

    }, 1500)

    const previousPrices = {
        Reliance: null,
        HDFC: null
    };

    function renderStock(stock,elementIds){
        const stockName = document.getElementById(elementIds.stock_name)
        const stockDisplayName = document.getElementById(elementIds.name)
        const stockDisplaySymbol = document.getElementById(elementIds.symbol)
        const stockDisplayPrice = document.getElementById(elementIds.price)
        const stockDisplaypriceIcon = document.getElementById(elementIds.icon)
        const stockDisplayTime = document.getElementById(elementIds.time)

        const { name, sym, price, time } = stock

        const prevPrice = previousPrices[stock.sym];

        let priceDirection = null; //0

        if (prevPrice != null) {
            if (Number(price) > prevPrice) {
                priceDirection = "/svg/green.svg";
            } 
            else if (Number(price) < prevPrice) {
                priceDirection = "/svg/red.svg";
            }
        }

        stockDisplaypriceIcon.innerHTML = "";

        if (priceDirection !== null) {
            const priceIconElement = document.createElement("img");

            priceIconElement.src = priceDirection;
            priceIconElement.alt = "Price direction icon";

            stockDisplaypriceIcon.appendChild(priceIconElement);
        }
        stockName.innerText = name
        stockDisplayName.innerText = name
        stockDisplaySymbol.innerText = sym
        stockDisplayPrice.innerText = price 
        stockDisplayTime.innerText = time

        previousPrices[stock.sym] = Number(price);

        
    }


