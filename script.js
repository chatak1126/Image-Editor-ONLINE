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

// Convert value of luminance into a smooth range bw 0-1
function smoothstep(edge0, edge1, x) {
    const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
}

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
                const data = imageData.data;

                for(let i = 0; i < 40; i += 4){
                    const red = data[i];
                    const green = data[i + 1];
                    const blue = data[i + 2];

                    const L = .2126*red + .7152*green + .0722*blue;
                    const L_norm = L/255;
                    // console.log(L_norm); 
                    const highlightWeight = smoothstep(0.45, 0.95, L_norm);
                    const shadowWeight = 1 - smoothstep(0.05, 0.55, L_norm);

                    const highlightAdjustment = adjustment.highlightsValue*highlightWeight;
                    const shadowAdjustment = adjustment.shadowsValue*shadowWeight;

                    const amount = (highlightAdjustment + shadowAdjustment)*0.5;

                    console.log(amount, highlightAdjustment, shadowAdjustment);
                    
                }
                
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


