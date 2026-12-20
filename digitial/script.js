let amOrpm = "A.M.";
window.addEventListener("load", function () {
  if (!window.location.search) {
    const url = new URL(window.location.href);
    url.searchParams.set("12hours", "true");
    window.history.replaceState({}, "", url);
  }
});
function updateClock() {
  if (window.parent != window.self) {
    document.getElementsByClassName("topBar")[0].style.display = "none";
  }

  const urlSearchParams = new URLSearchParams(window.location.search);
  let twelveHours = urlSearchParams.get("12hours");
  let showSeconds = urlSearchParams.get("showSeconds");

  var now = new Date();
  var hours = now.getHours();
  var minutes = now.getMinutes();
  var seconds = now.getSeconds();
  if (twelveHours == "true") {
    if (hours > 12) {
      hours = hours - 12;
      amOrpm = "P.M.";
    }
    var timeString = "<span style='font-family:DigitialClock;'>" + hours.toString().padStart(2, "0") + "</span>:<span style='font-family:DigitialClock;'>" + minutes.toString().padStart(2, "0") + "</span>";

  } else {
    var timeString = `<span style='font-family:DigitialClock;'>${hours.toString().padStart(2, "0")}</span>:<span style='font-family:DigitialClock;'>${minutes.toString().padStart(2, "0")}</span>`;
    if (!document.getElementById("twelveAndTwentyFourHoursCheckbox").checked) {
      document.getElementById("twelveAndTwentyFourHoursCheckbox").checked = true;
    }
  }
  if (showSeconds == "true") {
    timeString += `:<span style='font-family:DigitialClock;'>${seconds.toString().padStart(2, "0")}</span>`;
    if (!document.getElementById("showSecondsCheckbox").checked) {
      document.getElementById("showSecondsCheckbox").checked = true;
    }
  }
  if (twelveHours == "true") {
    timeString += ` ${amOrpm}`;
  }
  document.title = timeString;
  document.getElementById("clock").innerHTML = timeString;
}

setInterval(function () {
  updateClock();
}, 100);
updateClock();

document.getElementById("twelveAndTwentyFourHoursCheckbox").addEventListener("change", function () {
  if (this.checked) {
    const url = new URL(window.location.href);
    url.searchParams.set("12hours", "false");
    window.history.replaceState({}, "", url);
  } else {
    const url = new URL(window.location.href);
    url.searchParams.set("12hours", "true");
    window.history.replaceState({}, "", url);

  }
});

document.getElementById("showSecondsCheckbox").addEventListener("change", function () {
  if (this.checked) {
    const url = new URL(window.location.href);
    url.searchParams.set("showSeconds", "true");
    window.history.replaceState({}, "", url);
  } else {
    const url = new URL(window.location.href);
    url.searchParams.set("showSeconds", "false");
    window.history.replaceState({}, "", url);

  }
});

document.getElementById("backgroundColorSelector").addEventListener("change", function () {
  document.getElementById("Background").style.backgroundColor = this.value;
});

document.getElementById("textColorSelector").addEventListener("change", function () {
  document.getElementById("clock").style.color = this.value;
});

let cssEditor = ace.edit("cssEditor");
cssEditor.setTheme("ace/theme/chrome");
cssEditor.session.setMode("ace/mode/css");
document.getElementById('cssEditor').style.fontSize = '12px';

cssEditor.on("change", function () {
  const customCSSValue = cssEditor.getValue().toString();
  const blob = new Blob([customCSSValue]);
  const customCSSURL = URL.createObjectURL(blob);
  document.getElementById("customCSSInject").href = customCSSURL;
});
