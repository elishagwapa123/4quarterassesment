function findthestatusoftheperson(){
    let money = Number (document.getElementById("input-balance").value);
    let message;

    if(money > 0){
        message = "You have money!";
    }
    else if ( money = 0){
        message = "You are broke";
    }
    else {
        message = "You are in debt";
    }
    document.getElementById("message").innerText = message;

}