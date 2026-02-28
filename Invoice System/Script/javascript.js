
const inCustomer = document.getElementById("inCustomer");
const inAddress = document.getElementById("inAddress");
const inCity = document.getElementById("inCity");
const inInvNo = document.getElementById("inInv_No");
const inInvDate = document.getElementById("inInv_Date");
const inItem1 = document.getElementById("inItem1");
const inQty1 = document.getElementById("inQty1");
const inRate1 = document.getElementById("inRate1");
const inItem2 = document.getElementById("inItem2");
const inQty2 = document.getElementById("inQty2");
const inRate2 = document.getElementById("inRate2");
const inGST = document.getElementById("inGST");

const inAmount1 = document.getElementById("inAmount1");
const inAmount2 = document.getElementById("inAmount2");
const inTotalAmount = document.getElementById("inTotalAmount");
const inNetAmount = document.getElementById("inNetAmount");

const outCustomer = document.getElementById("outCustomer");
const outAddress = document.getElementById("outAddress");
const outCity = document.getElementById("outCity");
const outInvNo = document.getElementById("outInv_No");
const outInvDate = document.getElementById("outInv_Date");
const outItem1 = document.getElementById("outItem1");
const outQty1 = document.getElementById("outQty1");
const outRate1 = document.getElementById("outRate1");
const outItem2 = document.getElementById("outItem2");
const outQty2 = document.getElementById("outQty2");
const outRate2 = document.getElementById("outRate2");
const outAmount1 = document.getElementById("outAmount1");
const outAmount2 = document.getElementById("outAmount2");
const outTotalAmount = document.getElementById("outTotalAmount");
const outGST = document.getElementById("outGST");
const outNetAmount = document.getElementById("outNetAmount");



    function calculateAmounts() {
        const qty1 = parseFloat(inQty1.value) || 0;
        const rate1 = parseFloat(inRate1.value) || 0;
        const amt1 = qty1 * rate1;
        inAmount1.textContent = amt1.toFixed(2);
        outAmount1.textContent = amt1.toFixed(2);

        const qty2 = parseFloat(inQty2.value) || 0;
        const rate2 = parseFloat(inRate2.value) || 0;
        const amt2 = qty2 * rate2;
        inAmount2.textContent = amt2.toFixed(2);
        outAmount2.textContent = amt2.toFixed(2);

        const total = amt1 + amt2;
        inTotalAmount.textContent = total.toFixed(2);
        outTotalAmount.textContent = total.toFixed(2);

        const gstPerc = parseFloat(inGST.value) || 0;
        const gstAmt = total * (gstPerc / 100);
        outGST.textContent = gstAmt.toFixed(2);

        const net = total + gstAmt;
        inNetAmount.textContent = net.toFixed(2);
        outNetAmount.textContent = net.toFixed(2);
    }

    function copyDetails() {
        outCustomer.textContent = inCustomer.value;
        outAddress.textContent = inAddress.value;
        outCity.textContent = inCity.value;
        outInvNo.textContent = inInvNo.value;
        outInvDate.textContent = inInvDate.value;
        outItem1.textContent = inItem1.value;
        outQty1.textContent = inQty1.value;
        outRate1.textContent = inRate1.value;
        outItem2.textContent = inItem2.value;
        outQty2.textContent = inQty2.value;
        outRate2.textContent = inRate2.value;
    }

    function updateInvoice() {
        copyDetails();
        calculateAmounts();
    }
