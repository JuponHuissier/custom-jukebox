const packDropZone = document.getElementById("pack-icon-drop-zone");
const preview = document.getElementById("img-view");

packDropZone.addEventListener("drop", dropHandler);
window.addEventListener("drop", (e) => {
  if ([...e.dataTransfer.items].some((item) => item.kind === "file")) {
    e.preventDefault();
  }
});

packDropZone.addEventListener("dragover", (e) => {
  const fileItems = [...e.dataTransfer.items].filter(
    (item) => item.kind === "file",
  );
  if (fileItems.length > 0) {
    e.preventDefault();
    if (fileItems.some((item) => item.type.startsWith("image/"))) {
      e.dataTransfer.dropEffect = "copy";
    } else {
      e.dataTransfer.dropEffect = "none";
    }
  }
});

window.addEventListener("dragover", (e) => {
  const fileItems = [...e.dataTransfer.items].filter(
    (item) => item.kind === "file",
  );
  if (fileItems.length > 0) {
    e.preventDefault();
    if (!packDropZone.contains(e.target)) {
      e.dataTransfer.dropEffect = "none";
    }
  }
});



function displayImages(files, previewDiv) {
  for (const file of files) {
    if (file.type.startsWith("image/")) {

        let imgLink = URL.createObjectURL(file);
        previewDiv.style.backgroundImage = `url(${imgLink})`
        previewDiv.textContent = "";
    //   li.appendChild(img);
    //   li.appendChild(document.createTextNode(file.name));
    //   previewDiv.appendChild(li);

    //console.log("File has been uploaded to change icon");
    }
  }
}

function dropHandler(ev) {
  ev.preventDefault();
  const files = [...ev.dataTransfer.items]
    .map((item) => item.getAsFile())
    .filter((file) => file);
  displayImages(files, preview);
}
const fileInput = document.getElementById("pack-icon-input");
fileInput.addEventListener("change", (e) => {
  displayImages(e.target.files, preview);
});

function songImgHandler(ev, songID){
  //console.log("handling song")
  const imgFile = ev.target.files;
  const preview_div = document.getElementById(`song_${songID}-img-view`)
  displayImages(imgFile, preview_div);
}