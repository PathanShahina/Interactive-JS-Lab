
/* =====================================
   MODULE 1: VARIABLES AND SCOPE
===================================== */

const canteenName = "RGUKT Canteen";

const gstRate = 5;

let cart = [];


function exploreScope() {

    var foodItem = "Biryani";

    let quantity = 2;

    const price = 150;

    let output = "";

    output += "Global Scope: " + canteenName + "\n";

    output += "Function Scope: " + foodItem + "\n";

    output += "Quantity: " + quantity + "\n";

    output += "Price: " + price + "\n";

    function calculateBill() {

        let total = price * quantity;

        return total;
    }

    output += "Function Scope Bill: ₹" + calculateBill() + "\n";

    if (true) {

        let discount = 50;

        const gst = 5;

        output += "Block Scope Discount: ₹" + discount + "\n";

        output += "Block Scope GST: " + gst + "%\n";
    }

    function outerFunction() {

        let total = 500;

        function innerFunction() {

            return total;
        }

        return innerFunction();
    }

    output += "Lexical Scope Total: ₹" + outerFunction();

    document.getElementById("scopeOutput").innerText = output;

    console.log(output);
}


/* =====================================
   MODULE 2: JAVASCRIPT FUNCTIONS
===================================== */

// Function Declaration

function calculateTotal(price, quantity) {

    return price * quantity;
}

function functionDeclaration() {

    let result = calculateTotal(100, 2);

    document.getElementById("functionOutput").innerText =
        "Function Declaration: Total = ₹" + result;

}


// Function Expression

const calculateGST = function(amount) {

    return amount * 0.05;
};

function functionExpression() {

    let result = calculateGST(500);

    document.getElementById("functionOutput").innerText =
        "Function Expression: GST = ₹" + result;
}


// Arrow Function

const calculateDiscount = (amount) => {

    return amount * 0.10;
};

function arrowFunction() {

    let result = calculateDiscount(500);

    document.getElementById("functionOutput").innerText =
        "Arrow Function: Discount = ₹" + result;
}


// Anonymous Function

document.getElementById("anonymousBtn")
.addEventListener("click", function() {

    document.getElementById("functionOutput").innerText =
        "Anonymous Function executed successfully!";

    console.log("Anonymous Function executed");

});


// IIFE

function executeIIFE() {

    (function() {

        document.getElementById("functionOutput").innerText =
            "IIFE executed immediately after definition!";

    })();

}


// Parameters and Return Values

function parameterFunction() {

    function welcome() {

        return "Welcome to RGUKT Canteen";
    }

    function showMessage() {

        console.log("Order placed successfully");

    }

    let bill = calculateTotal(100, 3);

    showMessage();

    document.getElementById("functionOutput").innerText =
        welcome() +
        "\nBill with parameters and return value: ₹" + bill +
        "\nFunction without return value executed. Check console.";

}


// Initialize application using IIFE

(function() {

    console.log("Canteen Application Initialized");

})();


/* =====================================
   MODULE 3: JAVASCRIPT EVENTS
===================================== */

// Mouse Events

const mouseBtn = document.getElementById("mouseBtn");

mouseBtn.addEventListener("click", function() {

    document.getElementById("mouseOutput").innerText =
        "Click Event Triggered";

});

mouseBtn.addEventListener("dblclick", function() {

    document.getElementById("mouseOutput").innerText =
        "Double Click Event Triggered";

});

mouseBtn.addEventListener("mouseover", function() {

    this.style.background = "orange";

    document.getElementById("mouseOutput").innerText =
        "Mouse Over Event Triggered";

});

mouseBtn.addEventListener("mouseout", function() {

    this.style.background = "#287448";

    document.getElementById("mouseOutput").innerText =
        "Mouse Out Event Triggered";

});

mouseBtn.addEventListener("mousedown", function() {

    console.log("Mouse Down Event");

});

mouseBtn.addEventListener("mouseup", function() {

    console.log("Mouse Up Event");

});


// Keyboard Events

document.getElementById("keyboardInput")
.addEventListener("keydown", function(event) {

    document.getElementById("keyboardOutput").innerText =
        "Key Pressed: " + event.key;

});

document.getElementById("keyboardInput")
.addEventListener("keyup", function(event) {

    console.log("Key released: " + event.key);

});


// Form Events

const studentName = document.getElementById("studentName");

studentName.addEventListener("focus", function() {

    this.style.background = "#e6f5e9";

});

studentName.addEventListener("blur", function() {

    this.style.background = "white";

});

document.getElementById("foodCategory")
.addEventListener("change", function() {

    document.getElementById("formOutput").innerText =
        "Selected Category: " + this.value;

});

document.getElementById("demoForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("formOutput").innerText =
        "Form Submitted Successfully!";

});


// Search Input Event

document.getElementById("searchInput")
.addEventListener("input", function() {

    document.getElementById("searchOutput").innerText =
        "Searching: " + this.value;

});


/* =====================================
   MODULE 4: EVENT TRIGGERS
===================================== */

// Inline Event Handling

function inlineEvent() {

    document.getElementById("eventOutput").innerText =
        "Inline Event Executed Successfully";

}


// DOM Event Property

document.getElementById("domBtn").onclick = function() {

    document.getElementById("eventOutput").innerText =
        "DOM Event Property Executed";

};


// addEventListener()

function showMessage() {

    document.getElementById("eventOutput").innerText =
        "addEventListener Executed Successfully";

}

const listenerBtn = document.getElementById("listenerBtn");

listenerBtn.addEventListener("click", showMessage);


// removeEventListener()

document.getElementById("removeBtn")
.addEventListener("click", function() {

    listenerBtn.removeEventListener("click", showMessage);

    document.getElementById("eventOutput").innerText =
        "Event Listener Removed Successfully";

});


// Programmatic click()

document.getElementById("autoAddBtn")
.addEventListener("click", function() {

    document.querySelector(".add-btn").click();

    document.getElementById("eventOutput").innerText =
        "Programmatic click() Executed";

});


// Custom Events

document.getElementById("customEventBtn")
.addEventListener("click", function() {

    const orderEvent = new CustomEvent("orderPlaced", {

        detail: {

            orderId: 101,

            status: "Success"

        }

    });

    document.dispatchEvent(orderEvent);

});


document.addEventListener("orderPlaced", function(event) {

    document.getElementById("eventOutput").innerText =
        "Custom Event Triggered!\n" +
        "Order ID: " + event.detail.orderId +
        "\nStatus: " + event.detail.status;

});


/* =====================================
   MODULE 5: POPUP BOXES
===================================== */

// Alert Box

function showAlert() {

    alert("Order placed successfully!");

    document.getElementById("popupOutput").innerText =
        "Alert Box Displayed";

}


// Confirm Box

function showConfirm() {

    let result = confirm("Do you want to place the order?");

    if (result) {

        document.getElementById("popupOutput").innerText =
            "Order Confirmed";

    } else {

        document.getElementById("popupOutput").innerText =
            "Order Cancelled";

    }

}


// Prompt Box

function showPrompt() {

    let customerName = prompt("Enter your name:");

    if (customerName !== null && customerName.trim() !== "") {

        document.getElementById("popupOutput").innerText =
            "Welcome " + customerName + "!";

    } else {

        document.getElementById("popupOutput").innerText =
            "No name entered.";

    }

}


/* =====================================
   MINI APPLICATION:
   FOOD MENU AND SHOPPING CART
===================================== */

const foodItems = [

    {id: "rice", name: "Veg Fried Rice", price: 80},

    {id: "biryani", name: "Chicken Biryani", price: 150},

    {id: "dosa", name: "Masala Dosa", price: 60},

    {id: "sandwich", name: "Sandwich", price: 50},

    {id: "juice", name: "Fresh Juice", price: 40}

];


// Add item to cart

function addToCart(itemId) {

    const item = foodItems.find(food => food.id === itemId);

    if (!item) return;

    const existingItem = cart.find(
        cartItem => cartItem.id === itemId
    );

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({

            ...item,

            quantity: 1

        });

    }

    displayCart();

}


// Increase or decrease quantity

function changeQuantity(itemId, change) {

    const item = cart.find(
        cartItem => cartItem.id === itemId
    );

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {

        removeItem(itemId);

    } else {

        displayCart();

    }

}


// Remove item

function removeItem(itemId) {

    cart = cart.filter(
        item => item.id !== itemId
    );

    displayCart();

}


// Display shopping cart

function displayCart() {

    let cartHTML = "";

    let subtotal = 0;

    cart.forEach(item => {

        let itemTotal = item.price * item.quantity;

        subtotal += itemTotal;

        cartHTML += `

            <div class="cart-item">

                <div>

                    <strong>${item.name}</strong>

                    <p>₹${item.price} × ${item.quantity}</p>

                    <p>Subtotal: ₹${itemTotal}</p>

                </div>

                <div>

                    <button
                        onclick="changeQuantity('${item.id}', 1)">
                        +
                    </button>

                    <button
                        onclick="changeQuantity('${item.id}', -1)">
                        -
                    </button>

                    <button
                        class="remove-btn"
                        onclick="removeItem('${item.id}')">
                        Remove
                    </button>

                </div>

            </div>

        `;

    });


    if (cart.length === 0) {

        cartHTML = "Your cart is empty.";

    }

    document.getElementById("cartItems").innerHTML = cartHTML;


    // Calculate GST

    let gst = subtotal * gstRate / 100;


    // Calculate discount using arrow function

    let discount = calculateDiscount(subtotal);


    // Calculate final bill

    let total = subtotal + gst - discount;


    document.getElementById("subtotal").innerText =
        subtotal.toFixed(2);

    document.getElementById("gst").innerText =
        gst.toFixed(2);

    document.getElementById("discount").innerText =
        discount.toFixed(2);

    document.getElementById("total").innerText =
        total.toFixed(2);

}


// Add buttons

document.querySelectorAll(".add-btn").forEach(button => {

    button.addEventListener("click", function() {

        addToCart(this.dataset.id);

    });

});


// Food search

document.getElementById("foodSearch")
.addEventListener("input", function() {

    let searchText = this.value.toLowerCase();

    document.querySelectorAll(".food-card").forEach(card => {

        let foodName = card.querySelector("h3").innerText.toLowerCase();

        if (foodName.includes(searchText)) {

            card.style.display = "";

        } else {

            card.style.display = "none";

        }

    });

});


// Clear cart

function clearCart() {

    cart = [];

    displayCart();

    document.getElementById("orderOutput").innerText =
        "Cart Cleared Successfully";

}


// Place order

function placeOrder() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    let confirmation = confirm(
        "Are you sure you want to place this order?"
    );

    if (confirmation) {

        let customerName = prompt("Enter your name:");

        if (customerName === null || customerName.trim() === "") {

            document.getElementById("orderOutput").innerText =
                "Order not placed. Customer name is required.";

            return;

        }

        let finalAmount =
            document.getElementById("total").innerText;

        alert(
            "Thank you " + customerName +
            "! Your order has been placed successfully."
        );

        document.getElementById("orderOutput").innerText =
            "Order Successful!\n" +
            "Customer: " + customerName +
            "\nFinal Bill: ₹" + finalAmount;

        cart = [];

        displayCart();

    } else {

        document.getElementById("orderOutput").innerText =
            "Order Cancelled";

    }

}


/* =====================================
   WINDOW AND DOCUMENT EVENTS
===================================== */

document.addEventListener("DOMContentLoaded", function() {

    console.log("Page Loaded Successfully");

});

window.addEventListener("resize", function() {

    console.log("Window Resized");

});

window.addEventListener("scroll", function() {

    console.log("Page Scrolled");

});


// Initialize cart

displayCart();
