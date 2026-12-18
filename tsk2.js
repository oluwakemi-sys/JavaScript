const userName = "Diamond";
const monthlyAllowance = 2000;
let moneySpent = 1700;

moneySpent = moneySpent + 100;

const remainingBalance = monthlyAllowance - moneySpent;
if (remainingBalance > 0 && moneySpent < monthlyAllowance) {
    console.log(`You are within budget, ${userName}!`);
}
else if (remainingBalance === 0) {
    console.log(`You have nothing left!`);
}

else {moneySpent > monthlyAllowance 
    const overBudget = moneySpent - monthlyAllowance;
    console.log(`You spent £${overBudget} above budget!`);
}
