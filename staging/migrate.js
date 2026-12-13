/* Generated from src/ – do not edit, run npm run build */
var LotwiseMigrate = (function() {
  "use strict";
  function isMigrateBundle(j) {
    return !!(j && j.lotwise === "migrate-bundle");
  }
  function isJournalExport(j) {
    return !!(j && j.lotwise === "journal" && j.data && Array.isArray(j.data.trades));
  }
  function isAccountsExport(j) {
    return !!(j && j.lotwise === "accounts");
  }
  function journalPayload(j) {
    if (!j) return null;
    if (isMigrateBundle(j)) {
      var inner = j.journal;
      if (isJournalExport(inner)) return inner;
      if (inner && Array.isArray(inner.trades)) {
        return { lotwise: "journal", version: inner.version || 1, data: inner };
      }
      return null;
    }
    if (isJournalExport(j)) return j;
    return null;
  }
  function accountsPayload(j) {
    if (!j) return null;
    if (isMigrateBundle(j)) {
      var inner = j.accounts;
      if (isAccountsExport(inner)) return inner;
      return null;
    }
    if (isAccountsExport(j)) return j;
    return null;
  }
  function applySettings(settings, storage) {
    if (!settings || !storage) return;
    try {
      if (settings.tc_lang) storage.setItem("tc_lang", settings.tc_lang);
      if (settings.lw_lang) storage.setItem("lw_lang", settings.lw_lang);
      if (settings.lw_pair) storage.setItem("lw_pair", settings.lw_pair);
      if (settings.lw_risk_unit) storage.setItem("lw_risk_unit", settings.lw_risk_unit);
    } catch (e) {
    }
  }
  function applyImport(j, storage) {
    var out = { ok: false, wroteJournal: false, wroteAccounts: false };
    if (!j || !storage) return out;
    if (isMigrateBundle(j)) {
      var jp = journalPayload(j);
      if (jp) {
        try {
          storage.setItem("lw_journal", JSON.stringify(jp.data));
          out.wroteJournal = true;
        } catch (e) {
        }
      }
      var ap = accountsPayload(j);
      if (ap) {
        try {
          if (ap.live) {
            storage.setItem("lw_acc_live", JSON.stringify(ap.live));
            out.wroteAccounts = true;
          }
          if (ap.replay) {
            storage.setItem("lw_acc_replay", JSON.stringify(ap.replay));
            out.wroteAccounts = true;
          }
        } catch (e) {
        }
      }
      applySettings(j.settings, storage);
      out.ok = out.wroteJournal || out.wroteAccounts || !!(j.settings && (j.settings.tc_lang || j.settings.lw_pair));
      if (!out.ok && (j.journal || j.accounts || j.settings)) {
        out.ok = true;
      }
      return out;
    }
    if (isJournalExport(j)) {
      try {
        storage.setItem("lw_journal", JSON.stringify(j.data));
        out.wroteJournal = true;
        out.ok = true;
      } catch (e) {
      }
      return out;
    }
    if (isAccountsExport(j)) {
      try {
        if (j.live) {
          storage.setItem("lw_acc_live", JSON.stringify(j.live));
          out.wroteAccounts = true;
        }
        if (j.replay) {
          storage.setItem("lw_acc_replay", JSON.stringify(j.replay));
          out.wroteAccounts = true;
        }
        out.ok = out.wroteAccounts;
      } catch (e) {
      }
      return out;
    }
    return out;
  }
  return {
    isMigrateBundle,
    isJournalExport,
    isAccountsExport,
    journalPayload,
    accountsPayload,
    applySettings,
    applyImport
  };
})();
if (typeof module !== "undefined" && module.exports) module.exports = LotwiseMigrate;
