[README (1).md](https://github.com/user-attachments/files/36850356/README.1.md)
# 🎨 ColourCraft – Colour Palette Generator

**ColourCraft** is a responsive web-based colour palette generator that helps users create, customise, save and export beautiful colour combinations.


## 🌐 Live Demo

- **Primary Deployment (Netlify):** https://colour-palette-generator18.netlify.app/
- **Backup Deployment (Vercel):** https://colour-palette-generator-colour-pal.vercel.app/

## ✨ Features

- Generate five harmonious colours at once.
- Five colour harmony modes:
  - Analogous
  - Complementary
  - Triadic
  - Tetradic
  - Monochromatic
- Adjust Hue, Saturation and Brightness.
- Lock individual colours while generating palettes.
- Copy HEX, RGB and HSL colour codes.
- Generate 11 shades and tints.
- WCAG contrast checker for colour accessibility.
- Colour blindness previews:
  - Protanopia
  - Deuteranopia
  - Tritanopia
- Save, rename, reload and delete palettes.
- Export palettes as CSS, JSON and PNG.
- Generate shareable palette links.
- Keyboard shortcuts:
  - `Space` – Generate a new palette.
  - `L` – Lock or unlock all colours.
 - These shortcuts make palette generation and colour locking faster and easier.
- Offline support using a Service Worker.
- Responsive design for mobile, tablet and desktop.


## 📸 Screenshots

### Home Page
![ColourCraft Home Page](colour-palette-generator/assets/images/homepage.png)

### Adjustable Colour Controls
![Adjustable Colour Controls](colour-palette-generator/assets/images/interface.png)

### WCAG Contrast Checker
![Contrast Checker](colour-palette-generator/assets/images/interface%281%29.png)

### Additional Interface Features
![Additional Features](colour-palette-generator/assets/images/interface%282%29.png)


## 🛠️ Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- Local Storage
- Service Workers
- HTML Canvas API

## 📁 Project Structure

```text
colour-palette-generator/
│
├── index.html
├── sw.js
│
├── css/
│   ├── style.css
│   └── responsive.css
│
├── js/
│   ├── app.js
│   ├── storage.js
│   └── ui.js
│
├── assets/
│   ├── images/
│   ├── icons/
│   └── fonts/
│
├── data/
├── pages/
│
├── README.md
├── .gitignore
├── netlify.toml
└── vercel.json
```

## 🚀 How to Run the Project

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Open `index.html` using the Live Server extension.
4. The ColourCraft website will open in your browser.

## 📱 Responsive Design

The website is designed to work on different screen sizes:

- Mobile: 375px
- Tablet: 768px
- Laptop: 1024px
- Desktop: 1440px

## 💾 Data Storage

Saved palettes are stored in the browser using Local Storage. The application also uses a Service Worker to support offline access after the required files have been cached.

## 👨‍💻 Developer

**Name:** SUHAS R C

**Project:** ColourCraft – Colour Palette Generator

**Category:** Design Tool

## 📄 License

This project was developed for educational purposes.
