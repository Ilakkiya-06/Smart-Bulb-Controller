# 💡 Smart Bulb Controller

## 📌 Project Overview

The Smart Bulb Controller is a React.js application that simulates the operation of a smart home light bulb. Users can turn the bulb ON/OFF, adjust brightness, change bulb color, set an automatic OFF timer, view power consumption, monitor usage count, and switch between Light and Dark themes.

---

## 🚀 Features

- 💡 Bulb ON/OFF Control
- 🔘 Toggle Button
- 🌞 Brightness Control (0–100%)
- 🎨 Color Selection
  - Yellow
  - White
  - Blue
  - Green
  - Red
- ⚡ Power Consumption Display
- ⏱️ Auto OFF Timer
- 📊 Usage Counter
- 🌙 Light/Dark Theme
- 📱 Responsive User Interface

---

## 🛠️ Technology Stack

- React.js
- JavaScript (ES6)
- HTML5
- CSS3

---

## 📂 Project Structure

```
src
│
├── components
│   ├── Bulb.js
│   ├── Controls.js
│   ├── BrightnessSlider.js
│   ├── ColorSelector.js
│   ├── PowerDisplay.js
│   ├── Timer.js
│   └── ThemeSwitcher.js
│
├── App.js
├── App.css
└── index.js
```

---

## ⚙️ Installation

1. Clone the repository

```
git clone <repository-url>
```

2. Navigate to the project folder

```
cd smart-bulb-controller
```

3. Install dependencies

```
npm install
```

4. Start the application

```
npm start
```

The application will open at:

```
http://localhost:3000
```

---

## 📋 Validation Rules

- Brightness can be adjusted only when the bulb is ON.
- Color can be changed only when the bulb is ON.
- Auto OFF timer turns the bulb OFF automatically.
- Timer is cancelled when the bulb is switched OFF manually.
- Brightness range is limited from 0 to 100.

---

## ⚡ Power Consumption

Power consumption is calculated based on the selected brightness level.

Example:

```
Power = Brightness × 0.1 Watts
```

---

## 📸 Output

The application provides:

- Interactive Smart Bulb
- Brightness Adjustment
- Multiple Color Selection
- Power Consumption Display
- Usage Counter
- Auto OFF Timer
- Light/Dark Theme

---

## 🎯 Learning Outcomes

This project demonstrates:

- React Functional Components
- React Hooks (useState, useEffect)
- State Management
- Event Handling
- Component Communication using Props
- Conditional Rendering
- Responsive Web Design

---

## 👨‍💻 Author

**Ilakkiya G**

React.js Internship Project