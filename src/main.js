const wheatText = document.getElementById("wheatCount")
const farmerText = document.getElementById("farmerCount")


const wheatBTN = document.getElementById("getWheat")
const farmerBTN = document.getElementById("employFarmer")


let wheat = 0
let gatherers = 0
let idleIncome = 0

wheatBTN.addEventListener(("click"), () => {
    if (farmerBTN.className.includes("hidden")) {
        farmerBTN.classList.remove("hidden")
    }
    if (farmerText.className.includes("hidden")) {
        farmerText.classList.remove("hidden")
    }
})