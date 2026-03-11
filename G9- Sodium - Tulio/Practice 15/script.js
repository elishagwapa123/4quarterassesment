const PI = 3.14159;
function calculatevolumeofcone(){
    let radius = parseFloat (document.getElementById("input-radius").value);
    let volume = (4/3)*PI*(radius**3)

    let output = `The volume of the sphere is ${volume}`;
    document.getElementById("sphere-result").innerText = output;

}