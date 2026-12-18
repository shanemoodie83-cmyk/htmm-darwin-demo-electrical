/* Darwin Demo Electrical — mobile nav + Web3Forms quote form */
(function () {
  "use strict";

  /* ---------- Mobile navigation ---------- */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("primaryNav");

  function setNav(open) {
    if (!toggle || !nav) return;
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setNav(!nav.classList.contains("open"));
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setNav(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setNav(false);
    });
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Quote form (Web3Forms) ---------- */
  var form = document.getElementById("quoteForm");
  var status = document.getElementById("formStatus");
  var submitBtn = document.getElementById("formSubmit");

  if (!form || !status || !submitBtn) return;

  var defaultLabel = submitBtn.textContent;
  var isSending = false;

  function showStatus(message, type) {
    status.textContent = message;
    status.className = "form-status" + (type ? " is-" + type : "");
    status.hidden = false;
  }

  function setSending(sending) {
    isSending = sending;
    submitBtn.disabled = sending;
    submitBtn.textContent = sending ? "Sending…" : defaultLabel;
    form.setAttribute("aria-busy", sending ? "true" : "false");
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (isSending) return;

    /* Native required/format validation */
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    /* Honeypot: quietly ignore bots that tick the hidden box */
    if (form.elements.botcheck && form.elements.botcheck.checked) {
      form.reset();
      return;
    }

    status.hidden = true;
    status.className = "form-status";
    setSending(true);

    var data = new FormData(form);

    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { Accept: "application/json" },
      body: data
    })
      .then(function (response) {
        return response.json().catch(function () {
          return {};
        }).then(function (json) {
          return { ok: response.ok, json: json };
        });
      })
      .then(function (result) {
        if (result.ok && result.json && result.json.success) {
          form.reset();
          showStatus("Thanks — your quote request has been sent. We’ll be in touch shortly.", "success");
        } else {
          var detail = result.json && result.json.message ? result.json.message : "The form could not be sent.";
          throw new Error(detail);
        }
      })
      .catch(function () {
        showStatus("Sorry — your message didn’t go through. Please try again, or call (08) 5550 0123.", "error");
      })
      .then(function () {
        setSending(false);
      });
  });
})();
