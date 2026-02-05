//Ticket cost variables
var numOfTickets = 3
var ticketCost = 14.00
var totalCost = numOfTickets * ticketCost

//Dating task- Display ticket cost 
document.getElementById("ticketNum").innerHTML = "Tickets: " + numOfTickets
document.getElementById("ticketCost").innerHTML = "Cost: $" + ticketCost
document.getElementById("ttCost").innerHTML = "Total: $" + totalCost

//Outfit Variables
var bankAccountTotal = 235.87
var shirtCost = 35.00
var pantsCost = 75.00
var shoesCost = 60.00
var totalOutfitCost = shirtCost + pantsCost + shoesCost
var updatedBankTotal = bankAccountTotal - totalOutfitCost

//New Account totla
document.getElementById("bank").innerHTML = "After purchasing the outfit, my new bank account balance is $" + updatedBankTotal

//Boolean display for jacket purchase
var jacketCost = 70.00

if (jacketCost <= updatedBankTotal) {
    var canAffordJacket = true
} else {
    var canAffordJacket = false
}

document.getElementById("addJacket").innerHTML = "Add Jacket: " + canAffordJacket

//Pizza scenario variables
var pizzaBought = 4
var slicesPerStudent = 2.5
var slicesPerPizza = 8
var totalSlices = pizzaBought * slicesPerPizza

//I had to use math.floor to round down the number of students fed since you can't feed a fraction of a student
var studentsFed = Math.floor(totalSlices / slicesPerStudent)
var leftOverSlices = totalSlices % (studentsFed * slicesPerStudent)

//Pizza scenario display
document.getElementById("profPizza").innerHTML = "Students Fed: " + studentsFed + " Leftover Slices: " + leftOverSlices

//Montys menu variables
var adultCost = 12.00
var childCost = 6.00
var drinksCost = 1.50
var numOfAdults = 2
var numOfChildren = 1
var numOfDrinks = 3
var totalMealCost = (adultCost * numOfAdults) + (childCost * numOfChildren) + (drinksCost * (numOfAdults + numOfChildren))

//total meal cost display
document.getElementById("Monty").innerHTML = "$" + totalMealCost

//Average earned tips variables
var weekOne = 202.45
var weekTwo = 134.97
var weekThree = 256.63
var weekFour = 178.22
var totalTips = weekOne + weekTwo + weekThree + weekFour
var averageTips = totalTips / 4

//Average Earned Tips display
document.getElementById("tips").innerHTML = "Weekly Tip Average: $" + averageTips



