(function () {
  var btns = document.querySelectorAll('.copy-btn');
  btns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = document.querySelector(btn.getAttribute('data-target'));
      if (!target) return;
      var text = target.textContent || target.innerText || '';
      navigator.clipboard.writeText(text).then(function () {
        var old = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(function () { btn.textContent = old; }, 1400);
      }, function () {
        btn.textContent = 'Could not copy';
        setTimeout(function () { btn.textContent = 'Copy command'; }, 1400);
      });
    });
  });
})();
