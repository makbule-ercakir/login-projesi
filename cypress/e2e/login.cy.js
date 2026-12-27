describe('Login formu', () => {
  beforeEach(() => {
    cy.visit('http://localhost:5173/');
  });

  it('Geçerli e-posta ve şifre ile giriş yapılabilir', () => {
    cy.get('input[name="email"]').type('test@example.com');
    cy.get('input[name="password"]').type('Test123!');
    cy.get('input[name="terms"]').check();
    cy.get('button[type="submit"]').click();
    cy.url().should('include', '/success');
    cy.contains('Giriş Başarılı!').should('be.visible');
  });

  it('Geçersiz e-posta ile giriş yapılamaz', () => {
    cy.get('input[name="email"]').type('invalid-email');
    cy.get('input[name="password"]').type('Test123!');
    cy.get('input[name="terms"]').check();
    cy.get('[data-cy="error"]').should('have.length', 1);
    cy.get('button[type="submit"]').should('be.disabled');
    cy.contains('Geçerli bir e-posta adresi girin.').should('be.visible');
  });
  
  it('Geçersiz e-posta ve gişifre ile giriş yapılamaz', () => {
    cy.get('input[name="email"]').type('invalid-email');
    cy.get('input[name="password"]').type('invalid-password');
    cy.get('input[name="terms"]').check();
    cy.get('[data-cy="error"]').should('have.length', 2);
    cy.get('button[type="submit"]').should('be.disabled');
    cy.contains('Şifre en az 8 karakter uzunluğunda olmalı ve en az bir büyük harf, bir küçük harf, bir rakam ve bir özel karakter içermelidir.').should('be.visible');
  });
  it('Şartlar kabul edilmeden giriş yapılamaz', () => {
    cy.get('input[name="email"]').type('test@example.com');
    cy.get('input[name="password"]').type('Test123!');
    cy.get('button[type="submit"]').should('be.disabled');
  });
});
