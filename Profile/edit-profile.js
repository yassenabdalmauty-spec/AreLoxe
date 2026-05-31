const profilePic = document.getElementById("profilePic");
const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const email = document.getElementById("email");
const username = document.getElementById("username");
const bio = document.getElementById("bio");
window.onload = () => {
  profilePic.src = localStorage.getItem("profileImage") || "ali.jpeg";
  firstName.value = localStorage.getItem("firstName") || "";
  lastName.value = localStorage.getItem("lastName") || "";
  email.value = localStorage.getItem("email") || "";
  username.value = localStorage.getItem("username") || "";
  bio.value = localStorage.getItem("bio") || "";
};
function previewProfile(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    profilePic.src = reader.result;
    localStorage.setItem("profileImage", reader.result);
  };
  reader.readAsDataURL(file);
}
function saveProfile(event) {
  event.preventDefault();

  localStorage.setItem("firstName", firstName.value);
  localStorage.setItem("lastName", lastName.value);
  localStorage.setItem("email", email.value);
  localStorage.setItem("username", username.value);
  localStorage.setItem("bio", bio.value);

  alert("Profile saved successfully ");
}
const imgInput = document.getElementById("uploadPhoto");
const img = document.getElementById("profilePic");

imgInput.onchange = () => {
  const reader = new FileReader();
  reader.onload = () => {
    img.src = reader.result;
    localStorage.setItem("profileImage", reader.result);
  };
  reader.readAsDataURL(imgInput.files[0]);
};

document.querySelector("form").onsubmit = (e) => {
  e.preventDefault();

  localStorage.setItem("firstName", firstName.value);
  localStorage.setItem("lastName", lastName.value);
  localStorage.setItem("bio", bio.value);

  window.location.href = "profile.html";
};
