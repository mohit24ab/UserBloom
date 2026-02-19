console.log("JS loaded");
// console.log(btn);

const btn = document.getElementById("btn");
const ans = document.getElementById("user");

btn.addEventListener("click", getUser);

async function getUser() {
  console.log("fetching data");
  let response = await fetch("https://randomuser.me/api/");
  console.log(response);
  let data = await response.json();
  let user = data.results[0];

  ans.innerHTML =
    "Name: " +
    user.name.first +
    " " +
    user.name.last +
    "<br>" +
    "Address: " +
    user.location.street.number +
    " " +
    user.location.street.name +
    ", " +
    user.location.city +
    ", " +
    user.location.state +
    " " +
    user.location.postcode +
    "<br>" +
    "Email: " +
    user.email;
}
