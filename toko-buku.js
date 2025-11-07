function updateTime() {
  let now = new Date();

  const jakarta = document.getElementById("Jakarta");

  if (jakarta) {
    jakarta.innerText = now.toLocaleString("id-ID", { timeZone: "Asia/Jakarta" });
  }

}

updateTime();
setInterval(updateTime, 1000);

function toggledarkmode() {
  document.body.classList.toggle('dark-mode');
}
