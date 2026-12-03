let resource_1 = 0

let bigCookie = document.createElement("button")

bigCookie.textContent = "🍪"

bigCookie.addEventListener("click", () => {
    resource_1 += 1
    console.log("click!")
    console.log(resource_1)
})