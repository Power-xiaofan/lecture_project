(function () {
  'use strict';

  const TOTAL_SECONDS = 60;

  const timerEl = document.getElementById('timer');
  const startBtn = document.getElementById('start-btn');
  const resetBtn = document.getElementById('reset-btn');

  let remaining = TOTAL_SECONDS;
  let intervalId = null;

  function render() {
    timerEl.textContent = String(remaining);
  }

  function stop() {
    if (intervalId !== null) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }

  function start() {
    if (intervalId !== null) {
      return; // 已在倒计时中，避免重复启动导致多个定时器叠加
    }
    if (remaining === 0) {
      remaining = TOTAL_SECONDS; // 结束后点击开始，从 60 重新倒计时
    }
    intervalId = setInterval(function () {
      remaining -= 1;
      if (remaining <= 0) {
        remaining = 0;
        stop();
      }
      render();
    }, 1000);
    render();
  }

  function reset() {
    stop();
    remaining = TOTAL_SECONDS;
    render();
  }

  startBtn.addEventListener('click', start);
  resetBtn.addEventListener('click', reset);

  render();
})();
