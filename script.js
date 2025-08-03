class SleekStopwatch {
  constructor() {
    this.display = document.getElementById("stopwatch-time");
    this.startBtn = document.getElementById("start-btn");
    this.stopBtn = document.getElementById("stop-btn");
    this.lapBtn = document.getElementById("lap-btn");
    this.resetBtn = document.getElementById("reset-btn");
    this.lapList = document.getElementById("lap-list");

    this.timer = null;
    this.startTime = 0;
    this.elapsedTime = 0;
    this.lapCount = 0;

    this.startBtn.addEventListener("click", () => this.start());
    this.stopBtn.addEventListener("click", () => this.stop());
    this.lapBtn.addEventListener("click", () => this.recordLap());
    this.resetBtn.addEventListener("click", () => this.reset());
  }

  formatTime(time) {
    const milliseconds = Math.floor((time % 1000) / 10);
    const seconds = Math.floor((time / 1000) % 60);
    const minutes = Math.floor((time / (1000 * 60)) % 60);
    const hours = Math.floor(time / (1000 * 60 * 60));

    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(milliseconds).padStart(2, '0')}`;
  }

  updateDisplay(time) {
    this.display.textContent = this.formatTime(time);
  }

  start() {
    this.startTime = Date.now() - this.elapsedTime;
    this.timer = setInterval(() => {
      this.elapsedTime = Date.now() - this.startTime;
      this.updateDisplay(this.elapsedTime);
    }, 10);

    this.startBtn.disabled = true;
    this.stopBtn.disabled = false;
    this.lapBtn.disabled = false;
    this.resetBtn.disabled = false;
  }

  stop() {
    clearInterval(this.timer);
    this.timer = null;
    this.startBtn.disabled = false;
    this.stopBtn.disabled = true;
    this.lapBtn.disabled = true;
  }

  reset() {
    clearInterval(this.timer);
    this.timer = null;
    this.elapsedTime = 0;
    this.lapCount = 0;
    this.updateDisplay(this.elapsedTime);
    this.lapList.innerHTML = '';
    this.startBtn.disabled = false;
    this.stopBtn.disabled = true;
    this.lapBtn.disabled = true;
    this.resetBtn.disabled = true;
  }

  recordLap() {
    this.lapCount++;
    const lapTime = this.formatTime(this.elapsedTime);
    const lapItem = document.createElement("li");
    lapItem.innerHTML = `<span>Lap ${this.lapCount}</span><span>${lapTime}</span>`;
    this.lapList.prepend(lapItem);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new SleekStopwatch();
});
