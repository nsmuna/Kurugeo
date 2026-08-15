// Shared behaviour across all pages: nav toggle + the two small forms
// on the Community page. Nothing here needs a server — it's all
// client-side, which is fine for a coursework demo.

// mobile nav
var navToggle = document.getElementById('navToggle');
var mainNav = document.getElementById('mainNav');

if (navToggle && mainNav) {
  navToggle.addEventListener('click', function () {
    var isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });
}

// feedback form on contact.html — just shows a thank-you message,
// there's no backend behind this yet
var feedbackForm = document.getElementById('feedbackForm');
var feedbackMsg = document.getElementById('feedbackMsg');

if (feedbackForm && feedbackMsg) {
  feedbackForm.addEventListener('submit', function (e) {
    e.preventDefault();
    feedbackMsg.classList.add('show');
    feedbackForm.reset();
  });
}

// comment board on contact.html — appends the new comment straight
// into the page so it feels alive, but it won't survive a refresh
// (again, no backend behind this yet)
var commentForm = document.getElementById('commentForm');
var commentList = document.getElementById('commentList');

if (commentForm && commentList) {
  commentForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var nameField = document.getElementById('cName');
    var textField = document.getElementById('cText');
    var name = nameField.value.trim();
    var text = textField.value.trim();
    if (!name || !text) return;

    var card = document.createElement('div');
    card.className = 'comment-card';
    card.innerHTML =
      '<span class="who"></span><span class="when">just now</span><p></p>';
    card.querySelector('.who').textContent = name;
    card.querySelector('p').textContent = text;

    commentList.appendChild(card);
    commentForm.reset();
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}
