for (const button of document.querySelectorAll('.copy-bibtex')) {
  const links = button.closest('.paper-links');
  const source = links.querySelector('.bibtex');
  const status = links.querySelector('.copy-status');
  let timer;

  button.hidden = false;
  button.addEventListener('click', async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(source.textContent.trim());
      source.hidden = true;
      button.textContent = 'Copied';
      status.textContent = 'BibTeX copied to clipboard.';
      timer = setTimeout(() => {
        button.textContent = 'Copy BibTeX';
        status.textContent = '';
      }, 2000);
    } catch {
      source.hidden = false;
      source.focus();
      window.getSelection().selectAllChildren(source);
      status.textContent = 'Copy the selected BibTeX manually.';
    }
  });
}
