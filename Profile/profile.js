window.onload = () => {
  const img = localStorage.getItem("profileImage");
  const first = localStorage.getItem("firstName");
  const last = localStorage.getItem("lastName");
  const bio = localStorage.getItem("bio");

  if (img) {
    document.getElementById("profilePic").src = img;
  }

  if (first || last) {
    document.getElementById("fullName").innerText =
      `${first ?? ""} ${last ?? ""}`.trim();
  }

  if (bio) {
    document.getElementById("bioText").innerText = bio;
  }
};
