let resource_1 = 0

const total = document.getElementById("totalresource")
const persec = document.getElementById("resourcepersec")
const bigCookie = document.createElement("button")

bigCookie.textContent = "🌾"

bigCookie.addEventListener("click", () => {
    resource_1 += 1
    total.textContent = `${resource_1} resources total! Cost of next gatherer: ${cost}`
})

document.body.appendChild(bigCookie)

const gathererBtn = document.createElement("button")
gathererBtn.textContent = "purchase gatherer"
document.body.appendChild(gathererBtn)

const gathererText = document.getElementById("gathererText")

let gatherers = 0
let cost = 1
let idleIncome = 0

gathererBtn.addEventListener("click", () => {
    if (resource_1 >= cost) {
        resource_1 -= cost
        gatherers += 1
        total.textContent = `${resource_1} resources total!`
        
        cost = Math.floor(10 * Math.pow(1.15, gatherers))

        gathererText.textContent = `${resource_1} gatherers total! Cost of next gatherer: ${cost}`

        let gatherersRate = 0.5

        idleIncome += gatherers * gatherersRate

        console.log("bought gatherer")
    } else {
        console.log(`${resource_1} gatherers total! Cost of next gatherer: ${cost}. Need ${cost - resource_1}`)
    }
})

if (idleIncome > 0) {
    const counterInterval = setInterval(() => {
        resource_1 += idleIncome
    }, 1000);
}