const docName = document.querySelector("#document-name")
const imgUpload = document.querySelector("#image-upload")

const imagePreview = document.querySelector("#image-preview")
const emptyState = document.querySelector("#empty-state")

const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d", { willReadFrequently: true });
const originalImage = new Image();


// displaying img name and img
let selectedFile = null
let imgURL = null

imgUpload.addEventListener("change", ()=>{
    if (imgUpload.files.length > 0) {

        const newFile = imgUpload.files[0];

        if(newFile.type.startsWith("image/")){
            
            const previousURL = imgURL;
            imgURL = URL.createObjectURL(newFile);
            
            originalImage.onload = () => {
                canvas.width = originalImage.naturalWidth;
                canvas.height = originalImage.naturalHeight;

                ctx.drawImage(originalImage, 0, 0);

                const imageData = ctx.getImageData(
                    0,
                    0,
                    canvas.width,
                    canvas.height
                );
                console.log(imageData.data);

                if(previousURL){
                    URL.revokeObjectURL(previousURL);
                }
            };
            originalImage.src = imgURL;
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
    highlightsValue : 0,
    shadowsValue : 0,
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
    else if(filterSlider.id === "highlights"){
        adjustment.highlightsValue = value;
    }
    else if(filterSlider.id === "shadows"){
        adjustment.shadowsValue = value;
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

// Highlight
const highlightsOutput = document.querySelector('output[for="highlights"]');
const highlightsSlider = document.querySelector("#highlights");
highlightsSlider.addEventListener("input", ()=>{applyChange(highlightsSlider, highlightsOutput)});

// Shadows
const shadowsOutput = document.querySelector('output[for="shadows"]');
const shadowsSlider = document.querySelector("#shadows");
shadowsSlider.addEventListener("input", ()=>{applyChange(shadowsSlider, shadowsOutput)});


