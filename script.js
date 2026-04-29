document.getElementById("akanForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let day = parseInt(document.getElementById("day").value);
  let month = parseInt(document.getElementById("month").value);
  let year = parseInt(document.getElementById("year").value);
  let gender = document.getElementById("gender").value.toLowerCase();

  if (day < 1 || day > 31) {
    alert("Invalid day");
    return;
  }

  if (month < 1 || month > 12) {
    alert("Invalid month");
    return;
  }
  if (year <1900 || year > 2026) {
    alert("invalid year");
    return;
  }

  if (gender !== "male" && gender !== "female") {
    alert("Please type 'male' or 'female'");
    return;
  }

  let CC = Math.floor(year / 100);
  let YY = year % 100;

  let d = ((CC / 4 - 2 * CC - 1) +
          (5 * YY / 4) +
          (26 * (month + 1) / 10) +
          day) % 7;

  d = Math.floor(d);

  if (d < 0) {
    d = d + 7;
  }

  let days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  let male = ["Kwasi","Kwadwo","Kwabena","Kwaku","Yaw","Kofi","Kwame"];
  let female = ["Akosua","Adwoa","Abenaa","Akua","Yaa","Afua","Ama"];

  let name;

  if (gender === "male") {
    name = male[d];
  } else {
    name = female[d];
  }

  document.getElementById("result").innerHTML =
    "You were born on " + days[d] + " and your Akan name is " + name;
});