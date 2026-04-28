document.getElementById("akanForm").addEventListener("submit", function (e) {
  e.preventDefault();

  // getting values from input
  let day = document.getElementById("day").value;
  let month = document.getElementById("month").value;
  let year = document.getElementById("year").value;
  let gender = document.getElementById("gender").value;

  day = parseInt(day);
  month = parseInt(month);
  year = parseInt(year);

  // checking if input is valid
  if (day < 1 || day > 31) {
    alert("Invalid day");
  } else if (month < 1 || month > 12) {
    alert("Invalid month");
  } else if (gender === "") {
    alert("Please select gender");
  } else {
    // splitting the year
    let CC = Math.floor(year / 100);
    let YY = year % 100;

    // formula
    let d =
      (CC / 4 - 2 * CC - 1 + (5 * YY) / 4 + (26 * (month + 1)) / 10 + day) % 7;

    d = Math.floor(d);

    if (d < 0) {
      d = d + 7;
    }

    // arrays
    let days = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    let male = ["Kwasi", "Kwadwo", "Kwabena", "Kwaku", "Yaw", "Kofi", "Kwame"];
    let female = ["Akosua", "Adwoa", "Abenaa", "Akua", "Yaa", "Afua", "Ama"];

    let name;

    if (gender === "male") {
      name = male[d];
    } else {
      name = female[d];
    }

    // output
    document.getElementById("result").innerHTML =
      "You were born on " + days[d] + " and your Akan name is " + name;
  }
});
