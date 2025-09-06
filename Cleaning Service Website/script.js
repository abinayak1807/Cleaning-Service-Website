 //search
document.getElementById('searchField').addEventListener('keyup', function(event) {
    const query = event.target.value;
    const resultsBox = document.getElementById('search-results');
    if (query.length > 0) {
        resultsBox.style.display = 'block';
        resultsBox.textContent = '| Type here to search';
    } else {
        resultsBox.style.display = 'none';
    }
});
//contact
const contactIcon = document.getElementById('contactIcon');
const signinModal = document.getElementById('signinModal');

contactIcon.onclick = function(e) {
  signinModal.style.display = 'flex';
};
// Hide modal when clicking outside the form
window.onclick = function(e) {
  if (e.target === signinModal) {
    signinModal.style.display = 'none';
  }
};
// Optional: prevent modal close on inside click
document.querySelector('.signin-form').onclick = function(e) {
  e.stopPropagation();
};