function validateForm() {
    let name = document.getElementById("firstName").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("address").value;
    
    let correct = 1;
    if (name == "" || email == "" || message == "") {
        alert("Fill in the fields");
        correct = 0;
        return false;
    }
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    
    if (!emailPattern.test(email)) {
        alert("Enter a valid email");
        correct = 0 ;
        return false
    }
    if(correct == 1 ){
    alert("Success!");
    }
    return true;
    }