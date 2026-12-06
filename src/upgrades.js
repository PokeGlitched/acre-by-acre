class Upgrade {
    constructor(id, name, description, baseCost, level, costMultiplier, maxLevel, target, effectType, effectValue) {
        this.id = id
        this.name = name
        this.description = description
        this.baseCost = baseCost    
        this.level = level
        this.costMultiplier = costMultiplier
        this.maxLevel = maxLevel
        this.target = target
        this.effect = {
            type: effectType,
            value: effectValue
        }
    }
}

window.upgrades = [
    //#region INCREASE FARMER PRODUCTION
    increaseFarmerProduction = new Upgrade(
        0, // id
        "Juice Up Your Farmers", // name
        "Give our farmers a little boon to make them work a little harder!", // desc
        100, // base Cost
        0, // level
        1.5, // costMult
        5, // maxLevel
        "wheatFarmerProduction", // target
        "multiply", // effectType
        2 // effectValue
        ),
    //#endregion

    //#region INCREASE FARMER PRODUCTION
    increaseClickProduction = new Upgrade(
        1, // id
        "Bigger Sickle", // name
        "Purchase a bigger and better sickle to cut down more wheat with each click!", // desc
        50, // base Cost
        0, // level
        2.5, // costMult
        10, // maxLevel
        "buttonStrength", // target
        "power", // effectType
        1.5 // effectValue
        ),
    //#endregion

    //#region INCREASE COIN MIN
    decreaseInflation = new Upgrade(
        2, // id
        "Decrease Coinflation", // name
        "Use the powers of wheat to stop inflation, and increase the minimum coin value!", // desc
        5000, // base Cost
        0, // level
        100, // costMult
        1, // maxLevel
        "minPrice", // target
        "add", // effectType
        0.25 // effectValue
        ),
    //#endregion

    //#region INCREASE COIN MAX
    doggy = new Upgrade(
        3, // id
        "Hire A Dog!", // name
        "Nature's vaccum cleaner will eat competitors wheat to make your wheat the only one remaining!", // desc
        5000, // base Cost
        0, // level
        2, // costMult
        5, // maxLevel
        "maxPrice", // target
        "add", // effectType
        5 // effectValue
        ),
    //#endregion
]

function applyUpgrade(id) {
    let currentUpgrade = upgrades.find((u) => u.id === id);

    if (currentUpgrade.effect.type === "multiply") {
        window[currentUpgrade.target] *= currentUpgrade.effect.value
    } else if (currentUpgrade.effect.type === "add") {
        window[currentUpgrade.target] += currentUpgrade.effect.value
    } else if (currentUpgrade.effect.type === "power") {
        if (window[currentUpgrade.target] === 1 || window[currentUpgrade.target] === 0) {
            window[currentUpgrade.target] = currentUpgrade.effect.value
        } else {
        window[currentUpgrade.target] = Math.pow(window[currentUpgrade.target], currentUpgrade.effect.value)
        }
    }
}

function purchaseUpgrade(id) {
    let currentUpgrade = upgrades.find((u) => u.id === id);

    if (currentUpgrade == undefined) {
        console.log("UPGRADE ERROR: ID DOES NOT EXIST")
        return
    }

    let currentCost = currentUpgrade.baseCost * Math.pow(currentUpgrade.costMultiplier, currentUpgrade.level)

    if (coins >= currentCost && (currentUpgrade.maxLevel === null || currentUpgrade.level < currentUpgrade.maxLevel)) {
        coins -= currentCost
        currentUpgrade.level += 1
        applyUpgrade(id)
        wheatIdleIncome = wheatFarmerProduction * wheatFarmers
        updateUI()
        renderUpgrades()
    } else if (coins < currentCost) {
        window.dispatchEvent(new CustomEvent("notEnoughWheat", {
            detail: {
                id: currentUpgrade.id
            }
        }));
    } else if (currentUpgrade.level >= currentUpgrade.maxLevel) {
        window.dispatchEvent(new CustomEvent("maxLevelReached", {
            detail: {
                id: currentUpgrade.id
            }
        }));
    }
}