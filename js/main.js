function convertDollar() {
  var dollar = document.getElementById("dollar").value;
  var result = document.getElementById("result");

    if (dollar === "") {
      result.innerHTML = `<div class="alert alert-danger">❌ Please enter a number</div>`;
      return false;
    } 
    else if (isNaN(dollar)) {
      result.innerHTML = `<div class="alert alert-danger">❌ Enter a valid number (not text)</div>`;
      return false;
    } 
    else if (dollar < 0) {
      result.innerHTML = `<div class="alert alert-danger">⚠️ Enter a positive number</div>`;
      return false;
    } 
    else if (dollar == 0) {
      result.innerHTML = `<div class="alert alert-warning">⚠️ Number must be greater than zero</div>`;
      return false;
    } 
    else {
      let egp = dollar * 50;
      result.innerHTML = `<div class="alert alert-success">✅ ${dollar} USD = ${egp} EGP</div>`;
      return false;
    }

}
