import { getStockData } from './fackStockAPI.js'
import { getStockDate_2 } from './fackStockAPI-2.js'

    const previousPrices = {
        Reliance: null,
        HDFC: null
    };

    const stock = [{
        name : 'HDFC Bank',
        symbol : 'HDFC',
        apiFunction: getStockDate_2,
        elementIds: {
                stock_name: "stock-name-1",
                name: "name-1",
                symbol: "symbol-1",
                price: "price-1",
                time: "time-1",
                icon: "price-icon-1"
            }
    },{
        name: "Reliance Industries",
        symbol: "Reliance",
        apiFunction: getStockData,
        elementIds: {
                stock_name: "stock-name",
                name: "name",
                symbol: "symbol",
                price: "price",
                time: "time",
                icon: "price-icon"
            }
    }]

    setInterval(function() {

        for( const item of stock) {
            const stockData = item.apiFunction()
            renderStock(stockData,item.elementIds, item.symbol)
        }
        
    }, 1500)

    function renderStock(stock,elementIds,symbol){
        const stockName = document.getElementById(elementIds.stock_name)
        const stockDisplayName = document.getElementById(elementIds.name)
        const stockDisplaySymbol = document.getElementById(elementIds.symbol)
        const stockDisplayPrice = document.getElementById(elementIds.price)
        const stockDisplaypriceIcon = document.getElementById(elementIds.icon)
        const stockDisplayTime = document.getElementById(elementIds.time)

        const { name, sym, price, time } = stock

        const prevPrice = previousPrices[symbol];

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

            previousPrices[symbol] = Number(price);

        
        }


