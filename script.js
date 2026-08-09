function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
}

function orderCoffee(coffeeName) {
    const toast = document.getElementById("toast");
    toast.innerText = `Added ${coffeeName} to your Coffely cart! ☕`;
    toast.className = "toast show";
    
    setTimeout(() => { 
        toast.className = toast.className.replace("show", ""); 
    }, 3000);
}