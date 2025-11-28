describe('Movie Ratings and Recommendations', () => {
  beforeEach(() => {
    cy.visit('/')
    cy.clearAllRatings()
  })

  it('should start with recommendations disabled', () => {
    cy.getCurrentRatingsCount().should('eq', 0)
    
    cy.checkRecommendationsButtonEnabled().should('be.false')
    
    cy.get('[data-testid="recommendations-link"]')
      .should('have.class', 'cursor-not-allowed')
      .should('contain', 'Bloqueado')
  })

  it('should enable recommendations after rating 5 movies', () => {
    cy.rateMultipleMovies(5, 4)
    cy.getCurrentRatingsCount().should('eq', 5)
    cy.waitForRecommendationsEnabled()
    cy.checkRecommendationsButtonEnabled().should('be.true')
    cy.get('[data-testid="recommendations-link"]')
      .should('not.have.class', 'cursor-not-allowed')
      .should('not.contain', 'Bloqueado')
  })

  it('should navigate to recommendations page after rating 5 movies', () => {
    cy.rateMultipleMovies(5, 3)
    cy.waitForRecommendationsEnabled()
    cy.get('[data-testid="recommendations-link"]').click()
    cy.url().should('include', '/recomendacoes')
    cy.get('[data-testid="recommendations-title"]')
      .should('be.visible')
      .should('contain', 'Suas Recomendações')
  })

  it('should show insufficient ratings message when accessing recommendations directly', () => {
    cy.visit('/recomendacoes')
    cy.waitForRecommendationsPageLoad()
    cy.get('[data-testid="insufficient-ratings-title"]')
      .should('be.visible')
      .should('contain', 'Avalie mais filmes')
    cy.get('[data-testid="ratings-count"]')
      .should('contain', '0/5')
  })

  it('should prevent navigation to recommendations when clicking disabled link', () => {
    cy.get('[data-testid="recommendations-link"]').click()
    cy.url().should('not.include', '/recomendacoes')
  })

  it('should rate individual movies correctly', () => {
    cy.get('[data-testid="movie-catalog"]').scrollIntoView()
    cy.rateMovieByIndex(0, 5)
    cy.getCurrentRatingsCount().should('eq', 1)
    cy.rateMovieByIndex(1, 3)
    cy.getCurrentRatingsCount().should('eq', 2)
    cy.get('[data-testid="movie-card-0"]')
      .find('[data-testid="star-5"]')
      .find('svg')
      .should('have.class', 'fill-yellow-400')
    
    cy.get('[data-testid="movie-card-1"]')
      .find('[data-testid="star-3"]')
      .find('svg')
      .should('have.class', 'fill-yellow-400')
  })

  it('should clear all ratings from recommendations page', () => {
    cy.rateMultipleMovies(5, 4)
    cy.waitForRecommendationsEnabled()
    cy.get('[data-testid="recommendations-link"]').click()
    cy.get('[data-testid="clear-ratings-button"]').click()
    cy.url().should('not.include', '/recomendacoes')
    cy.getCurrentRatingsCount().should('eq', 0)
    cy.checkRecommendationsButtonEnabled().should('be.false')
  })
})

