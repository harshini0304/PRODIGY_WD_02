let timer;
    let isRunning = false;
    let seconds = 0, minutes = 0, hours = 0;
    
    function updateDisplay() {
      let h = hours < 10 ? "0" + hours : hours;
      let m = minutes < 10 ? "0" + minutes : minutes;
      let s = seconds < 10 ? "0" + seconds : seconds;
      document.getElementById("display").innerText = `${h}:${m}:${s}`;
    }

    function startStop() {
      if (!isRunning) {
        isRunning = true;
        timer = setInterval(() => {
          seconds++;
          if (seconds == 60) { seconds = 0; minutes++; }
          if (minutes == 60) { minutes = 0; hours++; }
          updateDisplay();
        }, 1000);
        event.target.innerText = "Pause";
      } else {
        isRunning = false;
        clearInterval(timer);
        event.target.innerText = "Start";
      }
    }

    function reset() {
      clearInterval(timer);
      isRunning = false;
      seconds = minutes = hours = 0;
      updateDisplay();
      document.getElementById("laps").innerHTML = "";
      document.querySelector(".buttons button").innerText = "Start";
    }

    function lap() {
      if (isRunning) {
        let lapTime = document.createElement("div");
        lapTime.className = "lap";
        lapTime.innerText = document.getElementById("display").innerText;
        document.getElementById("laps").prepend(lapTime);
      }
    }