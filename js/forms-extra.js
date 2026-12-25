/* Consent check and service-specific questions. Extra answers are added to the
   existing details field, so the current CRM script saves them unchanged. */
(function () {
  function setup(formId, detailName) {
    var form = document.getElementById(formId) || document.querySelector(formId);
    if (!form) return;
    var consent = form.querySelector('.consent-box');
    var service = form.querySelector('#serviceRequired');
    var groups = form.querySelectorAll('[data-service]');
    function toggle() {
      groups.forEach(function (g) {
        g.style.display = service && service.value.indexOf(g.getAttribute('data-service')) > -1 ? '' : 'none';
      });
    }
    if (service) service.addEventListener('change', toggle);
    form.addEventListener('reset', function () { setTimeout(toggle, 0); });
    toggle();
    form.addEventListener('submit', function (e) {
      var bad = Array.prototype.find.call(form.querySelectorAll('[required]'), function (el) { return !el.checkValidity(); });
      if (bad || !consent.checked) {
        e.preventDefault(); e.stopImmediatePropagation();
        (bad || consent).reportValidity();
        return;
      }
      var box = form.querySelector('[name="' + detailName + '"]');
      if (!box) return;
      var original = box.value, lines = [original];
      form.querySelectorAll('[data-label]').forEach(function (el) {
        var wrap = el.closest('[data-service]');
        if (el.value && !el.disabled && !(wrap && wrap.style.display === 'none')) lines.push(el.getAttribute('data-label') + ': ' + el.value);
      });
      lines.push('Privacy consent: yes');
      box.value = lines.filter(Boolean).join('\n');
      setTimeout(function () { if (box.value) box.value = original; }, 0);
    }, true);
  }
  setup('contactForm', 'projectDetails');
  var reg = document.querySelector('[name="remarks"]');
  if (reg && reg.form) { reg.form.id = reg.form.id || 'registerForm'; setup(reg.form.id, 'remarks'); }
})();
