function showTime(){
    let now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    let today = now.toDateString();

    let ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;

    if(hours === 0){
        hours = 12;
    }

    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    document.getElementById("date").textContent = today;

    document.getElementById("time").textContent = `${hours}:${minutes}:${seconds} ${ampm} `;

}
showTime();
setInterval(showTime, 1000);