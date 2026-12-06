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
window.autoSell = false
window.minPrice = 0.25
window.maxPrice = 5
window.marketInt = 10000
//#endregion

wheatBTN.addEventListener(("click"), () => {
    header.classList.add("fadeout")

    if (farmerBTN.className.includes("hidden")) {
        farmerBTN.classList.remove("hidden")
        farmerBTN.classList.add("fadeIn")
    }
    if (farmerText.className.includes("hidden")) {
        farmerText.classList.remove("hidden")
        farmerText.classList.add("fadeIn")
    }
    if (marketText.className.includes("hidden")) {
        marketText.classList.remove("hidden")
        marketText.classList.add("fadeIn")
    }
    if (marketBTN.className.includes("hidden")) {
        marketBTN.classList.remove("hidden")
        marketBTN.classList.add("fadeIn")
    }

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