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
const brightnessOutput = document.querySelector(`output[for="brightness"]`);
const brightnessSlider = document.querySelector("#brightness");
brightnessSlider.addEventListener("input", ()=>{
    const value = Number(brightnessSlider.value);
    brightnessOutput.textContent = value;

    imagePreview.style.filter = `brightness(${100 + value}%)`;
})

const contrastOutput = document.querySelector(`output[for="contrast"]`);
const contrastSlider = document.querySelector("#contrast");

contrastSlider.addEventListener("input", ()=>{
    const value = Number(contrastSlider.value);
    contrastOutput.textContent = value;

    imagePreview.style.filter = `contrast(${100 + value}%)`;
})