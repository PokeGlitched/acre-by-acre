const wheatText = document.getElementById("wheatCount")
const farmerText = document.getElementById("farmerCount")


const wheatBTN = document.getElementById("getWheat")
const farmerBTN = document.getElementById("employFarmer")


let wheat = 0
let farmers = 0
let idleIncome = 0
let buttonStrength = 1

let farmerCost = 1
let baseCost = 1
let costMult = 1.15
let farmerProduction = 1

wheatBTN.addEventListener(("click"), () => {
    if (farmerBTN.className.includes("hidden")) {
        farmerBTN.classList.remove("hidden")
    }
    if (farmerText.className.includes("hidden")) {
        farmerText.classList.remove("hidden")
    }

    wheat += buttonStrength

    wheatText.textContent = `You own ${wheat} wheat!`
})

farmerBTN.addEventListener(("click"), () => {
    if (wheat >= farmerCost) {
        wheat -= farmerCost
        farmers++

        idleIncome = farmers * farmerProduction
        farmerCost = (baseCost * Math.pow(costMult, farmers))

        farmerText.textContent = `You have employed ${farmers} farmer(s)! They make ${idleIncome} per second.`
    }
})

setInterval(() => {
    wheat += idleIncome / 10
    wheatText.textContent = `You own ${wheat} wheat!`
}, 100)