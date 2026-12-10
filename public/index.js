const dropArea = $("#drop-area");
const fileInput = $("#file-input");
const uploadButton = $("#upload-submit");

let selectedFiles = [];

$("#upload-btn").on("click", () => {
    fileInput.trigger("click");
});

fileInput.on("change", function () {
    handleFiles(this.files);
});

dropArea.on("dragover", function (e) {
    e.preventDefault();
    dropArea.addClass("dragover");
});

dropArea.on("dragleave", function () {
    dropArea.removeClass("dragover");
});

dropArea.on("drop", function (e) {
    e.preventDefault();
    dropArea.removeClass("dragover");

    const files = e.originalEvent.dataTransfer.files;
    handleFiles(files);
});

function handleFiles(files) {
    selectedFiles = Array.from(files);

    $("#file-list").empty();

    selectedFiles.forEach(file => {
        $("#file-list").append(
            $("<p>").text(`${file.name} (${file.size} bytes)`)
        );
    });
}

async function uploadFile(file) {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("http://localhost:8000/files/upload", {
        method: "POST",
        body: formData
    });

    if (!response.ok) {
        throw new Error(`Upload failed: HTTP ${response.status}`);
    }

    return await response.json();
}

uploadButton.on("click", async function () {
    if (!selectedFiles.length) {
        alert("Select some files first!");
        return;
    }

    uploadButton.prop("disabled", true).text("Uploading...");

    let failed = 0;

    for (const file of selectedFiles) {
        const item = $("#file-list p").eq(selectedFiles.indexOf(file));

        item.text(`${file.name} - Uploading...`);

        try {
            const result = await uploadFile(file);

            if (result.success) {
                item.text(`${file.name} - Uploaded`);
            } else {
                failed++;
                item.text(`${file.name} - Failed`);
            }
        } catch (error) {
            failed++;
            console.error(error);
            item.text(`${file.name} - Upload failed`);
        }
    }

    uploadButton.prop("disabled", false).text("Upload!");

    if (failed === 0) {
        alert("All files uploaded successfully!");
        selectedFiles = [];
        fileInput.val("");
    } else {
        alert(`${failed} file(s) failed to upload.`);
    }
});
