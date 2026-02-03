//Exam garder
function examGrader() {
  let score = +prompt('ادخل درجه الطالب');
  let attendance = confirm('هل الطالب مواظب على الحضور');
  let grade;
  let status;

  if (attendance == true) {
    score += 3;
  }

  if (score > 100) {
    score = 100;
  }

  if (score >= 85) {
    grade = 'A';
  } else if (score >= 75) {
    grade = 'B';
  } else if (score >= 65) {
    grade = 'C';
  } else if (score >= 50) {
    grade = 'D';
  } else {
    grade = 'F';
  }

  if (score >= 50) {
    status = 'ناجح';
  } else {
    status = 'راسب';
  }

  console.log('Score: ' + score);
  console.log('Grade: ' + grade);
  console.log('Status: ' + status);
}

//Mobile Recharge
function mobileRecharge() {
  let amount = +prompt('ادخل قيمه المبلغ');
  console.log('قيمه المبلغ: ' + amount);

  let total = amount;
  let serviceFee = (2 / 100) * total;
  console.log('قيمه رسوم الخدمه: ' + serviceFee);

  total += serviceFee;
  console.log('قميه المبلغ بعد اضافه 2% رسوم خدمه: ' + total);

  let vat = (14 / 100) * total;
  console.log('قيمه الضريبه: ' + vat);

  total += vat;
  console.log('المبلغ الاجمالى: ' + total);
}

//Fuel Cost
function fuelCost() {
  let liters = +prompt('ادخل عدد اللترات');
  console.log('عدد اللترات: ' + liters);

  let pricePerLiter = +prompt('ادخل سعر اللتر الواحد');
  console.log('سعر اللتر: ' + pricePerLiter);

  let payCash = confirm('هل الدفع كاش');

  let total = liters * pricePerLiter;
  console.log('المبلغ الاساسى' + total);

  if (payCash == true) {
    total = total - (5 / 100) * total;
    console.log('السعر بعد خصم 5% من المبلغ الاساسى : ' + total);
  }

  let vat = (14 / 100) * total;
  console.log('قيمه الضريبه: ' + vat);

  total += vat;
  console.log('السعر النهائى: ' + total);
}

//Currency Exghange
function currencyExghange() {
  let usd = +prompt('ادخل المبلغ بالدولار');

  let rate = 48;
  let egp = usd * rate;
  console.log('المبلغ قبل خصم العموله: ' + egp);

  let commission = (3 / 100) * egp;
  console.log('قيمه العموله: ' + commission);

  egp = egp - commission;
  console.log('المبلغ النهائى بعد التحويل: ' + egp);
}
