describe('Heavy AG Grid Lookup Stress Test', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173/grid.html');
  });

  it('runs repeated broad text scans and viewport scrolls across rows', () => {
    cy.log(`Browser: ${Cypress.browser.name} v${Cypress.browser.version}`);

    const targetIndices = [25, 500, 2500, 5000, 7500, 9999];

    cy.then(() => performance.mark('heavy-suite-start'));

    targetIndices.forEach((idx) => {
      const targetText = `Engineer ${idx}`;

      cy.then(() => performance.mark(`scan-start-${idx}`));

      // Scroll the AG Grid body viewport incrementally so virtualized rows mount/unmount
      cy.get('.ag-body-viewport').then(($vp) => {
        const vp = $vp[0];
        if (vp && vp.scrollHeight > vp.clientHeight) {
          const ratio = idx / 10000;
          vp.scrollTop = Math.floor((vp.scrollHeight - vp.clientHeight) * ratio);
        }
      });

      // Broad text scan across rendered grid cells (forces text/visibility checks on matching/rendered nodes)
      cy.contains('.ag-cell', targetText, { timeout: 15000 })
        .should('be.visible')
        .then(() => {
          performance.mark(`scan-end-${idx}`);
          performance.measure(`scan-${idx}`, `scan-start-${idx}`, `scan-end-${idx}`);
          const ms = performance.getEntriesByName(`scan-${idx}`)[0].duration;
          cy.task('log', `[${targetText}] broad cell lookup: ${ms.toFixed(2)} ms`);
        });
    });

    cy.then(() => {
      performance.mark('heavy-suite-end');
      performance.measure('heavy-suite-total', 'heavy-suite-start', 'heavy-suite-end');
      const totalMs = performance.getEntriesByName('heavy-suite-total')[0].duration;
      cy.task('log', `Total heavy lookup loop time: ${totalMs.toFixed(2)} ms`);
    });
  });
});