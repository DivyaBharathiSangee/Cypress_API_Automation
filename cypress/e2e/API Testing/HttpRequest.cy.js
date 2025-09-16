describe("HTTP Requests",()=>{
    it("GET call",()=>{
        cy.request('GET','https://jsonplaceholder.typicode.com/posts/1')
        .its('status')
        .should('equal',200);
    })
    it('POST call',()=>{
        cy.request({

            method:'POST',
            url:'https://jsonplaceholder.typicode.com/posts/',
            body:{
                ttle:"Test post",
                body:"This is post call",
                userId:1
            }
        })
        .its('status')
         .should('equal',201);
        
    })
})