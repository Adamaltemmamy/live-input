const liveInput = document.getElementById('liveInput')
const outputParagraph = document.getElementById('outputParagraph')

liveInput.addEventListener('input', function() {
    outputParagraph.textContent = liveInput.value;
});