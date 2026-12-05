const wheatText = document.getElementById("wheatCount")
const farmerText = document.getElementById("farmerCount")


const wheatBTN = document.getElementById("getWheat")
const farmerBTN = document.getElementById("employFarmer")

const upgradesBTN = document.getElementById("upgrades")
const upgradeContainer = document.getElementById("upgradeContainer")

upgradesBTN.addEventListener("click", () => {
    if (upgradeContainer.className.includes("hidden")) {
    upgradeContainer.classList.remove("hidden")
    } else {
        upgradeContainer.classList.add("hidden")
    }
    }
)



window.updateUI = function() {
    wheatText.textContent = `You own ${wheat.toFixed(0)} wheat!`
    farmerText.textContent = `You have employed ${farmers} farmer(s)! They make ${idleIncome} per second. The next one costs ${farmerCost.toFixed(0)} wheat to hire.`
}


