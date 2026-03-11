const QUERY  = window.location.search;
const PARAMS = new URLSearchParams(QUERY);
 
function calculateData(){
    let oreoPrice = 12;
    let prestoPrice = 12;
    let matchaPrice = 150;

    let costumerName = PARAMS.get("costumer");
    document.getElementById("greetings").innerText=`Hello ${costumerName}!`;

    let oreo = PARAMS.get("oreo");
    document.getElementById("oreo").innerText=`You bought ${oreo} oreo cookies`;

    let presto = PARAMS.get("presto");
    document.getElementById("presto").innerText=`You bought ${presto} presto cookies`;

    let matcha = PARAMS.get("matcha");
    document.getElementById("matcha").innerText=`You bought ${matcha} matcha powder packs`;

    let money = PARAMS.get("money");
    document.getElementById("money").innerText=`You have ${money} pesos`;

    let total = ((oreo)*(oreoPrice)) + ((presto)*(prestoPrice)) + ((matcha)*(matchaPrice));
    document.getElementById("total").innerText=`Your total is ${total}`;

    let output = costumerMoney - total;
    let message; 

    if (costumerMoney <= total){
        message = "You don't have enough money"
    }
    else (costumerMoney >= total){
        message = output
    }

    document.getElementById("output").innerText= `Your change is ${output}`;

}