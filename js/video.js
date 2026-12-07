const video = document.querySelector("#player1");
const slider = document.querySelector("#slider");
const volume = document.querySelector("#volume");
const muteButton = document.querySelector("#mute");

/* Source from: https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement */
video.autoplay = false;
video.loop = false;

/* Source from: https://developer.mozilla.org/en-US/docs/Web/API/HTMLTrackElement/src */
document.querySelector("track").src = "assets/band.vtt";

function updateVolume() {
	video.volume = slider.value / 100;
	volume.textContent = slider.value + "%";
}

window.addEventListener("load", function() {
	console.log("Good job opening the window");
	updateVolume();
});

document.querySelector("#play").addEventListener("click", function() {
	video.play();
	updateVolume();
});

document.querySelector("#pause").addEventListener("click", function() {
	video.pause();
});

document.querySelector("#slower").addEventListener("click", function() {
	video.playbackRate = video.playbackRate * 0.9;
	console.log("Playback speed: " + video.playbackRate);
});

document.querySelector("#faster").addEventListener("click", function() {
	video.playbackRate = video.playbackRate / 0.9;
	console.log("Playback speed: " + video.playbackRate);
});

document.querySelector("#skip").addEventListener("click", function() {
	if (video.duration > 0) {
		const nextTime = video.currentTime + 10;
		if (nextTime > video.duration) {
			video.currentTime = 0;
		} else {
			video.currentTime = nextTime;
		}
	}
	console.log("Current time: " + video.currentTime);
});

muteButton.addEventListener("click", function() {
	if (video.muted === false) {
		video.muted = true;
		muteButton.textContent = "Unmute";
	} else {
		video.muted = false;
		muteButton.textContent = "Mute";
	}
});

slider.addEventListener("input", updateVolume);

/* Source from: https://developer.mozilla.org/en-US/docs/Web/API/Element/className */
document.querySelector("#vintage").addEventListener("click", function() {
	video.className = "video oldSchool";
});

document.querySelector("#orig").addEventListener("click", function() {
	video.className = "video";
});
