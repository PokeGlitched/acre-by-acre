window.formatNumber = function(number) {
    return Math.floor(number).toLocaleString("en-US")
}

//#region consts
const wheatText = document.getElementById("wheatCount")
const farmerText = document.getElementById("farmerCount")
const marketText = document.getElementById("marketCount")

const wheatBTN = document.getElementById("getWheat")
const farmerBTN = document.getElementById("employFarmer")
const marketBTN = document.getElementById("marketSell")

const rebirthBTN = document.getElementById("winterRebirth")
rebirthBTN.disabled = true

const wheatProduction = document.getElementById("wheatMeter")

const upgradesBTN = document.getElementById("upgrades")
const upgradeContainer = document.getElementById("upgradeContainer")

const header = document.querySelector("header")
const gameContainer = document.getElementById("gameContainer")

const prevUpgrade = document.getElementById("prevUpg")
const nextUpgrade = document.getElementById("nextUpg")

const nav = {
    Farm: document.getElementById("navFarm"),
    Mark: document.getElementById("navMark"),
    Upgs: document.getElementById("navUpgs"),
    Wntr: document.getElementById("navWntr"),
}

const sect = {
    Farm: document.getElementById("sectFarm"),
    Mark: document.getElementById("sectMark"),
    Upgs: document.getElementById("sectUpgs"),
    Wntr: document.getElementById("sectWntr"),
}
//#endregion

//#region nav

sect.Mark.style.display = "none"
sect.Upgs.style.display = "none"
sect.Farm.style.display = "flex"
sect.Wntr.style.display = "none"

nav.Farm.addEventListener(("click"), () => {
    sect.Mark.style.display = "none"
    sect.Upgs.style.display = "none"
    sect.Farm.style.display = "flex"
    sect.Wntr.style.display = "none"
})

nav.Mark.addEventListener(("click"), () => {
    sect.Mark.style.display = "flex"
    sect.Upgs.style.display = "none"
    sect.Farm.style.display = "none"
    sect.Wntr.style.display = "none"
})

nav.Upgs.addEventListener(("click"), () => {
    sect.Mark.style.display = "none"
    sect.Upgs.style.display = "flex"
    sect.Farm.style.display = "none"
    sect.Wntr.style.display = "none"

    renderUpgrades()
})

nav.Wntr.addEventListener(("click"), () => {
    sect.Mark.style.display = "none"
    sect.Upgs.style.display = "none"
    sect.Farm.style.display = "none"
    sect.Wntr.style.display = "flex"
})
//#endregion

//#region buttonErrors
window.addEventListener("notEnoughWheat", (event) => {
    let currentUpgradeId = event.detail.id
    let currentUpgrade = upgrades.find((u) => u.id === currentUpgradeId)
    let currentUpgCard = document.getElementById(`upgrade-${currentUpgradeId}`);
    if (currentUpgCard != null) {
        let currentUpgCost = currentUpgCard.lastElementChild
        currentUpgCost.textContent = "Not enough coins to purchase this upgrade!"
        setTimeout(() => (currentUpgCost.textContent = `Price: ${(currentUpgrade.baseCost * Math.pow(currentUpgrade.costMultiplier, currentUpgrade.level)).toFixed(0)} Coins`), 1000)
    }
})
window.addEventListener("maxLevelReached", (event) => {
    let currentUpgradeId = event.detail.id
    let currentUpgrade = upgrades.find((u) => u.id === currentUpgradeId)
    let currentUpgCard = document.getElementById(`upgrade-${currentUpgradeId}`);
    if (currentUpgCard != null) {
        let currentUpgCost = currentUpgCard.lastElementChild
        currentUpgCost.textContent = "Max Level Reached (for this upgrade - try another one!)"
        setTimeout(() => (currentUpgCost.textContent = `Price: ${(currentUpgrade.baseCost * Math.pow(currentUpgrade.costMultiplier, currentUpgrade.level)).toFixed(0)} Coins`), 1000)
    }
})
//#endregion

//#region upgrades
let currentUpgIndex = 0

function renderUpgrades() {
    if (upgrades) {
        upgradeContainer.innerHTML = ""

        if (!upgrades[currentUpgIndex]) currentUpgIndex = 0

        let currentUpgrade = upgrades[currentUpgIndex];

        let currentUpgCard = document.createElement("div")
        currentUpgCard.classList.add("upgrade")
        currentUpgCard.id = `upgrade-${currentUpgrade.id}`

        let currentUpgName = document.createElement("p")
        currentUpgName.textContent = `${currentUpgrade.name}`
        currentUpgCard.appendChild(currentUpgName)

        let currentUpgDesc = document.createElement("p")
        currentUpgDesc.textContent = `${currentUpgrade.description}`
        currentUpgCard.appendChild(currentUpgDesc)

        let currentUpgLevel = document.createElement("p")
        currentUpgLevel.textContent = `Level / Max: ${currentUpgrade.level} / ${currentUpgrade.maxLevel}`
        currentUpgCard.appendChild(currentUpgLevel)

        let currentUpgCost = document.createElement("button")
        currentUpgCost.textContent = `Price: ${(currentUpgrade.baseCost * Math.pow(currentUpgrade.costMultiplier, currentUpgrade.level)).toFixed(0)} Coins`
        currentUpgCard.appendChild(currentUpgCost)

        currentUpgCost.addEventListener(("click"), () => {
            purchaseUpgrade(currentUpgrade.id)
        })

        upgradeContainer.appendChild(currentUpgCard)
    }
}

prevUpgrade.addEventListener(("click"), () => {
    if (currentUpgIndex === 0) currentUpgIndex = upgrades.length - 1
    else currentUpgIndex -= 1
    renderUpgrades()
})

nextUpgrade.addEventListener(("click"), () => {
    if (currentUpgIndex === upgrades.length - 1) currentUpgIndex = 0
    else currentUpgIndex += 1
    renderUpgrades()
})
//#endregion

//#region farmstuff

const farmPlots = document.querySelectorAll(".plot")
const farmWheat = document.querySelectorAll(".wheat")

window.plotGrowth = {
    0: {
        growing: 1 * window.rebirthMult,
        full: 100 * window.rebirthMult
    },
    1: {
        growing: 101 * window.rebirthMult,
        full: 1000 * window.rebirthMult,
    },
    2: {
        growing: 1001 * window.rebirthMult,
        full: 10000 * window.rebirthMult,
    },
    3: {
        growing: 10001 * window.rebirthMult,
        full: 100000 * window.rebirthMult
    }
}

window.updateFarmVisual = function() {
    for (let i = 0; i < farmWheat.length; i++) {
        farmPlots[i].classList.remove("empty", "growing", "full")
        
        if (window.wheat >= plotGrowth[i].full) {
            farmPlots[i].classList.add("full")
        } else if (window.wheat >= plotGrowth[i].growing) {
            farmPlots[i].classList.add("growing")
        } else {
            farmPlots[i].classList.add("empty")
        }
    }
}

window.updateFarmVisual()

window.winterCheck = function() {
    return Object.values(plotGrowth).every((plot) => {
        return window.wheat >= plot.full
    })
}

window.winterSurvived = false

//#endregion

window.updateUI = function() {
    wheatText.textContent = `You own ${wheat.toFixed(0)} wheat!`
    farmerText.textContent = `You have employed ${wheatFarmers} wheat farmer(s)! The next one costs ${wheatFarmerCost.toFixed(0)} coin(s) to hire.`
    wheatBTN.textContent = `+${Math.ceil(buttonStrength)}🌾`
    marketText.textContent = `You have ${coins.toFixed(2)} coins! Market Price: ${wheatPrice.toFixed(2)} coin per Wheat`
    marketBTN.textContent = `Sell ${wheat.toFixed(0)} Wheat for +${(wheat * wheatPrice).toFixed(2)}🪙`
    wheatProduction.textContent = `You make ${wheatIdleIncome} wheat per second.`
    updateFarmVisual()
    if (window.winterSurvived) {
        rebirthBTN.disabled = false
    } else
        rebirthBTN.disabled = true
}

