function onnumberbuttonclicked(number) {
   document.getElementById("text").innerText += number;
}

function onbackspaceclicked() {
    let currentString = document.getElementById ("text").innerText;
    let finalString = currentString.substring(0, currentString.length - 1);

    document.getElementById("text").innerText = finalString; 
}

