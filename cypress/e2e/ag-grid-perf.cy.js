describe('AG Grid Lookup Timing in Electron', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173/grid.html');
  });

  it('measures text scan vs targeted attribute lookup', () => {
    cy.log(`Browser: ${Cypress.browser.name} v${Cypress.browser.version}`);

    // 1. Broad scan across rendered grid cells
    cy.then(() => performance.mark('slow-start'));
    cy.contains('.ag-cell', 'Engineer 5')
      .should('be.visible')
      .then(() => {
        performance.mark('slow-end');
        performance.measure('slow-lookup', 'slow-start', 'slow-end');
        const ms = performance.getEntriesByName('slow-lookup')[0].duration;
        cy.log(`Broad cell text lookup: ${ms.toFixed(2)} ms`);
      });

    // 2. Targeted selector on a specific row/column attribute
    cy.then(() => performance.mark('fast-start'));
    cy.get('.ag-row[row-index="5"] .ag-cell[col-id="user"]')
      .should('be.visible')
      .then(() => {
        performance.mark('fast-end');
        performance.measure('fast-lookup', 'fast-start', 'fast-end');
        const ms = performance.getEntriesByName('fast-lookup')[0].duration;
        cy.log(`Targeted attribute lookup: ${ms.toFixed(2)} ms`);
      });
  });
});