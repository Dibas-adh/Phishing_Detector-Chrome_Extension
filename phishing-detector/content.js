function checkForms() {
  const forms = document.querySelectorAll("form");
  const pageDomain = window.location.hostname;
  const findings = [];

  forms.forEach(form => {
    const action = form.getAttribute("action");
    if (action) {
      try {
        const actionDomain = new URL(action, window.location.href).hostname;
        if (actionDomain !== pageDomain) {
          findings.push(`Form submits to different domain: ${actionDomain}`);
        }
      } catch (e) {}
    }
    const hasPasswordField = form.querySelector('input[type="password"]');
    if (hasPasswordField && window.location.protocol !== "https:") {
      findings.push("Password field on non-HTTPS page");
    }
  });
  return findings;
}
