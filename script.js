let filters = {
    Brightness: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    Contrast: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    Saturation: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%"
    },
    HueRotation: {
        value: 0,
        min: 0,
        max: 360,
        unit: "deg"
    },
    Blur: {
        value: 0,
        min: 0,
        max: 20,
        unit: "px"
    },
    Grayscale: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },
    Sepia: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },
    Opacity: {
        value: 100,
        min: 0,
        max: 100,
        unit: "%"
    },
    Invert: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%"
    },

}
const filterContainer = document.querySelector(".filters")
const imageInput = document.querySelector("#image-input")
const imageCanvas = document.querySelector("#image-canvas")
const canvasCtx = imageCanvas.getContext("2d")
let file = null
let img = null
const resetbtn = document.querySelector("#reset-btn")
const downloadbtn = document.querySelector("#download-btn")
const presetFilter = document.querySelector(".presets")



function createFilterElement(name, unit = "%", value, min, max) {

    const div = document.createElement("div")
    div.classList.add("filter")

    const input = document.createElement("input")
    input.type = "range"
    input.min = min
    input.max = max
    input.value = value
    input.id = name

    const p = document.createElement("p")
    p.innerText = name

    div.appendChild(p)
    div.appendChild(input)

    input.addEventListener("input", (event) => {
        filters[name].value = input.value
        applyFilters();
    })

    return div
}

function createFilters() {
    Object.keys(filters).forEach(key => {
        const filterElement = createFilterElement(key, filters[key].unit, filters[key].value, filters[key].min, filters[key].max)

        filterContainer.appendChild(filterElement)
    })
}
createFilters()

imageInput.addEventListener("change", (event) => {

    file = event.target.files[0]
    const imgplaceholder = document.querySelector(".placeholder")
    imgplaceholder.style.display = "none"


    img = new Image()
    img.src = URL.createObjectURL(file)

    img.onload = () => {
        imageCanvas.width = img.width
        imageCanvas.height = img.height
        canvasCtx.drawImage(img, 0, 0)
    }
})

function applyFilters() {

    canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);

    canvasCtx.filter = `
    brightness(${filters.Brightness.value}${filters.Brightness.unit})
    contrast(${filters.Contrast.value}${filters.Contrast.unit})
    saturate(${filters.Saturation.value}${filters.Saturation.unit})
    hue-rotate(${filters.HueRotation.value}${filters.HueRotation.unit})
    blur(${filters.Blur.value}${filters.Blur.unit})
    grayscale(${filters.Grayscale.value}${filters.Grayscale.unit})
    sepia(${filters.Sepia.value}${filters.Sepia.unit})
    opacity(${filters.Opacity.value}${filters.Opacity.unit})
    invert(${filters.Invert.value}${filters.Invert.unit})  
    `

    canvasCtx.drawImage(img, 0, 0)
}

resetbtn.addEventListener("click", () => {
    filters = {
        Brightness: {
            value: 100,
            min: 0,
            max: 200,
            unit: "%"
        },
        Contrast: {
            value: 100,
            min: 0,
            max: 200,
            unit: "%"
        },
        Saturation: {
            value: 100,
            min: 0,
            max: 200,
            unit: "%"
        },
        HueRotation: {
            value: 0,
            min: 0,
            max: 360,
            unit: "deg"
        },
        Blur: {
            value: 0,
            min: 0,
            max: 20,
            unit: "px"
        },
        Grayscale: {
            value: 0,
            min: 0,
            max: 100,
            unit: "%"
        },
        Sepia: {
            value: 0,
            min: 0,
            max: 100,
            unit: "%"
        },
        Opacity: {
            value: 100,
            min: 0,
            max: 100,
            unit: "%"
        },
        Invert: {
            value: 0,
            min: 0,
            max: 100,
            unit: "%"
        },

    }
    applyFilters()

    filterContainer.innerHTML = ""
    createFilters()
})

downloadbtn.addEventListener("click", () => {
    const link = document.createElement("a")
    link.download = "edited-image.png"
    link.href = imageCanvas.toDataURL()
    link.click()
})



const presets = {

    Frozen: {
        Brightness: 105,
        Contrast: 120,
        Saturation: 80,
        HueRotation: 180,
        Blur: 0,
        Grayscale: 10,
        Sepia: 0,
        Opacity: 100,
        Invert: 0,
    },

    Vintage: {
        Brightness: 105,
        Contrast: 115,
        Saturation: 85,
        HueRotation: 350,
        Blur: 0,
        Grayscale: 10,
        Sepia: 45,
        Opacity: 100,
        Invert: 0,
    },

    Cinematic: {
        Brightness: 90,
        Contrast: 135,
        Saturation: 120,
        HueRotation: 355,
        Blur: 0,
        Grayscale: 0,
        Sepia: 15,
        Opacity: 100,
        Invert: 0,
    },

    CoolBlue: {
        Brightness: 100,
        Contrast: 110,
        Saturation: 120,
        HueRotation: 20,
        Blur: 0,
        Grayscale: 0,
        Sepia: 0,
        Opacity: 100,
        Invert: 0,
    },

    WarmSunset: {
        Brightness: 110,
        Contrast: 115,
        Saturation: 140,
        HueRotation: 340,
        Blur: 0,
        Grayscale: 0,
        Sepia: 25,
        Opacity: 100,
        Invert: 0,
    },

    BlackWhite: {
        Brightness: 105,
        Contrast: 125,
        Saturation: 0,
        HueRotation: 0,
        Blur: 0,
        Grayscale: 100,
        Sepia: 0,
        Opacity: 100,
        Invert: 0,
    },

    Dreamy: {
        Brightness: 115,
        Contrast: 90,
        Saturation: 120,
        HueRotation: 10,
        Blur: 2,
        Grayscale: 0,
        Sepia: 10,
        Opacity: 100,
        Invert: 0,
    },

    NeonPop: {
        Brightness: 110,
        Contrast: 150,
        Saturation: 180,
        HueRotation: 25,
        Blur: 0,
        Grayscale: 0,
        Sepia: 0,
        Opacity: 100,
        Invert: 0,
    },

    DarkMoody: {
        Brightness: 75,
        Contrast: 140,
        Saturation: 85,
        HueRotation: 350,
        Blur: 0,
        Grayscale: 10,
        Sepia: 20,
        Opacity: 100,
        Invert: 0,
    },
}

Object.keys(presets).forEach(presetName => {
    const presetButton = document.createElement("button")
    presetButton.classList.add("btn")
    presetButton.innerText = presetName
    presetFilter.appendChild(presetButton)

    presetButton.addEventListener("click", () => {
        const preset = presets[presetName]
        Object.keys(preset).forEach(filterName => {
            filters[filterName].value = preset[filterName]
        })
        applyFilters()
        filterContainer.innerHTML = ""
        createFilters()
    })
})






