document.addEventListener("DOMContentLoaded", function () {
    const eventForm = document.getElementById("eventForm");
    const paymentField = document.getElementById("paymentField");
    const powerBackupRadios = document.getElementsByName("powerBackup");

    let isSubmitting = false;

    powerBackupRadios.forEach(radio => {
        radio.addEventListener("change", function () {
            if (this.value === "yes") {
                paymentField.style.display = "block";
            } else {
                paymentField.style.display = "none";
            }
        });
    });

    eventForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (isSubmitting) return;
        isSubmitting = true;

        const submitButton = eventForm.querySelector("button[type='submit']");
        submitButton.disabled = true;
        submitButton.textContent = "Submitting...";

        const formData = {
            username: localStorage.getItem("username"),
            eventName: document.querySelector("input[placeholder=' ']").value,
            eventDate: document.querySelector("input[type='date']").value,
            startTime: document.querySelector("input[type='time']").value,
            endTime: document.querySelectorAll("input[type='time']")[1].value,
            venue: document.querySelector("select").value,
            organizerName: document.querySelectorAll("input[type='text']")[1].value,
            organizerEmail: document.querySelector("input[type='email']").value,
            participants: document.querySelector("input[type='number']").value,
            description: document.querySelectorAll("textarea")[0].value,
            eventType: document.querySelectorAll("select")[1].value,
            regLink: document.querySelector("input[type='url']").value,
            specialRequirements: document.querySelectorAll("textarea")[1].value,
            powerBackup: document.querySelector("input[name='powerBackup']:checked")?.value || "no",
            powerBackupFee: document.querySelector("#paymentField input")?.value || "0"
        };

        for (const key in formData) {
            if (!formData[key] && key !== "regLink" && key !== "specialRequirements") {
                alert(`Please fill in the ${key.replace(/([A-Z])/g, " $1").toLowerCase()}`);
                isSubmitting = false;
                submitButton.disabled = false;
                submitButton.textContent = "Register";
                return;
            }
        }

        fetch("/api/events/register-event", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formData)
        })
            .then(async response => {
                const text = await response.text();
                try {
                    const data = JSON.parse(text);
                    console.log("Parsed response:", data);

                    if (data && data.success) {
                        alert("Event registered successfully!");
                        eventForm.reset();
                        paymentField.style.display = "none";
                    } else {
                        alert(data.message || "Error registering event. Please try again.");
                    }
                } catch (err) {
                    console.error("Failed to parse JSON:", text);
                    alert("Invalid response from server.");
                }
            })
            .catch(error => {
                console.error("Fetch error:", error);
                alert("An error occurred. Please check your internet connection.");
            })
            .finally(() => {
                isSubmitting = false;
                submitButton.disabled = false;
                submitButton.textContent = "Register";
            });
    });
});