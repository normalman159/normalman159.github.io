const citation = document.querySelector("#bibtex-code");
const copyButton = document.querySelector("[data-copy-bibtex]");
const copyStatus = document.querySelector(".publication-copy-status");

copyButton.hidden = false;
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(citation.textContent.trim());
    copyStatus.textContent = "BibTeX copied.";
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(citation);
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent = "BibTeX selected. Copy it using your browser.";
  }
});
