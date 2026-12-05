function upDate(previewPic) {
  console.log("Mouse over!");
  console.log(previewPic.alt);
  console.log(previewPic.src);
  document.getElementById("image").innerHTML = previewPic.alt;
  document.getElementById("image").style.backgroundImage = "url(" + previewPic.src + ")";
  // 1. Đổi chữ trong div#image thành alt của ảnh
  // 2. Đổi ảnh nền của div#image thành src của ảnh
}

function unDo() {
  document.getElementById("image").style.backgroundImage = '';
  document.getElementById("image").innerHTML = 'Hover over an image below to display here.';
  // 1. Trả ảnh nền về url('')
  // 2. Trả chữ về "Hover over an image below to display here."
}
function addTabIndex() {
  console.log("Page loaded!");

  var images = document.querySelectorAll(".preview");

  for (var i = 0; i < 3; i++) {
    images[i].setAttribute("tabindex", "0");
  }
}