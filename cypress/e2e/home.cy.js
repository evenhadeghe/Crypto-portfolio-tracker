describe('My app', () => {
  it('loads homepage', () => {
    cy.visit('http://localhost:5173')

    cy.contains('Crypto Portfolio Tracker')
    cy.contains('Add Coin')
    cy.contains('My Portfolio')
  })
})