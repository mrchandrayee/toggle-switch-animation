# Toggle Switch Animation

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/toggle-switch-animation/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A runnable recreation of the 13.27-second screen recording.

## Visible CSS extracted from the video
The following declarations are legible in the editor recording and have been retained:

```css
body {
  background: #111;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
}

.switch {
  position: relative;
  display: inline-block;
  width: 100px;
  height: 50px;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #444;
  transition: .4s;
  border-radius: 34px;
}

.slider::before {
  position: absolute;
  content: "";
  height: 40px;
  width: 40px;
  left: 4px;
  bottom: 4px;
  background-color: white;
  transition: .4s;
  border-radius: 50%;
}

input:checked + .slider {
  background-color: #00e1ff;
  box-shadow: 0 0 20px #00e1ff;
}

input:checked + .slider::before {
  transform: translateX(50px);
}
```

## Included functionality
- Native checkbox-based switch.
- Off state: dark grey track and white circular knob on the left.
- On state: cyan track with neon glow and knob slides right.
- Accessible keyboard operation and visible focus ring.
- ON/OFF status text and Reset button (small convenience additions).

## Run
Extract the ZIP and open `index.html` in a modern browser. No dependencies or build step are required.

## Files
- `index.html` — switch markup
- `style.css` — extracted and completed CSS animation
- `script.js` — status text and reset behavior
- `README.md` — extracted CSS and setup notes

## Source fidelity
The screen recording exposes most of the core CSS rules, which have been transcribed above. It does not clearly show the full HTML or JavaScript editor contents, so the markup and tiny status/reset script are supplied to make the switch a complete runnable project. No claim is made that hidden source code was recovered byte-for-byte.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
