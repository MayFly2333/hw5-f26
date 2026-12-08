var video;

window.addEventListener("load", function() {

    // Page Load
    console.log("Good job opening the window");
    video = document.querySelector("#player1");
    video.autoplay = false;
    video.loop = false;

    // Play Button
    document.querySelector("#play").addEventListener("click", function() {
        video.play();
        document.querySelector("#volume").textContent = video.volume * 100 + "%";
    });

    // Pause Button
    document.querySelector("#pause").addEventListener("click", function() {
        video.pause();
    });

    // Slow Down
    document.querySelector("#slower").addEventListener("click", function() {
        video.playbackRate *= 0.9;
        console.log(video.playbackRate);
    });

    // Speed Up
    document.querySelector("#faster").addEventListener("click", function() {
        video.playbackRate /= 0.9;
        console.log(video.playbackRate);
    });

    // Skip Ahead
    document.querySelector("#skip").addEventListener("click", function() {
        if (video.currentTime + 10 > video.duration) {
            video.currentTime = 0;
        } else {
            video.currentTime += 10;
        }
        console.log(video.currentTime);
    });	

    // Mute
    document.querySelector("#mute").addEventListener("click", function() {
        if (video.muted) {
            video.muted = false;
            document.querySelector("#mute").textContent = "Mute";
        } else {
            video.muted = true;
            document.querySelector("#mute").textContent = "Unmute";
        }
    });	

    // Volume Slider
    document.querySelector("#slider").addEventListener("input", function() {
        video.volume = document.querySelector("#slider").value / 100;
        document.querySelector("#volume").textContent = video.volume * 100 + "%";
    });	
	
	// Styled
    document.querySelector("#vintage").addEventListener("click", function() {
        video.classList.add("oldSchool");
    });

    // Original
    document.querySelector("#orig").addEventListener("click", function() {
        video.classList.remove("oldSchool");
    });	
});