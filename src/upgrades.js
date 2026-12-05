class Upgrade {
    constructor(id, name, description, baseCost, level, costMultiplier, maxLevel, effect) {
        this.id = id
        this.name = name
        this.description = description
        this.baseCost = baseCost    
        this.level = level
        this.costMultiplier = costMultiplier
        this.maxLevel = maxLevel
        this.effect = effect
    }
}

let upgrades = [
    //#region INCREASE FARMER PRODUCTION
    increaseFarmerProduction = new Upgrade(
        0, 
        "Juice Up Your Farmers",
        "Give our farmers a little boon to make them work a little harder!",
        100,
        0,
        1.5,
        null,
        2 * farmerProduction
        )
    //#endregion
]

function purchaseUpgrade(id) {
    let currentUpgrade = users.find((u) => u.id === id);

    let currentCost = currentUpgrade.baseCost * Math.pow(currentUpgrade.costMultiplier, currentUpgrade.level)

    if (wheat >= currentCost && currentUpgrade.level !== currentUpgrade.maxLevel) {
        wheat -= currentCost
        level += 1
    }
}