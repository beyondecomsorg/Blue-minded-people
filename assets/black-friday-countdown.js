class BlackFridayCountdown extends HTMLElement {
  #interval;

  connectedCallback() {
    const schedule = this.querySelector('.black-friday-countdown__schedule');
    const status = this.querySelector('[data-sale-status]');
    const timer = this.querySelector('[role="timer"]');
    const digits = this.querySelectorAll('[data-countdown-value]');
    const start = Date.parse(this.dataset.start);
    const hasTimeZone = /(?:Z|[+-]\d{2}:\d{2})$/i.test(this.dataset.start);

    if (!hasTimeZone || !Number.isFinite(start)) {
      schedule.hidden = true;
      return;
    }

    const update = () => {
      const remaining = Math.ceil((start - Date.now()) / 1000);

      if (remaining <= 0) {
        status.textContent = 'Sale is live';
        timer.hidden = true;
        window.clearInterval(this.#interval);
        return;
      }

      const values = [
        Math.floor(remaining / 86400),
        Math.floor(remaining / 3600) % 24,
        Math.floor(remaining / 60) % 60,
        remaining % 60,
      ];

      digits.forEach((digit, index) => {
        const value = String(values[index]).padStart(2, '0');
        if (digit.textContent !== value) digit.textContent = value;
      });
    };

    update();
    if (!timer.hidden) this.#interval = window.setInterval(update, 250);
  }

  disconnectedCallback() {
    window.clearInterval(this.#interval);
  }
}

customElements.define('black-friday-countdown', BlackFridayCountdown);
