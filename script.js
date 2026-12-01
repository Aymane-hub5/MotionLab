
// ==============================
// MotionLab - Animation Playground
// ==============================

// Select all animated shapes
const shapes = document.querySelectorAll(".shape");

// Select control buttons
const playBtn = document.getElementById("playBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

// Select duration controls
const durationSlider = document.getElementById("duration");
const durationValue = document.getElementById("durationValue");

// Select generator elements
const animationSelect = document.getElementById("animationSelect");
const generatedCode = document.getElementById("generatedCode");
const selectedShape = document.getElementById("selectedShape");
const copyBtn = document.getElementById("copyBtn");
const copyMessage = document.getElementById("copyMessage");

// Select customization controls
const colorPicker = document.getElementById("colorPicker");
const shapeSelect = document.getElementById("shapeSelect");
const timingSelect = document.getElementById("timingSelect");

// Select image upload controls
const imageUpload = document.getElementById("imageUpload");
const removeImageBtn = document.getElementById("removeImageBtn");
const imageMessage = document.getElementById("imageMessage");

// Store the uploaded image URL
let uploadedImage = null;

// ==============================
// Animation Controls
// ==============================

// Play all animations
playBtn.addEventListener("click", () => {
    shapes.forEach((shape) => {
        shape.style.animationPlayState = "running";
    });
});

// Pause all animations
pauseBtn.addEventListener("click", () => {
    shapes.forEach((shape) => {
        shape.style.animationPlayState = "paused";
    });
});

// Change animation duration
durationSlider.addEventListener("input", () => {
    const duration = Number(durationSlider.value);

    durationValue.textContent = duration.toFixed(1) + "s";

    shapes.forEach((shape) => {
        shape.style.animationDuration = duration + "s";
    });

    generateCSS();
});

// ==============================
// Animation Keyframes
// ==============================

const animationKeyframes = {
    bounce: `0%, 100% {
        transform: translateY(0);
    }

    50% {
        transform: translateY(-40px);
    }`,

    rotate: `from {
        transform: rotate(0deg);
    }

    to {
        transform: rotate(360deg);
    }`,

    pulse: `0%, 100% {
        transform: scale(1);
    }

    50% {
        transform: scale(1.5);
    }`,

    slide: `0%, 100% {
        transform: translateX(-40px);
    }

    50% {
        transform: translateX(40px);
    }`,

    fade: `0%, 100% {
        opacity: 1;
    }

    50% {
        opacity: 0.1;
    }`,

    shake: `0%, 100% {
        transform: translateX(0);
    }

    20%, 60% {
        transform: translateX(-12px);
    }

    40%, 80% {
        transform: translateX(12px);
    }`
};

// ==============================
// CSS Code Generator
// ==============================

function generateCSS() {
    const animation = animationSelect.value;
    const duration = Number(durationSlider.value);
    const color = colorPicker.value;
    const borderRadius = shapeSelect.value;
    const timingFunction = timingSelect.value;

    // Update the live preview
    selectedShape.className = `shape ${animation}`;

    selectedShape.style.backgroundColor = color;
    selectedShape.style.borderRadius = borderRadius;
    selectedShape.style.animationDuration = duration + "s";
    selectedShape.style.animationTimingFunction = timingFunction;

    // Default element size
    let size = "50px";
    let imageCSS = "";

    // Display uploaded image
    if (uploadedImage) {
        selectedShape.classList.add("has-image");

        selectedShape.style.backgroundImage =
            `url("${uploadedImage}")`;

        selectedShape.style.backgroundColor = "transparent";

        size = "120px";

        imageCSS = `
    background-image: url("your-image.png");
    background-size: contain;
    background-position: center;
    background-repeat: no-repeat;`;
    } else {
        selectedShape.style.backgroundImage = "none";
    }

    // Generate reusable CSS
    const css = `.animated-element {
    width: ${size};
    height: ${size};
    background-color: ${uploadedImage ? "transparent" : color};
    border-radius: ${borderRadius};${imageCSS}
    animation: ${animation} ${duration}s ${timingFunction} infinite;
}

@keyframes ${animation} {
    ${animationKeyframes[animation]}
}`;

    generatedCode.textContent = css;
    copyMessage.textContent = "";
}

// ==============================
// Customization Event Listeners
// ==============================

animationSelect.addEventListener("change", generateCSS);
colorPicker.addEventListener("input", generateCSS);
shapeSelect.addEventListener("change", generateCSS);
timingSelect.addEventListener("change", generateCSS);

// ==============================
// Image Upload
// ==============================

imageUpload.addEventListener("change", () => {
    const file = imageUpload.files[0];

    // Check if a file was selected
    if (!file) {
        return;
    }

    // Validate file type
    if (!file.type.startsWith("image/")) {
        imageMessage.textContent =
            "Please select a valid image file.";

        imageUpload.value = "";
        return;
    }

    // Limit file size to 5 MB
    if (file.size > 5 * 1024 * 1024) {
        imageMessage.textContent =
            "Image size must be less than or equal to 5 MB.";

        imageUpload.value = "";
        return;
    }

    // Release the previous image URL
    if (uploadedImage) {
        URL.revokeObjectURL(uploadedImage);
    }

    // Create a local image URL
    uploadedImage = URL.createObjectURL(file);

    imageMessage.textContent =
        `Image selected: ${file.name}`;

    removeImageBtn.disabled = false;

    // Refresh preview and generated CSS
    generateCSS();
});

// ==============================
// Remove Uploaded Image
// ==============================

function removeImage() {
    if (uploadedImage) {
        URL.revokeObjectURL(uploadedImage);
    }

    uploadedImage = null;
    imageUpload.value = "";

    selectedShape.style.backgroundImage = "none";

    imageMessage.textContent =
        "Upload an image to apply your animation.";

    removeImageBtn.disabled = true;

    generateCSS();
}

removeImageBtn.addEventListener("click", removeImage);

// ==============================
// Copy CSS Code
// ==============================

copyBtn.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(
            generatedCode.textContent
        );

        copyMessage.textContent = "CSS copied successfully!";
    } catch (error) {
        copyMessage.textContent = "Unable to copy CSS.";
        console.error("Clipboard error:", error);
    }
});

// ==============================
// Reset All Settings
// ==============================

resetBtn.addEventListener("click", () => {

    // Reset duration
    durationSlider.value = 2;
    durationValue.textContent = "2.0s";

    // Reset customization options
    animationSelect.value = "bounce";
    colorPicker.value = "#818cf8";
    shapeSelect.value = "12px";
    timingSelect.value = "ease-in-out";

    // Restore animation settings
    shapes.forEach((shape) => {
        shape.style.animationDuration = "2s";
        shape.style.animationPlayState = "running";
    });

    // Remove image and refresh preview
    removeImage();
});

// ==============================
// Initialize Application
// ==============================

removeImageBtn.disabled = true;

generateCSS();
