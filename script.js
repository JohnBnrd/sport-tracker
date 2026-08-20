console.log("The script is running !");
const form = document.getElementById("sport-form");
console.log(form);
const sessionsList = document.getElementById("sessions-ul");
const sessions = [];



form.addEventListener("submit", function(event) {
    event.preventDefault();
    console.log("The form is submited !");
    const type = document.getElementById("type").value;
    const other = document.getElementById("other").value;
    const time = document.getElementById("time").value;
    const date = document.getElementById("date").value;
    const session = {
        type, other, time, date
    };

    console.log(session)
    sessions.push(session);
    console.log(sessions);
    
    const nouvelElement = document.createElement("li");
    const button = document.createElement("button");
    button.textContent = "Delete";
    if ( other === "") {
        nouvelElement.textContent = "session: " + type + " - at: " + time + " - on: " + date + "   ";
    }else { nouvelElement.textContent = "session: " + other + " - at: " + time + " - on: " + date + "   ";
        };
    nouvelElement.appendChild(button);
    sessionsList.appendChild(nouvelElement);
    form.reset();

    button.addEventListener("click", function(){
        nouvelElement.remove();
    });
});
