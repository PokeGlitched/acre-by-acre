let resource_1 = 0

const total = document.getElementById("totalresource")
const persec = document.getElementById("resourcepersec")

const bigCookie = document.createElement("button")

bigCookie.textContent = "🌾"

bigCookie.addEventListener("click", () => {
    resource_1 += 1
    total.textContent = `${resource_1} resources total!`
})

document.body.appendChild(bigCookie)

const gathererText = document.createElement("p")
const gathererBtn = document.createElement("button")

document.body.appendChild(gathererText)
document.body.appendChild(gathererBtn)

let gatherers = 0
let cost = Math.floor(10 * Math.pow(1.15, gatherers))

gathererBtn.addEventListener("click", () => {
    if (resource_1 >= cost) {
        resource_1 -= cost
        gatherers += 1
        total.textContent = `${resource_1} resources total!`
        gathererText.textContent = `${resource_1} gatherers total!`
    }
})