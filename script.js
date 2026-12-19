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
                document.body.remove(error);
            }, 3000);
        }
        
    }
}) 

// Adjustment Panel
let brightnessValue = 0;
let ContrastValue = 0;

function applyFilter(){
    imagePreview.style.filter = `brightness(${100 + brightnessValue}%) contrast(${100 + ContrastValue}%)`;
}

// Brightness
const brightnessOutput = document.querySelector(`output[for="brightness"]`);
const brightnessSlider = document.querySelector("#brightness");
brightnessSlider.addEventListener("input", ()=>{
    brightnessValue  = Number(brightnessSlider.value);
    brightnessOutput.textContent = brightnessValue;

    applyFilter();
})

// Contrast
const contrastOutput = document.querySelector(`output[for="contrast"]`);
const contrastSlider = document.querySelector("#contrast");
contrastSlider.addEventListener("input", ()=>{
    ContrastValue = Number(contrastSlider.value);
    contrastOutput.textContent = ContrastValue;

    applyFilter();
})