describe("Authendications",()=>{

    it("Basic Authendiaction",()=>{

        cy.request({
                method:'GET',
                url:'https://postman-echo.com/basic-auth',
                auth:{
                    user:'postman',
                    pass:'password'
                }
        })
        .then((response)=>{
            expect(response.status).to.eq(200)
            expect(response.body.authenticated).to.eq(true);

        })
    })

    it("Digest Authendiaction",()=>{

        cy.request({
                method:'GET',
                url:'https://postman-echo.com/basic-auth',
                auth:{
                    username:'postman',
                    password:'password',
                    method:'digest'
                }
        })
        .then((response)=>{
            expect(response.status).to.eq(200)
            expect(response.body.authenticated).to.eq(true);

        })
    })

    const token="hhhh"
    it("Bearer Token Auth",()=>{

        cy.request({
                method:'GET',
                url:'https://api.github.com/user/repos',
                headers:{
                    Authorization:"Bearer "+token
                }
        })
        .then((response)=>{
            expect(response.status).to.eq(200)
        })
    })

    it("API key Auth",()=>{

        cy.request({
                method:'GET',
                url:'api.openweathermap.org/data/2.5/forecast/',
                qs:{
                    q:'Delhi',
                    appid:"ss22" //api key and value 
                }
        })
        .then((response)=>{
            expect(response.status).to.eq(200);
        })
    })
})