function validateForm() {
    var fname = document.forms["bookingForm"]["firstname"].value;
    var email = document.forms["bookingForm"]["email"].value;
    var phone = document.forms["bookingForm"]["phone"].value;

    if (fname == "") {
        alert("First Name must be filled out");
        return false;
    }

    if (email == "") {
        alert("Email must be filled out");
        return false;
    }

    if (phone == "") {
        alert("Phone number must be filled out");
        return false;
    }

    alert("Thank you. Your appointment request has been submitted.");
    return true;
}