//#region consts
const wheatText = document.getElementById("wheatCount")
const farmerText = document.getElementById("farmerCount")
const marketText = document.getElementById("marketCount")

const wheatBTN = document.getElementById("getWheat")
const farmerBTN = document.getElementById("employFarmer")
const marketBTN = document.getElementById("marketSell")

const wheatProduction = document.getElementById("wheatMeter")

const upgradesBTN = document.getElementById("upgrades")
const upgradeContainer = document.getElementById("upgradeContainer")

const header = document.querySelector("header")
const gameContainer = document.getElementById("gameContainer")

const nav = {
    Farm: document.getElementById("navFarm"),
    Mark: document.getElementById("navMark"),
    Upgs: document.getElementById("navUpgs"),
}

const sect = {
    Farm: document.getElementById("sectFarm"),
    Mark: document.getElementById("sectMark"),
    Upgs: document.getElementById("sectUpgs"),
}
//#endregion

//#region nav
nav.Farm.addEventListener(("click"), () => {
    sect.Mark.style.display = "none"
    sect.Upgs.style.display = "none"
    sect.Farm.style.display = "flex"
})

nav.Mark.addEventListener(("click"), () => {
    sect.Mark.style.display = "flex"
    sect.Upgs.style.display = "none"
    sect.Farm.style.display = "none"
})

nav.Upgs.addEventListener(("click"), () => {
    sect.Mark.style.display = "none"
    sect.Upgs.style.display = "flex"
    sect.Farm.style.display = "none"
})
//#endregion

upgradesBTN.addEventListener("click", () => {
    if (upgradeContainer.className.includes("hidden")) {
    upgradeContainer.classList.remove("hidden")
    renderUpgrades()
    } else {
        upgradeContainer.classList.add("hidden")
    }
    }
)

window.addEventListener("notEnoughWheat", (event) => {
    let currentUpgradeId = event.detail.id
    let currentUpgrade = upgrades.find((u) => u.id === currentUpgradeId)
    let currentUpgCard = document.getElementById(`upgrade-${currentUpgradeId}`);
    let currentUpgCost = currentUpgCard.lastElementChild
    currentUpgCost.textContent = "Not enough coins to purchase this upgrade!"
    setTimeout(() => (currentUpgCost.textContent = `Price: ${(currentUpgrade.baseCost * Math.pow(currentUpgrade.costMultiplier, currentUpgrade.level)).toFixed(0)} Coins`), 1000)
})
window.addEventListener("maxLevelReached", (event) => {
    let currentUpgradeId = event.detail.id
    let currentUpgrade = upgrades.find((u) => u.id === currentUpgradeId)
    let currentUpgCard = document.getElementById(`upgrade-${currentUpgradeId}`);
    let currentUpgCost = currentUpgCard.lastElementChild
    currentUpgCost.textContent = "Max Level Reached (for this upgrade - try another one!)"
    setTimeout(() => (currentUpgCost.textContent = `Price: ${(currentUpgrade.baseCost * Math.pow(currentUpgrade.costMultiplier, currentUpgrade.level)).toFixed(0)} Coins`), 1000)
})

function renderUpgrades() {
    if (upgrades) {

        upgradeContainer.innerHTML = ""

        for (let i = 0; i < upgrades.length; i++) {
            let currentUpgrade = upgrades.find((u) => u.id === i);

            if (!currentUpgrade) continue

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
}

window.updateUI = function() {
    wheatText.textContent = `You own ${wheat.toFixed(0)} wheat!`
    farmerText.textContent = `You have employed ${wheatFarmers} wheat farmer(s)! The next one costs ${wheatFarmerCost.toFixed(0)} coin(s) to hire.`
    wheatBTN.textContent = `+${Math.ceil(buttonStrength)}🌾`
    marketText.textContent = `You have ${coins.toFixed(2)} coins! Market Price: ${wheatPrice.toFixed(2)} coin per Wheat`
    marketBTN.textContent = `Sell ${wheat.toFixed(0)} Wheat for +${(wheat * wheatPrice).toFixed(2)}🪙`
    wheatProduction.textContent = `You make ${wheatIdleIncome} wheat per second.`
}


