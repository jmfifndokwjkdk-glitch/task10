function calcElectricity() {
    let consumption = parseFloat(document.getElementById("consumption").value);
    let total;

    if (consumption <= 100) {
        total = consumption * 0.75; // أول 100 كيلو
    } else {
        total = 100 * 0.75 + (consumption - 100) * 1.20; // باقي الكيلووات
    }

    if (document.getElementById("service").checked) {
        total += 5; // رسوم الخدمة
    }

    total = total * 1.14; // ضريبة 14%

    document.getElementById("electricity-result").innerHTML = "فاتورة الكهرباء / Total = " + total.toFixed(2) + " جنيه";
}
