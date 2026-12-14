# Stock Tracker 📈

A simple and responsive Stock Tracker dashboard built using **HTML, CSS, and JavaScript**. This project displays stock information and simulates automatic price updates using JavaScript.

## 📌 About the Project

Stock Tracker is a beginner-friendly JavaScript project created to understand how dynamic data can be displayed and updated on a web page.

The dashboard displays two stocks:

- Reliance Industries
- HDFC Bank

It generates simulated stock prices and updates the dashboard automatically every 1.5 seconds. Green and red indicators show whether the price has increased or decreased compared to the previous update.

**Note:** This project currently uses simulated data. It is not connected to a real stock market API.

## ✨ Features

- Displays two stock cards.
- Shows stock name and symbol.
- Generates simulated stock prices.
- Automatically updates prices every 1.5 seconds.
- Displays the latest update time.
- Shows green and red SVG indicators for price movements.
- Responsive dashboard layout.
- Hover effects on stock cards.

## 🛠️ Technologies Used

- **HTML5** – Structure of the dashboard.
- **CSS3** – Styling, layout, hover effects, and responsive design.
- **JavaScript (ES6 Modules)** – Dynamic data handling and DOM manipulation.
- **SVG** – Stock price direction indicators.

## 📂 Project Structure

```text
Stock-Tracker/
│
├── index.html
├── style.css
├── index.js
│
├── fackStockAPI.js
├── fackStockAPI-2.js
│
└── public/
    └── svg/
        ├── green.svg
        └── red.svg
```

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/stock-tracker.git
```

### 2. Navigate to the Project Folder

```bash
cd stock-tracker
```

### 3. Open the Project

Open the project folder in Visual Studio Code.

### 4. Run the Application

Use the **Live Server** extension in VS Code to open `index.html` in your browser.

Make sure the JavaScript modules and SVG files are available at their expected paths.

## ⚙️ How It Works

The project uses JavaScript functions to generate simulated stock data.

### Simulated Stock Data

The two API files return sample stock information, including:

- Stock name
- Stock symbol
- Randomly generated price
- Current time

### Automatic Updates

The `setInterval()` function runs every 1,500 milliseconds (1.5 seconds) to generate new stock data and update the dashboard.

### Price Movement Indicators

The application compares the current stock price with the previous price.

- 🟢 Green indicator – Price increased.
- 🔴 Red indicator – Price decreased.
- No indicator – Price remained unchanged.

## 🔮 Future Improvements

Some features planned for future versions:

- Integrate a real stock market API.
- Display actual stock market prices.
- Add stock search functionality.
- Add interactive stock price charts.
- Create a watchlist for favourite stocks.
- Improve dashboard functionality and user experience.

## 🎯 Project Purpose

This project was developed as a practical learning exercise to improve JavaScript skills, especially:

- JavaScript modules and imports.
- Functions and return values.
- `setInterval()` and automatic updates.
- DOM manipulation.
- Working with dynamic data.
- Conditional statements.
- Updating HTML elements using JavaScript.

## 👨‍💻 Author

**Deepak Sharma**

---

⭐ If you find this project useful, consider giving it a star!
