
/*
pre-requisite :generate auth code 
https://github.com/login/oauth/authorize/{client_id}


1)Get the OAuth2 access token 
send url post --> https://github.com/login/oauth/access_token
query params : client_id, client_secret,code

2)Send GET request by using access token .
https://api.github.com/user/repos
Auth:accesstoken
*/
describe("OAuth2",()=>{
    let accessToken="";
    it("Getting access token",()=>{

        cy.request({
                method:'POST',
                url:"https://github.com/login/oauth/access_token",
                qs:{
                    client_id:"2222333",
                    client_secret:"66tysghgsh",
                    code:'3ddd'
                }
        })
        .then((response)=>{
            //
            let params=response.body.split('&');
            accessToken=params[0].split("=")[1];

        })
    })

    it("OAuth2",()=>{
        cy.request({
                method:'GET',
                url:'https://api.github.com/user/repos',
                headers:{
                    Authorization:"Bearer "+accessToken
                }
        })
        .then((response)=>{
            expect(response.status).to.eq(200);
            expect(response.body[0].id).to.equal(222999);
        })
    })

})