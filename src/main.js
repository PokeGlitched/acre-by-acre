//#region VARS
window.wheat = 0
window.wheatFarmers = 0
window.wheatIdleIncome = 0
window.buttonStrength = 1

window.wheatFarmerCost = 1
window.baseCost = 1
window.costMult = 1.15
window.wheatFarmerProduction = 1

window.coins = 0
window.wheatPrice = 1
window.minPrice = 0.25
window.maxPrice = 5
window.marketInt = 10000

window.rebirthPoints = 0
window.rebirthCounts = 0
window.winterWheatGoal = window.plotGrowth[3].full

window.rebirthMult = 1

window.permanentFarmerLevel = 0
window.permanentFarmerCost = 3
//#endregion

wheatBTN.addEventListener(("click"), () => {
    header.classList.add("fadeout")
    wheat += buttonStrength
    window.winterSurvived = window.winterCheck()
    updateUI()
})

farmerBTN.addEventListener(("click"), () => {
    if (coins >= wheatFarmerCost) {
        coins -= wheatFarmerCost
        wheatFarmers++

        wheatIdleIncome = wheatFarmers * wheatFarmerProduction
        wheatFarmerCost = (baseCost * Math.pow(costMult, wheatFarmers))

        updateUI()
    }
})

setInterval(() => {
    wheat += wheatIdleIncome / 10
    window.winterSurvived = window.winterCheck()
    updateUI()
}, 100)

function updateMarket() {
    let roll = Math.random()
    let change

    if (roll < 0.50) {
        change = 0.01 + Math.random() * 0.04
    } else if (roll < 0.80) {
        change = 0.05 + Math.random() * 0.05
    } else if (roll < 0.95) {
        change = 0.10 + Math.random() * 0.10
    } else {
        change = 0.20 + Math.random() * 0.20
    }

    let markDirection

    if (Math.random() < 0.5) {
        markDirection = -1
    } else {
        markDirection = 1
    }

    wheatPrice *= (1 + change * markDirection)

    wheatPrice = Math.max(minPrice, (Math.min(maxPrice, wheatPrice)))
}

setInterval(() => {
    updateMarket()
    updateUI()
}, marketInt)

marketBTN.addEventListener(("click"), () => {
        coins += wheat * wheatPrice
        wheat -= wheat
        updateUI()
    }
)

window.rebirth = function () {
    if (window.winterSurvived) {
        function fibonacciRecursive(n) {
        if (n < 2) {
            return n;
        }
        return fibonacciRecursive(n - 1) + fibonacciRecursive(n - 2);
        }

        window.rebirthPoints += fibonacciRecursive(rebirthCounts + 4)
        rebirthCounts += 1

        window.wheat = 0
        window.wheatFarmers = 0
        window.wheatIdleIncome = 0
        window.buttonStrength = 1

        window.wheatFarmerCost = 1
        window.baseCost = 1
        window.costMult = 1.15
        window.wheatFarmerProduction = 1

        window.coins = 0
        window.wheatPrice = 1
        window.minPrice = 0.25
        window.maxPrice = 5
    
        window.winterSurvived = false

        window.rebirthMult *= 10
        updateUI()
    }
}

rebirthBTN.addEventListener(("click"), () => {
    window.rebirth()
})