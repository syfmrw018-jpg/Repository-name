
let statusButton = document.getElementById("busy-button");
let nightModeButton = document.getElementById("night-mode");
let dayModeButton = document.getElementById("day-mode");
let documentBody = document.getElementById("spane");
let jobTitle = document.getElementById("job-title");
nightModeButton.textContent = "وضع الليل";
dayModeButton.textContent = "وضع النهار";
 function toggleStatus() {
    let isBusy = statusButton.classList.toggle("busy");

    if (isBusy) {
        statusButton.textContent = "تحويل الحالة إلى متصل";
        documentBody.textContent = "مشغول حاليا";
        documentBody.classList.add("busy");
        jobTitle.classList.add("busy");
    } else {
        statusButton.textContent = "تحويل الحالة إلى مشغول";
        documentBody.textContent = "متصل حاليا";
        documentBody.classList.remove("busy");
        jobTitle.classList.remove("busy");
    }
}
statusButton.addEventListener("click", toggleStatus);
nightModeButton.addEventListener("click", function() {
   alert
    document.body.classList.remove("light-mode");
});

dayModeButton.addEventListener("click", function() {
    document.body.classList.add("light-mode");
});

