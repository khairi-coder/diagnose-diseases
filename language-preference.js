(() => {
  const storageKey = "bilharzia-watch-language";
  const browserLanguage = navigator.language?.toLowerCase().startsWith("ha") ? "ha" : "en";

  window.bilharziaLanguage = {
    get() {
      try {
        const saved = localStorage.getItem(storageKey);
        if (saved === "en" || saved === "ha") return saved;
      } catch {}
      try {
        const saved = sessionStorage.getItem(storageKey);
        if (saved === "en" || saved === "ha") return saved;
      } catch {}
      return browserLanguage;
    },
    set(language) {
      if (language !== "en" && language !== "ha") return;
      try {
        localStorage.setItem(storageKey, language);
      } catch {
        sessionStorage.setItem(storageKey, language);
      }
    }
  };
})();
