"use strict";

const app = {
  timer: null,
  body: null,
  timeEl: null,
  hexEl: null,
  navButtons: [],

  init: function () {
    document.body.classList.add("js-enabled");

    this.body = document.body;
    this.timeEl = document.getElementById("time");
    this.hexEl = document.getElementById("hex");
    this.navButtons = Array.from(document.querySelectorAll(".nav"));

    this.navButtons.forEach((button) => {
      button.addEventListener("click", (e) => this.navigate(e));
    });

    this.parseTime();
    this.timer = setInterval(() => {
      this.parseTime();
    }, 1000);
  },

  navigate: function (e) {
    e.preventDefault();
    const target = e.currentTarget;
    const show = target.dataset.show;

    this.navButtons.forEach((button) => {
      const isActive = button === target;
      button.classList.toggle("on", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    this.toggleView(show);
  },

  toggleView: function (which) {
    const showTime = which === "time";
    this.timeEl.classList.toggle("on", showTime);
    this.timeEl.setAttribute("aria-hidden", String(!showTime));
    this.hexEl.classList.toggle("on", !showTime);
    this.hexEl.setAttribute("aria-hidden", String(showTime));
  },

  toHexByte: function (value, max) {
    return Math.round((value / max) * 255).toString(16).padStart(2, "0");
  },

  parseTime: function () {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    const timeStr = [hours, minutes, seconds]
      .map((unit) => String(unit).padStart(2, "0"))
      .join(":");

    const hexStr =
      this.toHexByte(hours, 24) +
      this.toHexByte(minutes, 60) +
      this.toHexByte(seconds, 60);

    this.showVals(timeStr, hexStr);
  },

  changeBG: function (hexStr) {
    const color = "#" + hexStr;
    this.body.style.background = color;
    this.body.style.background =
      "radial-gradient(ellipse at center, #cccccc 0%, " + color + " 100%)";
  },

  showVals: function (timeStr, hexStr) {
    this.timeEl.textContent = timeStr;
    this.timeEl.dateTime = timeStr;
    this.hexEl.textContent = hexStr;
    this.changeBG(hexStr);
  }
};

app.init();
