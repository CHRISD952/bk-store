
document.getElementById("customOrderForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const itemName = document.getElementById("itemName").value.trim();

    const message = "Hello BK STORE! I want to place a custom order.\nItem: " + itemName +
        "\nI will send the product picture here.";

    const whatsappURL = "https://wa.me/251951318301?text=" + encodeURIComponent(message);

    window.location.href = whatsappURL;
});
