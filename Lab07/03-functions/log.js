// log.js – copies everything printed with console.log onto the page,
// into the box with id="console". You do not need to change this file.
(function () {
  const show = (value) =>
    value === undefined ? "undefined"
      : typeof value === "object" && value !== null ? JSON.stringify(value)
      : String(value);

  function write(text, isError) {
    const box = document.getElementById("console");
    if (!box) return;
    const line = document.createElement("div");
    line.textContent = text;
    if (isError) line.className = "error-line";
    box.append(line);
  }

  const originalLog = console.log;
  console.log = function (...values) {
    originalLog.apply(console, values);
    write(values.map(show).join(" "), false);
  };

  window.addEventListener("error", (event) => write(event.message, true));
})();
