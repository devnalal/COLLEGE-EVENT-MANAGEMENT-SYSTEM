document.addEventListener("DOMContentLoaded", () => {
    const username = localStorage.getItem("username");
  
    if (!username) {
      console.error("Username not found in localStorage");
      return;
    }
  
    fetch(`/api/profile?username=${encodeURIComponent(username)}`)
      .then(response => {
        if (!response.ok) {
          throw new Error("Failed to fetch profile data");
        }
        return response.json();
      })
      .then(data => {
        document.getElementById("name").textContent = data.name || "N/A";
        document.getElementById("email").textContent = data.email || "N/A";
        document.getElementById("phone").textContent = data.phone || "N/A";
      })
      .catch(error => {
        console.error("Error fetching profile:", error);
      });
  });
  
  function previewImage(event) {
    const reader = new FileReader();
    reader.onload = function () {
      const label = document.getElementById('uploadLabel');
      label.innerHTML = `<img src="${reader.result}" alt="Profile Picture" style="max-width: 150px; border-radius: 50%;">`;
    };
    reader.readAsDataURL(event.target.files[0]);
  }
  