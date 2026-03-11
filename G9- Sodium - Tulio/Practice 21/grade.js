

function calculateData(){
    let studentName = PARAMS.get("student");
    document.getElementById("greetings").innerText=`Hello ${studentName}!`;

    let previousGrade = PARAMS.get("previousGrade");
    document.getElementById("previousGrade").innerText=`Your Previuos Grade is ${previousGrade}`;

    let tentativeGrade = PARAMS.get("tentativeGrade");
    document.getElementById("tentativeGrade").innerText=`Your Tentative Grade is ${tentativeGrade}`;

    let result = ((1/3)*(previousGrade)) + ((2/3)*(tentativeGrade));
    if (result >= 1 && result < 1.126){
        result = "1.00"
    }
    else if (result >= 1.126 && result , 1.376){
        result="1.25"
    }
    if (result >=1.376 && result < 1.626){
        result = "1.25"
    }
    else if (result >= 1.376 && result < 1.626){
        result="1.50"
    }
     if (result >=1.626 && result < 1.876){
        result = "1.50"
    }
    else if (result >= 1.626 && result < 1.876){
        result="1.75"
    }
    }
     if (result >=1.876 && result < 2.126){
        result = "1.75"
    }
    else if (result >=1.876 && result < 2.126){
        result="2.00"
    }

    
    


    document.getElementById("result").innerText = `Your Final Grade is ${result}`;
}