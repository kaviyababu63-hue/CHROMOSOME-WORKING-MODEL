// Array of Python code lines (template)
const pythonLinesTemplate = [
    "import cv2",
    'img = cv2.imread("CHROMOSOME_FILE")',
    "processed = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)",
    "chromosome_count = COUNT_PLACEHOLDER",
    "if chromosome_count == COUNT_PLACEHOLDER:",
    '    print("SYNDROME_PLACEHOLDER detected")',
    '    print("SYNDROME_PLACEHOLDER")',
    '    print("GENDER_PLACEHOLDER")'
];

const imageInput = document.getElementById("imageInput");
const resultsDiv = document.getElementById("result"); // container for all images

// Helper function to get result details based on filename
function getSyndromeData(filename) {
    filename = filename.toLowerCase();
    if (filename.includes("trisomy21") || filename.includes("down")) {
        return { count: 47, syndrome: "Down Syndrome", gender: "Female" };
    } else if (filename.includes("trisomy18") || filename.includes("edwards")) {
        return { count: 47, syndrome: "Edwards Syndrome", gender: "Female" };
    } else if (filename.includes("turner")) {
        return { count: 45, syndrome: "Turner Syndrome", gender: "Female" };
    } else if (filename.includes("klinefelter")) {
        return { count: 47, syndrome: "Klinefelter Syndrome", gender: "Male" };
    } else if (filename.includes("normal")) {
        return { count: 46, syndrome: "Normal Karyotype", gender: "Male/Female" };
    } else {
        return { count: "?", syndrome: "Unclassified", gender: "Unknown" };
    }
}

// Function to animate Python code for a single image
function animatePython(container, file) {
    const pythonBox = document.createElement("pre");
    pythonBox.style.backgroundColor = "#1e1e1e";
    pythonBox.style.color = "#fff";
    pythonBox.style.padding = "10px";
    pythonBox.style.borderRadius = "5px";
    pythonBox.style.fontFamily = "'Courier New', monospace";
    container.appendChild(pythonBox);

    const data = getSyndromeData(file.name);
    let pythonLines = pythonLinesTemplate.map(line => 
        line.replace("CHROMOSOME_FILE", file.name)
            .replace(/COUNT_PLACEHOLDER/g, data.count)
            .replace(/SYNDROME_PLACEHOLDER/g, data.syndrome)
            .replace(/GENDER_PLACEHOLDER/g, data.gender)
    );

    let i = 0;
    function nextLine() {
        if (i < pythonLines.length) {
            pythonBox.textContent += pythonLines[i] + "\n";
            i++;
            setTimeout(nextLine, 800);
        } else {
            showOutput(container, data);
        }
    }
    nextLine();
}

// Show output after Python code
function showOutput(container, data) {
    const outputDiv = document.createElement("div");
    outputDiv.style.marginTop = "10px";
    outputDiv.innerHTML = `<b>Result:</b> ${data.gender}<br>
                           <b>Syndrome:</b> ${data.syndrome}<br>
                           <b>Chromosome Count:</b> ${data.count}`;
    container.appendChild(outputDiv);
}

// Handle multiple images
imageInput.addEventListener("change", function () {
    const files = Array.from(this.files);
    if (!files.length) return;

    resultsDiv.innerHTML = ""; // clear previous results

    files.forEach(file => {
        // Container for each image + code + result
        const container = document.createElement("div");
        container.style.border = "1px solid #ccc";
        container.style.padding = "10px";
        container.style.marginBottom = "20px";
        container.style.backgroundColor = "#f4f4f4";

        // Show uploaded image
        const img = document.createElement("img");
        img.src = URL.createObjectURL(file);
        img.width = 300;
        container.appendChild(img);

        // OpenCV simulation steps
        const processDiv = document.createElement("div");
        processDiv.style.marginTop = "10px";
        processDiv.innerHTML = "📥 Loading chromosome image...";
        container.appendChild(processDiv);

        setTimeout(() => { processDiv.innerHTML = "🧪 OpenCV preprocessing (contrast enhancement)..."; }, 1000);
        setTimeout(() => { processDiv.innerHTML = "🧬 Segmenting chromosomes..."; }, 2000);
        setTimeout(() => { processDiv.innerHTML = "🔢 Counting chromosomes & comparing with karyotype DB..."; }, 3000);
        setTimeout(() => { processDiv.innerHTML = "✅ Analysis complete"; }, 4000);

        // After OpenCV steps, animate Python code
        setTimeout(() => { animatePython(container, file); }, 4500);

        resultsDiv.appendChild(container);
    });
});