class user{
    constructor(){
        this.id;
        this.totalExpense = 0;
        this.TotalIncome = 0;
        this.balace = 0;
        this.expenses = [];
        this.accounts = [];
    }
}
class expense{
    constructor(amount){
        this.type = "basic";
        this.amount = amount;
    }
};
class account{
    constructor(amount){
        this.type = "income";
        this.amount = amount;
    }
}
function withdraw(amount){
    if(TotalIncome<amount){
        throw new error('balance too low');
    }
    else{
        TotalIncome-amount;
    }
}
try{
    withdraw(amount);
}
catch(error){
    console.log(error);
    console.log('total income was less than the amount to be withdrawn');
}