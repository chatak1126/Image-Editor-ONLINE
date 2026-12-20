const docName = document.querySelector("#document-name")
const imgUpload = document.querySelector("#image-upload")

const imagePreview = document.querySelector("#image-preview")
const emptyState = document.querySelector("#empty-state")


// displaying img name and img
let selectedFile = null
let imgURL = null

imgUpload.addEventListener("change", ()=>{
    if (imgUpload.files.length > 0) {

        const newFile = imgUpload.files[0];

        if(newFile.type.startsWith("image/")){
            if(imgURL){
                URL.revokeObjectURL(imgURL);
            }
            imgURL = URL.createObjectURL(newFile);
            imagePreview.src = imgURL;
            emptyState.hidden = true
            imagePreview.hidden = false

            docName.textContent = newFile.name;
            selectedFile = newFile;
        }
        else{
            const error = document.createElement("div")
            error.textContent = "Invalid File";
            error.className = "error-notification";
            document.body.appendChild(error);
            setTimeout(() => {
                document.body.removeChild(error);
            }, 3000);
        }
        
    }
}) 

// Adjustment Panel
const adjustment = {
    brightnessValue : 0,
    contrastValue : 0,
    exposureValue : 0,
    highlightValue : 0,
    shadowValue : 0,
}

const expR = document.querySelector("#exp-r")
const expG = document.querySelector("#exp-g")
const expB = document.querySelector("#exp-b")

function applyFilter(){

    const stop = adjustment.exposureValue/50;
    const multiplier = Math.pow(2, stop);

    expR.setAttribute("slope", multiplier);
    expG.setAttribute("slope", multiplier);
    expB.setAttribute("slope", multiplier);

    imagePreview.style.filter=`brightness(${100 + adjustment.brightnessValue}%) contrast(${100 + adjustment.contrastValue}%) url(#exposure-filter)`;
}
function applyChange(filterSlider, filterOutput){
    const value = Number(filterSlider.value);
    filterOutput.textContent = value;

    if(filterSlider.id === "brightness"){
        adjustment.brightnessValue = value;
    }
    else if(filterSlider.id === "contrast"){
        adjustment.contrastValue = value;
    }
    else if(filterSlider.id === "exposure"){
        adjustment.exposureValue = value;
    }

    applyFilter();
}

// Brightness
const brightnessOutput = document.querySelector(`output[for="brightness"]`);
const brightnessSlider = document.querySelector("#brightness");
brightnessSlider.addEventListener("input", ()=>{applyChange(brightnessSlider, brightnessOutput)});

// Contrast
const contrastOutput = document.querySelector(`output[for="contrast"]`);
const contrastSlider = document.querySelector("#contrast");
contrastSlider.addEventListener("input", ()=>{applyChange(contrastSlider, contrastOutput)});

// Exposure
const exposureOutput = document.querySelector(`output[for="exposure"]`);
const exposureSlider = document.querySelector("#exposure");
exposureSlider.addEventListener("input", ()=>{applyChange(exposureSlider, exposureOutput)});