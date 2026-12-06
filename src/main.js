//#region VARS
window.wheat = 0
window.farmers = 0
window.idleIncome = 0
window.buttonStrength = 1

window.farmerCost = 1
window.baseCost = 1
window.costMult = 1.15
window.farmerProduction = 1
window.coins = 0
window.wheatPrice = 15
window.autoSell = false
//#endregion

wheatBTN.addEventListener(("click"), () => {
    if (farmerBTN.className.includes("hidden")) {
        farmerBTN.classList.remove("hidden")
    }
    if (farmerText.className.includes("hidden")) {
        farmerText.classList.remove("hidden")
    }

    wheat += buttonStrength

    updateUI()
})

farmerBTN.addEventListener(("click"), () => {
    if (wheat >= farmerCost) {
        wheat -= farmerCost
        farmers++

        idleIncome = farmers * farmerProduction
        farmerCost = (baseCost * Math.pow(costMult, farmers))

        updateUI()
    }
})

setInterval(() => {
    wheat += idleIncome / 10
    updateUI()
}, 100)