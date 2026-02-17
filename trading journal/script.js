const trades = []
const pair = document.getElementById('pair')
const direction = document.getElementById('direction') 
const risk = document.getElementById('risk')
const result = document.getElementById('result')
const session = document.getElementById('session')
const totalTrades = document.getElementById('totalTrades')
const addBtn = document.getElementById('addBtn')

const tradesContainer = document.getElementById("tradesContainer");


    function renderTrades() {

        tradesContainer.innerHTML = "";


        trades.forEach(trade => {
        
            const tradeDiv = document.createElement("div");
            tradeDiv.classList.add("trade-card");

            if(trade.result > 0) tradeDiv.classList.add("win");
            else tradeDiv.classList.add("loss");

            tradeDiv.innerHTML = `
            <strong>${trade.pair}</strong> - ${trade.direction} - R: ${trade.result} - ${trade.session}
            `;

            tradesContainer.appendChild(tradeDiv);
        });
    }

addBtn.addEventListener('click', function(event) {
    event.preventDefault();
    trades.push({pair: pair.value.trim(), direction: direction.value.trim(), risk: Number(risk.value.trim()),result: Number(result.value.trim()),session: session.value.trim()})
    totalTrades.textContent = trades.length


    renderTrades()
    
    pair.value = "";
    direction.value = "Buy";
    risk.value = "";
    result.value = "";
    session.value = "London";
    const wins = trades.filter(trade => trade.result > 0);
    const winRate = (wins.length / trades.length) * 100;
    document.getElementById("winRate").textContent = winRate.toFixed(1) + "%";

    const totalR = trades.reduce((sum, trade) => sum + trade.result, 0);

    document.getElementById("totalR").textContent = totalR.toFixed(1);


})
const showAll = document.getElementById('showAll')
const showWins = document.getElementById('showWins')
const showLosses = document.getElementById('showLosses')

showAll.addEventListener('click', function(){
    renderTrades()
})
showWins.addEventListener('click', function(){
    tradesContainer.innerHTML = "";

    const onlyWins = trades.filter(trade => trade.result > 0);

    onlyWins.forEach(onlyWin => {
        const tradeDiv = document.createElement("div");
        tradeDiv.classList.add("trade-card");

        if(onlyWin.result > 0) tradeDiv.classList.add("win");

        tradeDiv.innerHTML = `
            <strong>${onlyWin.pair}</strong> - ${onlyWin.direction} - R: ${onlyWin.result} - ${onlyWin.session}
        `;

        tradesContainer.appendChild(tradeDiv);
    });
});
showLosses.addEventListener('click', function(){
    tradesContainer.innerHTML = "";

    const onlyLosses = trades.filter(trade => trade.result <= 0);

    onlyLosses.forEach(onlyLoss => {
        const tradeDiv = document.createElement("div");
        tradeDiv.classList.add("trade-card");

        if(onlyLoss.result <= 0) tradeDiv.classList.add("loss");

        tradeDiv.innerHTML = `
            <strong>${onlyLoss.pair}</strong> - ${onlyLoss.direction} - R: ${onlyLoss.result} - ${onlyLoss.session}
        `;

        tradesContainer.appendChild(tradeDiv);
    });
})