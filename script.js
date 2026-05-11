function sendCommand() {
    let command = document.getElementById("commandInput").value;

    fetch("/process", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ command: command })
    })
    .then(res => res.json())
    .then(data => {
        window.open(data.url, "_blank");
    });
}
function startVoice() {
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();

    recognition.lang = "en-US";
    recognition.start();

    document.getElementById("status").innerText = "Listening...";

    recognition.onresult = function(event) {
        let speechText = event.results[0][0].transcript;

        document.getElementById("status").innerText = "You said: " + speechText;

        document.getElementById("commandInput").value = speechText;

        sendCommand();
    };

    recognition.onerror = function() {
        document.getElementById("status").innerText = "Error in voice recognition";
    };
}   