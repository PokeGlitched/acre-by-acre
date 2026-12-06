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
        "farmerProduction", // target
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
        )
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

    if (wheat >= currentCost && (currentUpgrade.maxLevel === null || currentUpgrade.level < currentUpgrade.maxLevel)) {
        wheat -= currentCost
        currentUpgrade.level += 1
        applyUpgrade(id)
        renderUpgrades()
        idleIncome = farmerProduction * farmers

        updateUI()
    } else if (wheat < currentCost) {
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