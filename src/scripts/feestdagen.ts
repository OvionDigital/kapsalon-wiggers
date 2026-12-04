// Verbergt het feestdagenblok en de melding in de boekingskaart zodra de
// periode voorbij is, ook als de site sindsdien niet opnieuw is gebouwd. Elk
// element draagt de einddatum zelf in data-feestdagen-verloopt.
//
// In astro:page-load gewrapt voor View Transitions (ClientRouter in
// BaseLayout.astro): dit script draait als module maar één keer per sessie.
function verbergVerlopen() {
  const nu = Date.now();
  document
    .querySelectorAll<HTMLElement>("[data-feestdagen-verloopt]")
    .forEach((el) => {
      const verloopt = Date.parse(el.dataset.feestdagenVerloopt ?? "");
      if (!Number.isNaN(verloopt) && nu >= verloopt) el.hidden = true;
    });
}

document.addEventListener("astro:page-load", verbergVerlopen);

// De link in de afspraakdialoog: sluit de dialoog, anders blijft die op de
// contactpagina zelf over het feestdagenblok heen staan.
document.addEventListener("click", (event) => {
  const link = (event.target as Element | null)?.closest(
    "[data-feestdagen-link]",
  );
  link?.closest("dialog")?.close();
});
