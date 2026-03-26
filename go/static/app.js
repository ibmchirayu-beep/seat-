async function loadSeats() {
    let res = await fetch("/seats");
    let seats = await res.json();

    let container = document.getElementById("seats");
    container.innerHTML = "";

    seats.forEach(seat => {
        let div = document.createElement("div");
        div.className = "seat";
        div.innerText = seat.id;

        if (seat.booked) {
            div.classList.add("booked");
        } else {
            div.onclick = async () => {
                await fetch(`/book?seat_id=${seat.id}`, {method: "POST"});
                loadSeats();
            };
        }

        container.appendChild(div);
    });
}

loadSeats();
setInterval(loadSeats, 2000);