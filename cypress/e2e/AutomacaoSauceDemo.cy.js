describe('Cenario: Pagina de Produtos', () => {
  
  beforeEach(() => {
    //Dado que o usuário está na página de login
    cy.visit('https://www.saucedemo.com/v1/index.html');

    //Quando o usuário preenche o campo de usuário com "standard_user"
    cy.xpath("//input[@id='user-name']").type('standard_user');

    //E o usuário preenche o campo de senha com "secret_sauce"
    cy.xpath("//input[@id='password']").type('secret_sauce');

    //e o usuário clica no botão de login
    cy.xpath("//input[@id='login-button']").click();

    //Então o usuário deve ser redirecionado para a página de produtos
    cy.url().should('include', '/inventory.html');
  })

  //Test Case 1
  it('Filtros de pesquisa "Price (low to high)" funcional', () => {
    //quando o usuario seleciona o filtro "Price (low to high)"
    cy.get('.product_sort_container').select('Price (low to high)');

    //entao os produtos sao exibidos em ordem crescente de preco
    cy.xpath("//div[@class='inventory_list']//div[1]//div[3]//div[1]").should('contain', '$7.99');
    cy.wait(2000);

  })

  

  //Test Case 2
  it('Filtros de pesquisa "Price (high to low)" funcional', () => {
    //quando o usuario seleciona o filtro "Price (high to low)"
    cy.get('.product_sort_container').select('Price (high to low)');

    //entao os produtos sao exibidos em ordem decrescente de preco
    cy.xpath("//div[@class='inventory_list']//div[1]//div[3]//div[1]").should('contain', '$49.99');
    cy.wait(2000);
  })

  

  //Test Case 3
  it('Filtros de pesquisa "Name (A to Z)" funcional', () => {
    //quando o usuario seleciona o filtro "Name (A to Z)"
    cy.get('.product_sort_container').select('Name (A to Z)');

    //entao os produtos sao exibidos em ordem alfabetica crescente
    cy.xpath("//div[@class='inventory_list']//div[1]//div[3]//div[1]").then(($nomes) => {
      // transforma NodeList em array de strings
      const nomes = [...$nomes].map(el => el.innerText.trim())

      // cria uma cópia ordenada alfabeticamente
      const nomesOrdenados = [...nomes].sort((a, b) => a.localeCompare(b))

      // valida se a lista original está ordenada
      expect(nomes).to.deep.equal(nomesOrdenados)
    })
    
    cy.wait(2000);
  })

  
  //Test Case 4
  it('Filtros de pesquisa "Name (Z to A)" funcional', () => {
    //quando o usuario seleciona o filtro "Name (Z to A)"
    cy.get('.product_sort_container').select('Name (Z to A)');

    //entao os produtos sao exibidos em ordem alfabetica decrescente
    cy.xpath("//div[@class='inventory_list']//div[1]//div[3]//div[1]").then(($nomes) => {
      // transforma NodeList em array de strings
      const nomes = [...$nomes].map(el => el.innerText.trim())

      // cria uma cópia ordenada alfabeticamente
      const nomesOrdenados = [...nomes].sort((a, b) => b.localeCompare(a))

      // valida se a lista original está ordenada
      expect(nomes).to.deep.equal(nomesOrdenados)
    })

  })


})