let amOrpm = "A.M.";
window.addEventListener("load", function () {
  const searchParams = window.location.search;
  if (!searchParams) {
    const url = new URL(window.location.href);
    url.searchParams.set("12hours", "true");
    window.history.replaceState({}, "", url);
  }
  if (new URLSearchParams(searchParams).get("fontsize")) {
    document.getElementById("clock").style.fontSize = new URLSearchParams(searchParams).get("fontsize") + "px";
  }

  if (new URLSearchParams(searchParams).get("backgroundcolor")) {
    document.getElementById("Background").style.backgroundColor = decodeURIComponent(new URLSearchParams(searchParams).get("backgroundcolor"));
  }


  if (new URLSearchParams(searchParams).get("textcolor")) {
    document.getElementById("clock").style.color = decodeURIComponent(new URLSearchParams(searchParams).get("textcolor"));
  }

  if (new URLSearchParams(searchParams).get("customcss")) {
    document.getElementById("customCSSInject").innerText = decodeURIComponent(new URLSearchParams(searchParams).get("customcss"));
    setTimeout(function () {
      if (cssEditor) {
        cssEditor.session.setValue(decodeURIComponent(new URLSearchParams(searchParams).get("customcss")));
      }
    }, 100);
    setTimeout(function () {
      if (cssEditor) {
        cssEditor.session.setValue(decodeURIComponent(new URLSearchParams(searchParams).get("customcss")));
      }
    }, 1000);
  }


  if (new URLSearchParams(searchParams).get("displaymode") == "true" || new URLSearchParams(searchParams).get("embed") == "true" || window.parent != window.self) {
    document.getElementsByClassName("topBar")[0].remove();
    document.getElementById("themeSelectorPopup").style.display = "none";
  }

  if (new URLSearchParams(searchParams).get("displaymode") == "true") {
    document.body.style.cursor = "none";
    document.addEventListener("click", function () {
      document.body.requestFullscreen();
    });
    document.addEventListener("contextmenu", function (e) {
      e.preventDefault();
      document.body.requestFullscreen();
    });
    document.addEventListener("keydown", function (e) {
      e.preventDefault();
    });

    document.addEventListener("fullscreenchange", function (e) {
      console.log(e.key);
      if (!document.fullscreenElement) {
        const url = new URL(window.location.href);
        url.searchParams.delete("displaymode");
        window.location.href = url;
      }
    });
  }

});
function updateClock() {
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
  document.getElementById("clock").innerHTML = timeString;

}

function updateEmbedURLDisplay() {
  const url = new URL(window.location.href);
  url.searchParams.set("embed", "true");
  const embedURLSearchParams = url.searchParams;
  document.getElementById("embedURLDisplay").textContent = `<iframe src="${window.location.protocol}//${window.location.hostname}${window.location.port ? ":" + window.location.port : ""}${window.location.pathname}?${embedURLSearchParams}" style="border:none"></iframe>`;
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

  updateEmbedURLDisplay();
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
  updateEmbedURLDisplay();
});

document.getElementById("backgroundColorSelector").addEventListener("input", function () {
  const url = new URL(window.location.href);
  url.searchParams.set("backgroundcolor", encodeURIComponent(this.value));
  window.history.replaceState({}, "", url);
  document.getElementById("Background").style.backgroundColor = this.value;
  updateEmbedURLDisplay();
});

document.getElementById("textColorSelector").addEventListener("input", function () {
  const url = new URL(window.location.href);
  url.searchParams.set("textcolor", encodeURIComponent(this.value));
  window.history.replaceState({}, "", url);
  document.getElementById("clock").style.color = this.value;
  updateEmbedURLDisplay();
});

let cssEditor = ace.edit("cssEditor");
cssEditor.setTheme("ace/theme/chrome");
cssEditor.session.setMode("ace/mode/css");
document.getElementById('cssEditor').style.fontSize = '12px';

cssEditor.session.setValue("/* Custom CSS */\n\n#Background {\n/* CSS Control the Background */\n\n}\n\n#clock {\n/* CSS Control the Clock Font */\n\n}");

document.getElementById("saveCSS").addEventListener("click", function () {
  const customCSSValue = cssEditor.getValue();
  const url = new URL(window.location.href);
  url.searchParams.set("customcss", encodeURIComponent(customCSSValue));
  window.history.replaceState({}, "", url);
  if (!customCSSValue || customCSSValue == "" || customCSSValue == "/* Custom CSS */\n\n#Background {\n/* CSS Control the Background */\n\n}\n\n#clock {\n/* CSS Control the Clock Font */\n\n}") {
    console.log("9");
    const url = new URL(window.location.href);
    url.searchParams.delete("customcss");
    window.history.replaceState({}, "", url);
  }
  document.getElementById("customCSSInject").innerText = customCSSValue;
  updateEmbedURLDisplay();
});

document.getElementById("textSizePreviewLabel").textContent = `Size: ${document.getElementById("textSizeSelectSlider").value}px`;

document.getElementById("textSizeSelectSlider").addEventListener("input", function () {
  const url = new URL(window.location.href);
  url.searchParams.set("fontsize", encodeURIComponent(this.value));
  window.history.replaceState({}, "", url);
  document.getElementById("textSizePreviewLabel").textContent = `Size: ${this.value.toString().padStart(3, "0")}px`;
  document.getElementById("clock").style.fontSize = `${this.value}px`;
  updateEmbedURLDisplay();
});

let isSettingsOpened = false;
document.getElementById("themeSelectorPopup").style.top = "-1000px";

document.getElementById("settingsButton").addEventListener("click", function () {
  document.getElementById("themeSelectorPopup").style.transition = "0.1s";

  if (!isSettingsOpened) {
    isSettingsOpened = true;
    document.getElementById("themeSelectorPopup").style.top = "56px";
    document.getElementById("settingsButton").textContent = "Close";
  } else {
    isSettingsOpened = false;
    document.getElementById("themeSelectorPopup").style.top = "-1000px";
    document.getElementById("settingsButton").textContent = "Settings";
  }
  updateEmbedURLDisplay();
});

document.getElementById("openDisplayModeBtn").addEventListener("click", function () {
  const url = new URL(window.location.href);
  url.searchParams.set("displaymode", "true");
  const prompt = confirm(`Activate Display Mode\n- Keyboard Shortcut will be disable\n- Cursor will be hide\n- Contextmenu will be disable\n----\n- Press anywhere to launch full screen\n- You can press ESC or Escape to exit.`);
  if (prompt) {
    window.location.href = url;
  }
});