const EC = 2.7183;
const radius = 8.46*(10**-5);

function calculatethevolumeofcone(){
    let P0 = parseFloat (document.getElementById("input-proportion").value);
    let Time = parseFloat (document.getElementById("input-time").value);
    let volume = P0*(EC**radius*Time)

    let output = `The volume of the sphere is ${volume}.`;
    document.getElementById("cone-result").innerText = output;
}