function validateForm() {
    let studentName = document.forms ["grade-form"]["student"].value;
    document.forms["grade-form"]["student"].value = studentName.trim();
  
    if (studentName.trim() === ""){
        alert("Enter name!");
        return false;
    }

    return true;
}