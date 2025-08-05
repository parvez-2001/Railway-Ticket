let selectedClass = "";

const classButtons = document.querySelectorAll(".class-btn");

classButtons.forEach(button => {
    button.addEventListener("click", function () {
        // Remove active class from all buttons
        classButtons.forEach(btn => btn.classList.remove("active-class"));

        // Add active class to clicked button
        this.classList.add("active-class");

        // Store selected class
        selectedClass = this.getAttribute("data-class");
        console.log("Selected Class:", selectedClass);
    });
});

// Handle Pay Now button
document.getElementById("payNowBtn").addEventListener("click", function () {
    // Get form data
    const form = document.getElementById("bookingForm");
    const formData = new FormData(form);

    const name = formData.get("name");
    const age = formData.get("age");
    const idProof = formData.get("idProof");
    const from = formData.get("from");
    const to = formData.get("to");
    const time = formData.get("time");
    const date = formData.get("date");
    const train = formData.get("train");
    const meal = formData.get("meal");
    const travelClass = selectedClass || "Not selected";

    // Generate Ticket ID
    function generateTicketID() {
        const prefix = "SR";
        const randomNum = Math.floor(100000 + Math.random() * 900000);
        return `${prefix}${randomNum}`;
    }
    const ticketID = generateTicketID();

    // Create payment preview page HTML
    const paymentHTML = `
        <html>
        <head>
            <title>Payment Page</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    background: #f4f4f4;
                    padding: 30px;
                }
                .ticket-box {
                    background: #fff;
                    max-width: 600px;
                    margin: auto;
                    padding: 30px;
                    border-radius: 10px;
                    box-shadow: 0 0 10px rgba(0,0,0,0.2);
                }
                h2 {
                    text-align: center;
                    color: #003366;
                }
                .ticket-details {
                    margin-top: 20px;
                    line-height: 1.8;
                }
                .label {
                    font-weight: bold;
                }
                .pay-button {
                    display: block;
                    width: 100%;
                    padding: 10px;
                    margin-top: 30px;
                    background-color: #28a745;
                    color: white;
                    border: none;
                    border-radius: 5px;
                    font-size: 18px;
                    cursor: pointer;
                }
                .pay-button:hover {
                    background-color: #218838;
                }
            </style>
        </head>
        <body>
            <div class="ticket-box">
                <h2>Southern Railway - Payment</h2>
                <p><span class="label">Ticket ID:</span> ${ticketID}</p>
                <p><span class="label">Name:</span> ${name}</p>
                <p><span class="label">Age:</span> ${age}</p>
                <p><span class="label">ID Proof:</span> ${idProof}</p>
                <p><span class="label">From:</span> ${from}</p>
                <p><span class="label">To:</span> ${to}</p>
                <p><span class="label">Time:</span> ${time}</p>
                <p><span class="label">Date:</span> ${date}</p>
                <p><span class="label">Train:</span> ${train}</p>
                <p><span class="label">Meal:</span> ${meal}</p>
                <p><span class="label">Class:</span> ${travelClass}</p>

                <button class="pay-button" onclick="alert('Payment Successful! Ticket Booked.')">Pay Now</button>
            </div>
        </body>
        </html>
    `;

    const payWindow = window.open("", "_blank");
    payWindow.document.open();
    payWindow.document.write(paymentHTML);
    payWindow.document.close();
});

document.getElementById("printPageBtn").addEventListener("click", function () {
    if (!validateForm()) return;

    // ...existing print code...
});

function validateForm() {
    const requiredFields = ["name", "age", "idProof", "from", "to", "time", "date", "train"];
    const form = document.getElementById("bookingForm");
    const formData = new FormData(form);

    for (let field of requiredFields) {
        if (!formData.get(field)) {
            alert(`Please fill in the ${field} field.`);
            return false;
        }
    }

    if (!selectedClass) {
        alert("Please select a travel class.");
        return false;
    }

    return true;
}

// Generate random ticket ID
function generateTicketID() {
    const prefix = "SR";
    const randomNum = Math.floor(100000 + Math.random() * 900000); // 6-digit
    return `${prefix}${randomNum}`;
}

const ticketID = generateTicketID(); // Call it

document.getElementById("printPageBtn").addEventListener("click", function () {
    const form = document.getElementById("bookingForm");
    const formData = new FormData(form);

    const name = formData.get("name");
    const age = formData.get("age");
    const idProof = formData.get("idProof");
    const from = formData.get("from");
    const to = formData.get("to");
    const time = formData.get("time");
    const date = formData.get("date");
    const train = formData.get("train");
    const meal = formData.get("meal");

    // Use previously selected class
    const travelClass = selectedClass || "Not selected";

    // Create ticket HTML
    const ticketHTML = `
        <html>
        <head>
            <title>Printable Ticket</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    padding: 30px;
                    background-color: #f4f4f4;
                }
                .ticket-box {
                    max-width: 600px;
                    margin: auto;
                    background-color: #fff;
                    padding: 30px;
                    border-radius: 10px;
                    box-shadow: 0 0 10px rgba(0,0,0,0.2);
                }
                h2 {
                    text-align: center;
                    color: #003366;
                }
                .ticket-details {
                    margin-top: 20px;
                    line-height: 1.8;
                }
                .label {
                    font-weight: bold;
                }
            </style>
        </head>
        <body>
            <div class="ticket-box">
                <h2>Southern Railway - Passenger Ticket</h2>
                <div class="ticket-details">
                    <p><span class="label">Name:</span> ${name}</p>
                    <p><span class="label">Age:</span> ${age}</p>
                    <p><span class="label">ID Proof:</span> ${idProof}</p>
                    <p><span class="label">From:</span> ${from}</p>
                    <p><span class="label">To:</span> ${to}</p>
                    <p><span class="label">Time:</span> ${time}</p>
                    <p><span class="label">Date:</span> ${date}</p>
                    <p><span class="label">Train:</span> ${train}</p>
                    <p><span class="label">Meal:</span> ${meal}</p>
                    <p><span class="label">Class:</span> ${travelClass}</p>
                </div>
            </div>
            <script>
                window.onload = function() {
                    window.print();
                }
            </script>
        </body>
        </html>
    `;

    // Open new tab and write the ticket
    const printWindow = window.open("", "_blank");
    printWindow.document.open();
    printWindow.document.write(ticketHTML);
    printWindow.document.close();
});
