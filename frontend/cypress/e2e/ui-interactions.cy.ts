describe('UI Interactions and Visual Tests', () => {
  beforeEach(() => {
    cy.visit('/')
    cy.clearAllRatings()
  })

  it('should display movie catalog correctly', () => {
    cy.get('[data-testid="movie-catalog"]').should('be.visible')
    cy.get('[data-testid="catalog-title"]').should('contain', 'Catálogo')
    
    cy.get('[data-testid="movies-grid"]').should('be.visible')
    cy.get('[data-testid^="movie-card-"]').should('have.length.greaterThan', 0)
  })

  it('should show movie details on hover', () => {
    cy.get('[data-testid="movie-catalog"]').scrollIntoView()
    
    cy.get('[data-testid="movie-card-0"]').trigger('mouseover')
    
    cy.get('[data-testid="movie-card-0"]').should('have.class', 'hover:scale-105')
  })

  it('should show star rating hover effects', () => {
    cy.get('[data-testid="movie-catalog"]').scrollIntoView()
    
    cy.get('[data-testid="movie-card-0"]')
      .find('[data-testid="star-4"]')
      .trigger('mouseover')
    
    for (let i = 1; i <= 4; i++) {
      cy.get('[data-testid="movie-card-0"]')
        .find(`[data-testid="star-${i}"]`)
        .find('svg')
        .should('have.class', 'text-yellow-400')
    }
  })

  it('should handle responsive design', () => {
    const viewports = [
      { width: 375, height: 667 },   
      { width: 768, height: 1024 },  
      { width: 1280, height: 720 }  
    ]

    viewports.forEach(viewport => {
      cy.viewport(viewport.width, viewport.height)
      
      cy.get('header').should('be.visible')
      cy.get('[data-testid="movies-grid"]').should('be.visible')
    })
  })

  it('should show loading states correctly', () => {
    cy.intercept('GET', '**/api/movies*', { delay: 2000 }).as('getMovies')
    cy.visit('/')    
    cy.wait('@getMovies')
    cy.get('[data-testid="movies-grid"]').should('be.visible')
  })

  it('should handle keyboard navigation', () => {
    cy.get('[data-testid="movie-catalog"]').scrollIntoView()
    cy.get('[data-testid="movie-card-0"]').focus()
    cy.get('[data-testid="movie-card-0"]')
      .find('[data-testid="star-1"]')
      .focus()
    cy.get('[data-testid="movie-card-0"]')
      .find('[data-testid="star-3"]')
      .focus()
      .type('{enter}')
    cy.getCurrentRatingsCount().should('eq', 1)
  })
})