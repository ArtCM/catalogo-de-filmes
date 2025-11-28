/// <reference types="cypress" />

declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Limpa todas as avaliações do localStorage
       */
      clearAllRatings(): Chainable<void>
      
      /**
       * Avalia um filme pelo índice
       * @param movieIndex - Índice do filme (0-based)
       * @param rating - Nota de 1 a 5
       */
      rateMovieByIndex(movieIndex: number, rating: number): Chainable<void>
      
      /**
       * Avalia múltiplos filmes
       * @param count - Quantidade de filmes para avaliar
       * @param rating - Nota padrão (opcional, default: 3)
       */
      rateMultipleMovies(count: number, rating?: number): Chainable<void>
      
      checkRecommendationsButtonEnabled(): Chainable<boolean>
      
      waitForRecommendationsEnabled(): Chainable<void>
      
      getCurrentRatingsCount(): Chainable<number>
      /**
       * Aguarda a página de recomendações carregar completamente
       */
      waitForRecommendationsPageLoad(): Chainable<void>
    }
  }
}

Cypress.Commands.add('clearAllRatings', () => {
  cy.window().then((win) => {
    win.localStorage.removeItem('movieRatings')
    win.dispatchEvent(new CustomEvent('ratingsChanged', { 
      detail: { ratings: [], count: 0 } 
    }))
  })
  cy.wait(1000)
})

Cypress.Commands.add('rateMovieByIndex', (movieIndex: number, rating: number) => {

  cy.get('[data-testid="movies-grid"]').should('be.visible')

  cy.get(`[data-testid="movie-card-${movieIndex}"]`).should('be.visible').then(($card) => {

    cy.wrap($card).scrollIntoView()
    
    cy.wrap($card).find(`[data-testid="star-${rating}"]`).click()
    
    cy.wait(1000)
    
    cy.window().then((win) => {
      const ratingsJson = win.localStorage.getItem('movieRatings') || '[]'
      const ratings = JSON.parse(ratingsJson)
      expect(ratings.length).to.be.greaterThan(0)
    })
  })
})

Cypress.Commands.add('rateMultipleMovies', (count: number, rating: number = 3) => {
  cy.get('[data-testid="movie-catalog"]').scrollIntoView()
  
  for (let i = 0; i < count; i++) {
    cy.rateMovieByIndex(i, rating)
  }
})

Cypress.Commands.add('checkRecommendationsButtonEnabled', () => {
  return cy.get('[data-testid="recommendations-link"]').then(($button) => {
    const classes = $button.attr('class') || ''
    return !classes.includes('cursor-not-allowed')
  })
})

Cypress.Commands.add('waitForRecommendationsEnabled', () => {
  cy.get('[data-testid="recommendations-link"]', { timeout: 30000 })
    .should('not.have.class', 'cursor-not-allowed')
    .should('not.contain', 'Bloqueado')
})

Cypress.Commands.add('getCurrentRatingsCount', () => {
  return cy.window().then((win) => {
    const ratingsJson = win.localStorage.getItem('movieRatings') || '[]'
    const ratings = JSON.parse(ratingsJson)
    return ratings.length
  })
})

Cypress.Commands.add('waitForRecommendationsPageLoad', () => {
  // Aguarda o header carregar
  cy.get('header').should('be.visible')
  
  // Aguarda o conteúdo principal carregar
  cy.get('.min-h-screen').should('be.visible')
  
  // Aguarda um dos elementos específicos aparecer
  cy.get('[data-testid="insufficient-ratings-title"], [data-testid="recommendations-title"]', { timeout: 15000 })
    .should('exist')
})

export {}


