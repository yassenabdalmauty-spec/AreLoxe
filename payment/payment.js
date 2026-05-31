// ===== جيب السعر والـ destination من الـ URL =====
const params = new URLSearchParams(window.location.search);
const flightPrice = parseFloat(params.get("price")) || 1100;
const destination = params.get("destination") || "Paris";

const taxes = Math.round(flightPrice * 0.09);
const seat = 30;
const baggage = 8;
const total = flightPrice + taxes + seat + baggage;

// ===== حدّث الـ Order Summary =====
function updateSummary() {
    document.getElementById("summaryFlight").textContent  = "$" + flightPrice.toFixed(2);
    document.getElementById("summaryTaxes").textContent   = "$" + taxes.toFixed(2);
    document.getElementById("summarySeat").textContent    = "$" + seat.toFixed(2);
    document.getElementById("summaryBaggage").textContent = "$" + baggage.toFixed(2);
    document.getElementById("summaryTotal").textContent   = "$" + total.toFixed(2);
    document.getElementById("destCode").textContent       = destination.substring(0, 3).toUpperCase();

    // حدّث الـ Pay buttons
    document.querySelectorAll(".btn-pay").forEach(btn => {
        if (!btn.textContent.includes("PayPal")) {
            btn.textContent = "Pay $" + total.toFixed(2);
        }
    });
}

updateSummary();

// ===== البيانات المخزنة للتحقق =====
const validPayments = {
    '1234567890123456': { name: 'AHMED GHONEM', expiry: '01/23', cvv: '870', country: 'us' },
    '9876543210987654': { name: 'AliMahmoud',   expiry: '12/25', cvv: '456', country: 'egypt' }
};

let selectedMethod = 'card';
let attemptCount = 0;

// Update card visual in real-time
document.getElementById('cardNumber')?.addEventListener('input', function(e) {
    let value = e.target.value.replace(/\s/g, '');
    let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
    e.target.value = formattedValue;
    document.getElementById('displayCardNumber').textContent = formattedValue || '•••• •••• •••• ••••';
});

document.getElementById('cardName')?.addEventListener('input', function(e) {
    document.getElementById('displayCardName').textContent = e.target.value.toUpperCase() || 'YOUR NAME';
});

document.getElementById('expiry')?.addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) value = value.substring(0, 2) + '/' + value.substring(2, 4);
    e.target.value = value;
    document.getElementById('displayExpiry').textContent = value || '••/••';
});

// Payment method selection
document.querySelectorAll('.payment-method').forEach(method => {
    method.addEventListener('click', function() {
        document.querySelectorAll('.payment-method').forEach(m => m.classList.remove('selected'));
        this.classList.add('selected');
        selectedMethod = this.dataset.method;
        document.querySelectorAll('.payment-form-container').forEach(form => form.classList.remove('active'));
        const formMap = { 'card': 'cardForm', 'paypal': 'paypalForm', 'applepay': 'applepayForm' };
        document.getElementById(formMap[selectedMethod])?.classList.add('active');
    });
});

function processPayment() {
    attemptCount++;
    showPage('loadingPage');

    setTimeout(() => {
        let isValid = false;
        if (selectedMethod === 'card') {
            const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
            const cardName   = document.getElementById('cardName').value;
            const expiry     = document.getElementById('expiry').value;
            const cvv        = document.getElementById('cvv').value;
            const country    = document.getElementById('country').value;
            isValid = validatePayment(cardNumber, cardName, expiry, cvv, country);
        } else {
            isValid = Math.random() > 0.3;
        }

        if (isValid) {
            const name = selectedMethod === 'card' ? document.getElementById('cardName').value : 'Customer';
            showSuccessPage(name);
        } else {
            showFailedPage();
        }
    }, 2500);
}

function validatePayment(cardNumber, cardName, expiry, cvv, country) {
    const validCard = validPayments[cardNumber];
    if (validCard) {
        return (
            validCard.name.toLowerCase() === cardName.toLowerCase() &&
            validCard.expiry === expiry &&
            validCard.cvv === cvv &&
            validCard.country === country
        );
    }
    return false;
}

function showPage(pageId) {
    ['paymentPage','loadingPage','successPage','failedPage','ticketPage'].forEach(id => {
        document.getElementById(id).classList.add('hidden');
    });
    document.getElementById(pageId).classList.remove('hidden');
}

function showSuccessPage(name) {
    const transactionId = 'TXN' + Date.now();
    const date = new Date().toLocaleString('ar-EG', {
        year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
    });
    const methodNames = { 'card': 'Credit Card', 'paypal': 'PayPal', 'applepay': 'Apple Pay' };

    document.getElementById('successName').textContent    = name;
    document.getElementById('transactionId').textContent  = transactionId;
    document.getElementById('successAmount').textContent  = "$" + total.toFixed(2);
    document.getElementById('paymentDate').textContent    = date;
    document.getElementById('paymentMethod').textContent  = methodNames[selectedMethod];

    sessionStorage.setItem('passengerName',  name);
    sessionStorage.setItem('bookingNumber',  transactionId);
    sessionStorage.setItem('totalAmount',    "$" + total.toFixed(2));
    sessionStorage.setItem('destination',    destination);

    showPage('successPage');
}

function showFailedPage() {
    const attemptId = 'ATT' + attemptCount.toString().padStart(3, '0');
    const time = new Date().toLocaleTimeString('ar-EG');
    document.getElementById('attemptId').textContent  = attemptId;
    document.getElementById('failedTime').textContent = time;
    showPage('failedPage');
}

function retryPayment()  { showPage('paymentPage'); }

function cancelPayment() {
    if (confirm('Are you sure you want to cancel the payment?')) {
        alert('Payment cancelled');
        showPage('paymentPage');
    }
}

function showTicket() {
    const name          = sessionStorage.getItem('passengerName') || 'AHMED GHONEM';
    const bookingNumber = sessionStorage.getItem('bookingNumber') || 'TXN' + Date.now();
    const savedDest     = sessionStorage.getItem('destination')   || destination;

    document.getElementById('ticketName').textContent     = name;
    document.getElementById('ticketBooking').textContent  = bookingNumber;
    document.getElementById('barcodeNumber').textContent  = bookingNumber;
    document.getElementById('ticketDest').textContent     = savedDest.substring(0, 3).toUpperCase();
    document.getElementById('ticketDestFull').textContent = savedDest;

    showPage('ticketPage');
}

function downloadTicket() {
    alert('PDF download will be available soon...\n\nYou can print the current page as an alternative.');
    window.print();
}

console.log('%c✈ Welcome to Airways Payment System', 'font-size: 20px; color: #3B82F6; font-weight: bold;');
console.log('Card Number: 1234 5678 9012 3456 | Name: AHMED GHONEM | Expiry: 01/23 | CVV: 870 | Country: us');
