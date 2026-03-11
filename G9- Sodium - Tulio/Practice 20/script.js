function validateSodiumForm(){
    let username = document.forms["sodium"]["username"].value;
    if (username.trim() === ""){
        alert("Username is empty oy, ramag tala");
        return false;
    }
     let checkedSex = document.querySelector("input[name = 'sex']:checked")
     if (checkedSex == null);
        alert("Select a sex");
        return false;

    return true;
}