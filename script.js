
const channelInput = document.getElementById("channel");
const playBtn = document.getElementById("playBtn");

const playerContainer = document.getElementById("playerContainer");
const channelName = document.getElementById("channelName");

function playLive() {

    const channel = channelInput.value.trim();


    if (!channel) {
        alert("لطفاً نام کانال را وارد کنید!");
        channelInput.focus();
        return;
    }


    if (!/^[a-zA-Z0-9_-]+$/.test(channel)) {
        alert("نام کانال معتبر نیست!");
        return;
    }


    const iframe = document.createElement("iframe");

    iframe.src = `https://www.aparat.com/embed/live/${encodeURIComponent(channel)}`;
    iframe.allowFullscreen = true;
    iframe.setAttribute("allow", "autoplay; fullscreen");
    iframe.setAttribute("title", `Aparat Live - ${channel}`);


    playerContainer.innerHTML = "";
    playerContainer.appendChild(iframe);


    channelName.textContent = channel;

}


playBtn.addEventListener("click", playLive);


channelInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        playLive();
    }

});
