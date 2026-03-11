function addNumber(){
    let number1 = parseInt(document.getElementById("number1").value);
    let number2 = parseInt(document.getElementById("number2").value);

    let result = number1 + number2;
    let output = `The sum is ${result}.`;

    document.getElementById("message").innerText = output;
}