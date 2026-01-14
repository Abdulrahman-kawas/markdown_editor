var textarea = document.getElementById('markdownInput');
var preview = document.getElementById('htmlPreview');
var saveButton = document.getElementById('saveButton');

// update preview
function updatePreview() {
    preview.innerHTML = marked.parse(textarea.value);
}

// save text
function saveContent() {
    localStorage.setItem('markdownContent', textarea.value);
    alert(' ok 保存しました！');
}

// load saved text
function loadContent() {
    var savedContent = localStorage.getItem('markdownContent');
    if (savedContent) {
        textarea.value = savedContent;
        updatePreview();
    }
}

textarea.addEventListener('input', function () {
    updatePreview();
});

saveButton.addEventListener('click', function () {
    saveContent();
});

loadContent();
