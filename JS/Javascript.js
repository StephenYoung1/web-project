document.getElementById("contactForm").addEventListener("submit",
(event) => {
    const pattern = /^[0-9]{3}-[0-9]{3}-[0-9]{4}$/;
    const input = document.getElementById("phone");
    
    if(!pattern.test(input.value)){
        alert("please enter as shown on screen");
        event.preventDefault();
        return false;
    }
}
);