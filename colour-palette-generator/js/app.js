
const generateButton = document.getElementById("generate-btn");
const harmonySelect = document.getElementById("harmony");

// Convert HSL colour into HEX
function hslToHex(h, s, l) {
    s /= 100;
    l /= 100;

    const a = s * Math.min(l, 1 - l);

    const f = n => {
        const k = (n + h / 30) % 12;

        const color = l - a * Math.max(
            -1,
            Math.min(k - 3, 9 - k, 1)
        );

        return Math.round(255 * color)
            .toString(16)
            .padStart(2, "0");
    };

    return "#" + f(0) + f(8) + f(4);
}

// Generate colours based on selected harmony
function generatePalette() {

    const baseHue = Math.floor(Math.random() * 360);

    const harmony = harmonySelect.value;

    let hueValues = [];

    if (harmony === "analogous") {
        hueValues = [-40, -20, 0, 20, 40];
    }

    else if (harmony === "complementary") {
        hueValues = [0, 180, 0, 180, 0];
    }

    else if (harmony === "triadic") {
        hueValues = [0, 120, 240, 120, 0];
    }

    else if (harmony === "tetradic") {
        hueValues = [0, 90, 180, 270, 0];
    }

    else if (harmony === "monochromatic") {
        hueValues = [0, 0, 0, 0, 0];
    }

    const swatches = document.querySelectorAll(".swatch");

    swatches.forEach(function(swatch, index) {

    if (swatch.classList.contains("locked")) {
        return;
    }

        const hue = (baseHue + hueValues[index] + 360) % 360;

        let saturation = 65;
        let lightness = 50;

        if (harmony === "monochromatic") {
            lightness = [25, 38, 50, 65, 80][index];
        }

        const color = hslToHex(
            hue,
            saturation,
            lightness
        );
        // Update RGB and HSL values
const rgb = hslToRgb(hue, saturation, lightness);

swatch.querySelector(".rgb-code").textContent =
    `RGB: ${rgb.r}, ${rgb.g}, ${rgb.b}`;

swatch.querySelector(".hsl-code").textContent =
    `HSL: ${hue}, ${saturation}%, ${lightness}%`;

        swatch.style.backgroundColor = color;

        swatch.querySelector("span").textContent =
            color.toUpperCase();

    });
}

// Generate palette when button is clicked
generateButton.addEventListener("click", generatePalette);
// Lock and unlock individual colours
document.querySelectorAll(".lock-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        const swatch = button.parentElement;

        swatch.classList.toggle("locked");

        if (swatch.classList.contains("locked")) {
            button.textContent = "🔒 Locked";
        } else {
            button.textContent = "🔓 Lock";
        }

    });

});
// Copy HEX colour when clicked
document.querySelectorAll(".hex-code").forEach(function(hex) {
    hex.addEventListener("click", function() {
        const color = hex.textContent;

        navigator.clipboard.writeText(color).then(function() {
            hex.textContent = "Copied!";

            setTimeout(function() {
                hex.textContent = color;
            }, 1000);
        });
    });
});
// Convert HSL to RGB
function hslToRgb(h, s, l) {
    s /= 100;
    l /= 100;

    const a = s * Math.min(l, 1 - l);

    const f = n => {
        const k = (n + h / 30) % 12;
        const color = l - a * Math.max(
            -1,
            Math.min(k - 3, 9 - k, 1)
        );

        return Math.round(255 * color);
    };

    return {
        r: f(0),
        g: f(8),
        b: f(4)
    };
}
// Copy RGB colour when clicked
document.querySelectorAll(".rgb-code").forEach(function(rgb) {
    rgb.addEventListener("click", function() {
        const color = rgb.textContent;

        navigator.clipboard.writeText(color).then(function() {
            rgb.textContent = "Copied!";

            setTimeout(function() {
                rgb.textContent = color;
            }, 1000);
        });
    });
});

// Copy HSL colour when clicked
document.querySelectorAll(".hsl-code").forEach(function(hsl) {
    hsl.addEventListener("click", function() {
        const color = hsl.textContent;

        navigator.clipboard.writeText(color).then(function() {
            hsl.textContent = "Copied!";

            setTimeout(function() {
                hsl.textContent = color;
            }, 1000);
        });
    });
});
// Generate 11 shades and tints
const shadesButton = document.getElementById("shades-btn");

shadesButton.addEventListener("click", function() {

    const firstSwatch = document.querySelector(".swatch");
    const hexColor = firstSwatch.querySelector(".hex-code").textContent;

    const cleanHex = hexColor.replace("#", "");

    const r = parseInt(cleanHex.substring(0, 2), 16);
    const g = parseInt(cleanHex.substring(2, 4), 16);
    const b = parseInt(cleanHex.substring(4, 6), 16);

    const shadesPalette = document.getElementById("shades-palette");
    shadesPalette.innerHTML = "";

    for (let i = 0; i < 11; i++) {

       let newR, newG, newB;

if (i <= 5) {
    const factor = (5 - i) / 5;

    newR = Math.round(r * factor);
    newG = Math.round(g * factor);
    newB = Math.round(b * factor);
} else {
    const factor = (i - 5) / 5;

    newR = Math.round(r + (255 - r) * factor);
    newG = Math.round(g + (255 - g) * factor);
    newB = Math.round(b + (255 - b) * factor);
}

        const newColor = "#" +
            newR.toString(16).padStart(2, "0") +
            newG.toString(16).padStart(2, "0") +
            newB.toString(16).padStart(2, "0");

        const shadeBox = document.createElement("div");
        shadeBox.className = "shade-box";
shadeBox.style.backgroundColor = newColor;
shadeBox.textContent = newColor.toUpperCase();

// Automatically adjust text colour
const brightness = (newR * 299 + newG * 587 + newB * 114) / 1000;

shadeBox.style.color = brightness > 140 ? "#000000" : "#FFFFFF";

        shadesPalette.appendChild(shadeBox);
    }
});
// WCAG Contrast Checker
const checkContrastButton = document.getElementById("check-contrast-btn");

checkContrastButton.addEventListener("click", function() {

    const textColor = document.getElementById("text-color").value;
    const backgroundColor = document.getElementById("background-color").value;

    // Convert HEX to RGB
    function hexToRgb(hex) {
        return {
            r: parseInt(hex.substring(1, 3), 16),
            g: parseInt(hex.substring(3, 5), 16),
            b: parseInt(hex.substring(5, 7), 16)
        };
    }

    // Calculate relative luminance
    function getLuminance(color) {
        const rgb = hexToRgb(color);

        const values = [rgb.r, rgb.g, rgb.b].map(function(value) {
            value /= 255;

            return value <= 0.04045
                ? value / 12.92
                : Math.pow((value + 0.055) / 1.055, 2.4);
        });

        return 0.2126 * values[0] +
               0.7152 * values[1] +
               0.0722 * values[2];
    }

    const lum1 = getLuminance(textColor);
    const lum2 = getLuminance(backgroundColor);

    const lighter = Math.max(lum1, lum2);
    const darker = Math.min(lum1, lum2);

    const ratio = (lighter + 0.05) / (darker + 0.05);

    // Update sample preview
    const preview = document.getElementById("contrast-preview");

    preview.style.color = textColor;
    preview.style.backgroundColor = backgroundColor;

    // Display contrast ratio
    document.getElementById("contrast-ratio").textContent =
        "Contrast Ratio: " + ratio.toFixed(2) + ":1";

    // WCAG accessibility results
    let result = "";

    if (ratio >= 7) {
        result = "AA: PASS | AAA: PASS (Normal and Large Text)";
    }
    else if (ratio >= 4.5) {
        result = "AA: PASS | AAA: FAIL (Normal Text)";
    }
    else if (ratio >= 3) {
        result = "AA: FAIL for Normal Text | AA: PASS for Large Text";
    }
    else {
        result = "AA: FAIL | AAA: FAIL";
    }

    document.getElementById("contrast-status").textContent = result;
});
// Colour Blindness Preview
const previewBlindnessButton = document.getElementById("preview-blindness-btn");

previewBlindnessButton.addEventListener("click", function() {

    const type = document.getElementById("blindness-type").value;
    const swatches = document.querySelectorAll(".swatch");
    const preview = document.getElementById("blindness-preview");

    preview.innerHTML = "";

    swatches.forEach(function(swatch) {

        const hex = swatch.querySelector(".hex-code").textContent;

        const r = parseInt(hex.substring(1, 3), 16);
        const g = parseInt(hex.substring(3, 5), 16);
        const b = parseInt(hex.substring(5, 7), 16);

        let newR = r;
        let newG = g;
        let newB = b;

        // Protanopia simulation
        if (type === "protanopia") {
            newR = 0.567 * r + 0.433 * g;
            newG = 0.558 * r + 0.442 * g;
        }

        // Deuteranopia simulation
        else if (type === "deuteranopia") {
            newR = 0.625 * r + 0.375 * g;
            newG = 0.7 * r + 0.3 * g;
        }

        // Tritanopia simulation
        else if (type === "tritanopia") {
            newG = 0.95 * g + 0.05 * b;
            newB = 0.433 * g + 0.567 * b;
        }

        const simulatedColor = `rgb(${Math.round(newR)}, ${Math.round(newG)}, ${Math.round(newB)})`;

        const box = document.createElement("div");
        box.className = "blindness-swatch";
        box.style.backgroundColor = simulatedColor;
        box.style.color = "#FFFFFF";
        box.textContent = simulatedColor;

        preview.appendChild(box);
    });
});
// Save and manage palettes using Local Storage

const savePaletteButton = document.getElementById("save-palette-btn");
const paletteNameInput = document.getElementById("palette-name");
const savedPalettesContainer = document.getElementById("saved-palettes");

// Get existing saved palettes
function getSavedPalettes() {
    return JSON.parse(localStorage.getItem("savedPalettes")) || [];
}

// Save a new palette
savePaletteButton.addEventListener("click", function() {

    const name = paletteNameInput.value.trim();

    if (!name) {
        alert("Please enter a palette name!");
        return;
    }

    const colours = Array.from(document.querySelectorAll(".swatch"))
        .map(swatch => swatch.querySelector(".hex-code").textContent.trim());

    const palettes = getSavedPalettes();

    palettes.push({
        id: Date.now(),
        name: name,
        colours: colours
    });

    localStorage.setItem("savedPalettes", JSON.stringify(palettes));

    paletteNameInput.value = "";

    displaySavedPalettes();

    alert("Palette saved successfully!");
});

// Display saved palettes
function displaySavedPalettes() {

    const palettes = getSavedPalettes();

    savedPalettesContainer.innerHTML = "";

    palettes.forEach(function(palette) {

        const card = document.createElement("div");
        card.className = "saved-palette";

        const title = document.createElement("h3");
        title.textContent = palette.name;
        card.appendChild(title);

        const coloursContainer = document.createElement("div");
        coloursContainer.className = "saved-colours";

        palette.colours.forEach(function(color) {
            const box = document.createElement("div");
            box.className = "saved-colour";
            box.style.backgroundColor = color;
            coloursContainer.appendChild(box);
        });

        card.appendChild(coloursContainer);

        const actions = document.createElement("div");
        actions.className = "saved-actions";

        // Reload button
        const loadButton = document.createElement("button");
        loadButton.textContent = "Reload";
        loadButton.addEventListener("click", function() {
            loadPalette(palette);
        });

        // Rename button
        const renameButton = document.createElement("button");
        renameButton.textContent = "Rename";
        renameButton.addEventListener("click", function() {

            const newName = prompt("Enter the new palette name:", palette.name);

            if (newName && newName.trim()) {
                palette.name = newName.trim();

                localStorage.setItem(
                    "savedPalettes",
                    JSON.stringify(palettes)
                );

                displaySavedPalettes();
            }
        });

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", function() {

            const updatedPalettes = getSavedPalettes()
                .filter(item => item.id !== palette.id);

            localStorage.setItem(
                "savedPalettes",
                JSON.stringify(updatedPalettes)
            );

            displaySavedPalettes();
        });

        actions.appendChild(loadButton);
        actions.appendChild(renameButton);
        actions.appendChild(deleteButton);

        card.appendChild(actions);
        savedPalettesContainer.appendChild(card);
    });
}

// Reload a saved palette
function loadPalette(palette) {

    const swatches = document.querySelectorAll(".swatch");

    swatches.forEach(function(swatch, index) {

        const color = palette.colours[index];

        swatch.style.backgroundColor = color;
        swatch.querySelector(".hex-code").textContent = color;

        const rgb = hexToRgbForSavedPalette(color);
        const hsl = rgbToHslForSavedPalette(rgb.r, rgb.g, rgb.b);

        swatch.querySelector(".rgb-code").textContent =
            `RGB: ${rgb.r}, ${rgb.g}, ${rgb.b}`;

        swatch.querySelector(".hsl-code").textContent =
            `HSL: ${hsl.h}, ${hsl.s}%, ${hsl.l}%`;
    });

    alert("Palette reloaded successfully!");
}

// HEX to RGB conversion
function hexToRgbForSavedPalette(hex) {
    const value = hex.replace("#", "");

    return {
        r: parseInt(value.substring(0, 2), 16),
        g: parseInt(value.substring(2, 4), 16),
        b: parseInt(value.substring(4, 6), 16)
    };
}

// RGB to HSL conversion
function rgbToHslForSavedPalette(r, g, b) {

    r /= 255;
    g /= 255;
    b /= 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);

    let h, s;
    const l = (max + min) / 2;

    if (max === min) {
        h = 0;
        s = 0;
    } else {
        const d = max - min;

        s = l > 0.5
            ? d / (2 - max - min)
            : d / (max + min);

        switch (max) {
            case r:
                h = (g - b) / d + (g < b ? 6 : 0);
                break;
            case g:
                h = (b - r) / d + 2;
                break;
            default:
                h = (r - g) / d + 4;
        }

        h *= 60;
    }

    return {
        h: Math.round(h),
        s: Math.round(s * 100),
        l: Math.round(l * 100)
    };
}

// Show saved palettes when the website opens
displaySavedPalettes();
// Export palette as CSS
document.getElementById("export-css-btn").addEventListener("click", function() {

    const swatches = document.querySelectorAll(".swatch");

    let cssContent = ":root {\n";

    swatches.forEach(function(swatch, index) {

        const color = swatch.querySelector(".hex-code").textContent;

        cssContent += `    --color-${index + 1}: ${color};\n`;
    });

    cssContent += "}\n";

    const file = new Blob([cssContent], {
        type: "text/css"
    });

    const link = document.createElement("a");

    link.href = URL.createObjectURL(file);
    link.download = "my-colour-palette.css";

    link.click();

    URL.revokeObjectURL(link.href);
});
// Export palette as JSON
document.getElementById("export-json-btn").addEventListener("click", function() {

    const swatches = document.querySelectorAll(".swatch");

    const colours = Array.from(swatches).map(function(swatch) {
        return swatch.querySelector(".hex-code").textContent;
    });

    const paletteData = {
        name: "My Colour Palette",
        colours: colours
    };

    const file = new Blob(
        [JSON.stringify(paletteData, null, 4)],
        { type: "application/json" }
    );

    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = "my-colour-palette.json";

    link.click();

    URL.revokeObjectURL(link.href);
});
// Export palette as PNG
document.getElementById("export-png-btn").addEventListener("click", function() {

    const swatches = document.querySelectorAll(".swatch");

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    canvas.width = 1200;
    canvas.height = 300;

    const boxWidth = canvas.width / 5;

    swatches.forEach(function(swatch, index) {

        const color = swatch.querySelector(".hex-code").textContent;

        ctx.fillStyle = color;
        ctx.fillRect(index * boxWidth, 0, boxWidth, 220);

        ctx.fillStyle = "#000000";
        ctx.font = "bold 24px Arial";
        ctx.textAlign = "center";

        ctx.fillText(
            color,
            index * boxWidth + boxWidth / 2,
            260
        );
    });

    const link = document.createElement("a");

    link.download = "my-colour-palette.png";
    link.href = canvas.toDataURL("image/png");

    link.click();
});
// Generate Shareable Palette URL
document.getElementById("share-palette-btn").addEventListener("click", function() {

    const swatches = document.querySelectorAll(".swatch");

    const colours = Array.from(swatches).map(function(swatch) {
        return swatch.querySelector(".hex-code").textContent;
    });

    const shareURL = new URL(window.location.href);

    shareURL.searchParams.set("palette", colours.join(","));

    const shareLink = document.getElementById("share-link");

    shareLink.value = shareURL.toString();

    shareLink.select();
    navigator.clipboard.writeText(shareLink.value);

    alert("Share link generated and copied!");
});
// Load palette from a shared URL
const urlParams = new URLSearchParams(window.location.search);
const sharedPalette = urlParams.get("palette");

if (sharedPalette) {
    const colours = sharedPalette.split(",");
    const swatches = document.querySelectorAll(".swatch");

    if (
        colours.length === 5 &&
        colours.every(colour => /^#[0-9A-Fa-f]{6}$/.test(colour))
    ) {
        swatches.forEach(function(swatch, index) {
            const colour = colours[index].toUpperCase();

            swatch.style.backgroundColor = colour;
            swatch.querySelector(".hex-code").textContent = colour;

            const r = parseInt(colour.substring(1, 3), 16);
            const g = parseInt(colour.substring(3, 5), 16);
            const b = parseInt(colour.substring(5, 7), 16);

            swatch.querySelector(".rgb-code").textContent =
                `RGB: ${r}, ${g}, ${b}`;
        });
    }
}
// Hue, Saturation and Brightness Controls

const hueControl = document.getElementById("hue-control");
const saturationControl = document.getElementById("saturation-control");
const brightnessControl = document.getElementById("brightness-control");

const hueValue = document.getElementById("hue-value");
const saturationValue = document.getElementById("saturation-value");
const brightnessValue = document.getElementById("brightness-value");

// Update slider values when moved
hueControl.addEventListener("input", function() {
    hueValue.textContent = hueControl.value;
});

saturationControl.addEventListener("input", function() {
    saturationValue.textContent = saturationControl.value;
});

brightnessControl.addEventListener("input", function() {
    brightnessValue.textContent = brightnessControl.value;
});

// Apply colour adjustments
document.getElementById("apply-adjustments-btn").addEventListener("click", function() {

    const hueShift = Number(hueControl.value) - 180;
    const saturation = Number(saturationControl.value);
    const brightness = Number(brightnessControl.value);

    document.querySelectorAll(".swatch").forEach(function(swatch) {

        if (swatch.classList.contains("locked")) {
            return;
        }

        const hex = swatch.querySelector(".hex-code").textContent.trim();

        const r = parseInt(hex.substring(1, 3), 16);
        const g = parseInt(hex.substring(3, 5), 16);
        const b = parseInt(hex.substring(5, 7), 16);

        const max = Math.max(r, g, b) / 255;
        const min = Math.min(r, g, b) / 255;

        let h = 0;
        let s = 0;
        let l = (max + min) / 2;

        if (max !== min) {
            const delta = max - min;

            s = l > 0.5
                ? delta / (2 - max - min)
                : delta / (max + min);

            switch (max) {
                case r / 255:
                    h = (g - b) / (255 * delta) + (g < b ? 6 : 0);
                    break;
                case g / 255:
                    h = (b - r) / (255 * delta) + 2;
                    break;
                default:
                    h = (r - g) / (255 * delta) + 4;
            }

            h *= 60;
        }

        h = (h + hueShift + 360) % 360;

        const newColor = hslToHex(
            h,
            saturation,
            brightness
        );

        const rgb = hslToRgb(h, saturation, brightness);

        swatch.style.backgroundColor = newColor;
        swatch.querySelector(".hex-code").textContent = newColor;

        swatch.querySelector(".rgb-code").textContent =
            `RGB: ${rgb.r}, ${rgb.g}, ${rgb.b}`;

        swatch.querySelector(".hsl-code").textContent =
            `HSL: ${Math.round(h)}, ${saturation}%, ${brightness}%`;
    });
});
// Keyboard Shortcuts

document.addEventListener("keydown", function(event) {

    // Ignore shortcuts while typing or using form controls
    if (
        event.target.closest(
            "input, textarea, select, button, a, [contenteditable='true']"
        )
    ) {
        return;
    }

    // Space: Generate a new palette
    if (event.code === "Space") {
        event.preventDefault();
        generatePalette();
    }

    // L: Lock or unlock all colours
    if (event.key.toLowerCase() === "l") {

        const swatches = document.querySelectorAll(".swatch");

        const allLocked = Array.from(swatches).every(function(swatch) {
            return swatch.classList.contains("locked");
        });

        swatches.forEach(function(swatch) {

            const lockButton = swatch.querySelector(".lock-btn");

            if (allLocked) {
                swatch.classList.remove("locked");
                lockButton.textContent = "🔓 Lock";
            } else {
                swatch.classList.add("locked");
                lockButton.textContent = "🔒 Unlock";
            }

        });
    }

});
// Register ColourCraft Service Worker

if ("serviceWorker" in navigator) {

    window.addEventListener("load", function() {

        navigator.serviceWorker.register("./sw.js")
            .then(function(registration) {
                console.log("Service Worker registered successfully!");
            })
            .catch(function(error) {
                console.log("Service Worker registration failed:", error);
            });

    });

}