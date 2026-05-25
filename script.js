let form = document.getElementById("mealForm");

let mealList = document.getElementById("mealList");

let totalCalo = document.getElementById("totalCalo");

let total = 0;

let count = 0;

form.addEventListener("submit", function (e) {
  e.preventDefault();

  count++;

  let foodName = document.getElementById("foodName").value;

  let calo = parseInt(document.getElementById("calo").value);

  let timeEat = document.getElementById("timeEat").value;

  total += calo;

  mealList.innerHTML += `
    
        <tr>

            <td>${count}</td>

            <td>${foodName}</td>

            <td>${calo}</td>

            <td>${timeEat}</td>

        </tr>
    
    `;

  totalCalo.innerHTML = "Tổng calo: " + total;

  if (count > 10) {
    alert("Bạn đang duy trì lối sống rất tốt");
  }

  form.reset();
});

let btn = document.getElementById("23010001_btn_save");

btn.addEventListener("click", saveDate);

function saveDate() {
  console.log("Dữ liệu đã được lưu lúc: " + new Date());

  alert("Thành công");
}
