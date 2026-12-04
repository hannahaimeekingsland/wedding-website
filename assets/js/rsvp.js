// RSVP form. Sends one row per guest to a Google Apps Script web app,
// which appends them to a Google Sheet (see backend/rsvp-apps-script.gs).
// Column names and Yes/No values are always in English so replies in either
// language land in the same columns; a "Language" column records which was used.
(function () {
  "use strict";

  window.mountRSVP = function (root) {
    const S = window.SITE;
    const I = window.I18N;
    const t = v => I.t(v);
    const en = v => I.t(v, "en");
    const L = I.ui.form;
    const R = S.rsvp;
    const events = R.events.map(id => window.__eventsById[id]).filter(Boolean);
    const preview = !R.endpoint;

    const eventLabel = e => `${t(e.day)}: ${t(e.title)}, ${t(e.place).split(",")[0]}`;
    const colName = e => `${en(e.day).slice(0, 3)} – ${en(e.title)}`;

    root.innerHTML = `
      ${preview ? `<p class="notice">${L.preview}</p>` : ""}
      <form id="rsvp-form" novalidate>
        <fieldset>
          <legend>${L.yourDetails}</legend>
          <div class="field">
            <label for="r-name">${L.name}</label>
            <input type="text" id="r-name" name="name" autocomplete="name" required>
          </div>
          <div class="field">
            <label for="r-email">${L.email}</label>
            <input type="email" id="r-email" name="email" autocomplete="email" required>
            <span class="hint">${L.emailHint}</span>
          </div>
        </fieldset>

        <fieldset>
          <legend>${L.canYouCome}</legend>
          <div class="choice-row" role="radiogroup">
            <label class="choice"><input type="radio" name="attending" value="Yes" required> ${L.yes}</label>
            <label class="choice"><input type="radio" name="attending" value="No"> ${L.no}</label>
          </div>
        </fieldset>

        <fieldset data-when-attending hidden>
          <legend>${L.whosComing}</legend>
          <p class="hint">${L.whosHint}</p>
          <div id="guests"></div>
          <button type="button" class="btn-quiet" id="add-guest">${L.addGuest}</button>
        </fieldset>

        <fieldset data-when-answered hidden>
          <legend>${L.anythingElse}</legend>
          <div class="field" data-when-attending hidden>
            <label for="r-song">${L.song}</label>
            <input type="text" id="r-song" name="song">
          </div>
          <div class="field">
            <label for="r-msg">${L.note}</label>
            <textarea id="r-msg" name="message"></textarea>
          </div>
        </fieldset>

        <div class="hp" aria-hidden="true">
          <label for="r-website">${L.honeypot}</label>
          <input type="text" id="r-website" name="website" tabindex="-1" autocomplete="off">
        </div>

        <p class="form-error" id="r-error" role="alert" hidden></p>
        <button type="submit" class="btn" id="r-submit">${L.send}</button>
      </form>`;

    const form = root.querySelector("#rsvp-form");
    const F = form.elements;
    const guestsEl = root.querySelector("#guests");
    const errEl = root.querySelector("#r-error");
    let guestCount = 0;

    function addGuest(prefill) {
      guestCount += 1;
      const n = guestCount;
      const div = document.createElement("div");
      div.className = "guest";
      div.innerHTML = `
        <div class="guest-head">
          <h4>${L.guest(guestsEl.children.length + 1)}</h4>
          ${guestsEl.children.length ? `<button type="button" class="btn-quiet" data-remove>${L.remove}</button>` : ""}
        </div>
        <div class="field">
          <label for="g${n}-name">${L.fullName}</label>
          <input type="text" id="g${n}-name" data-k="name" required>
        </div>
        <div class="field">
          <span class="label" id="g${n}-days">${L.joining}</span>
          <div class="checks" role="group" aria-labelledby="g${n}-days">
            ${events.map(e => `
              <label class="c-${e.color}"><input type="checkbox" data-event="${e.id}" ${e.id === "fri" ? "checked" : ""}>
                <span class="dot" aria-hidden="true"></span><span>${eventLabel(e)}</span></label>`).join("")}
          </div>
        </div>
        ${R.askBus ? `
        <div class="field">
          <div class="checks">
            <label><input type="checkbox" data-k="bus"> <span>${L.bus}</span></label>
          </div>
        </div>` : ""}
        <div class="field">
          <label for="g${n}-diet">${L.dietary}</label>
          <input type="text" id="g${n}-diet" data-k="dietary">
        </div>`;
      guestsEl.appendChild(div);
      if (prefill) div.querySelector('[data-k="name"]').value = prefill;
      return div;
    }

    function renumber() {
      [...guestsEl.children].forEach((g, i) => { g.querySelector("h4").textContent = L.guest(i + 1); });
    }

    root.querySelector("#add-guest").addEventListener("click", () => {
      addGuest().querySelector('[data-k="name"]').focus();
      renumber();
    });
    guestsEl.addEventListener("click", ev => {
      if (!ev.target.matches("[data-remove]")) return;
      ev.target.closest(".guest").remove();
      renumber();
    });

    // Show the right sections once they've answered yes/no.
    form.addEventListener("change", ev => {
      if (ev.target.name !== "attending") return;
      const yes = ev.target.value === "Yes";
      root.querySelectorAll("[data-when-attending]").forEach(el => (el.hidden = !yes));
      root.querySelectorAll("[data-when-answered]").forEach(el => (el.hidden = false));
      if (yes && !guestsEl.children.length) addGuest(F.name.value.trim());
    });
    // Keep guest 1's name in step with "Your name" until they edit it themselves.
    F.name.addEventListener("input", () => {
      const first = guestsEl.querySelector('[data-k="name"]');
      if (first && !first.dataset.touched) first.value = F.name.value;
    });
    guestsEl.addEventListener("input", ev => { if (ev.target.dataset.k === "name") ev.target.dataset.touched = "1"; });

    form.addEventListener("input", () => { errEl.hidden = true; });

    function fail(msg, el) {
      errEl.textContent = msg; errEl.hidden = false;
      if (el) el.focus();
      return false;
    }

    function validate() {
      errEl.hidden = true;
      if (!F.name.value.trim()) return fail(L.errName, F.name);
      if (!F.email.value.trim() || !F.email.checkValidity()) return fail(L.errEmail, F.email);
      const att = F.attending.value;
      if (!att) return fail(L.errAttend, form.querySelector('[name="attending"]'));
      if (att === "Yes") {
        for (const g of guestsEl.children) {
          const name = g.querySelector('[data-k="name"]');
          if (!name.value.trim()) return fail(L.errGuestName, name);
          if (!g.querySelector("[data-event]:checked")) return fail(L.errGuestDay(name.value.trim()), g.querySelector("[data-event]"));
        }
      }
      return true;
    }

    function buildRows() {
      const base = {
        "Submitted": new Date().toISOString(),
        "Response ID": Math.random().toString(36).slice(2, 10),
        "Language": I.lang,
        "Contact name": F.name.value.trim(),
        "Contact email": F.email.value.trim(),
        "Attending": F.attending.value,
      };
      const tail = { "Song request": F.song.value.trim(), "Message": F.message.value.trim() };
      if (F.attending.value === "No") {
        return [{ ...base, "Guest name": base["Contact name"], ...tail }];
      }
      return [...guestsEl.children].map(g => {
        const row = { ...base, "Guest name": g.querySelector('[data-k="name"]').value.trim() };
        events.forEach(e => { row[colName(e)] = g.querySelector(`[data-event="${e.id}"]`).checked ? "Yes" : "No"; });
        if (R.askBus) row["Bus (Fri)"] = g.querySelector('[data-k="bus"]').checked ? "Yes" : "No";
        row["Dietary"] = g.querySelector('[data-k="dietary"]').value.trim();
        return { ...row, ...tail };
      });
    }

    function done(rows) {
      const yes = F.attending.value === "Yes";
      root.innerHTML = `
        <div class="form-done" tabindex="-1">
          <h3>${yes ? L.doneYes : L.doneNo}</h3>
          <p>${L.doneChange(S.contactEmail)}</p>
          ${preview ? `<p class="notice">${L.previewDone}</p><pre id="r-preview"></pre>` : ""}
        </div>`;
      if (preview) root.querySelector("#r-preview").textContent = JSON.stringify(rows, null, 2);
      root.querySelector(".form-done").focus();
    }

    form.addEventListener("submit", async ev => {
      ev.preventDefault();
      if (!validate()) return;
      const rows = buildRows();
      const btn = root.querySelector("#r-submit");
      btn.disabled = true; btn.textContent = L.sending;
      try {
        if (preview) {
          console.info("RSVP preview", rows);
        } else {
          // text/plain avoids a CORS preflight; no-cors because Apps Script redirects
          // to a different origin. A network failure still throws and is caught below.
          await fetch(R.endpoint, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({ website: F.website.value, rows }),
          });
        }
        done(rows);
      } catch (e) {
        btn.disabled = false; btn.textContent = L.send;
        fail(L.errSend(S.contactEmail));
      }
    });
  };
})();
