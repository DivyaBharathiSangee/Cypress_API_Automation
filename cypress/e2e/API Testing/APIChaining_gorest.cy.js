/*
POST https://gorest.co.in/public/v2/users
PUT https://gorest.co.in/public/v2/users/${userId}
DELETE https://gorest.co.in/public/v2/users/${userId}
*/


describe("GorestApi chaining", () => {

    let auth_token = "Bearer 9a1b6706cfc2f6180c35a03a23d23dd172425d7f16aaed84eddb98c185ace6d2"

    it("create ,update ,delete user in Gorest API", () => {
        cy.request({
            method: 'POST',
            url: 'https://gorest.co.in/public/v2/users',
            body: {
                name: 'Divya',
                email: Math.random().toString(5).substring(2) + "@gmail.com",
                gender: 'Female',
                status: 'active'
            },
            headers: {
                Authorization: auth_token
            }
        })
            .then((response) => {
                expect(response.status).to.eq(201)
                const userId = response.body.id
                //update username 
                cy.request({
                    method: 'PUT',
                    url: `https://gorest.co.in/public/v2/users/${userId}`,
                    body: {
                        name: 'Bharathy'

                    },
                    headers: {
                        Authorization: auth_token
                    }
                })
                    .then((response) => {
                        expect(response.status).to.eq(200)
                        expect(response.body.name).to.equal('Bharathy')

                        //delete resource
                        cy.request({
                            method: 'DELETE',
                            url: `https://gorest.co.in/public/v2/users/${userId}`,
                            headers: {
                                Authorization: auth_token
                            }
                        })
                            .then((response) => {
                                expect(response.status).to.eq(204)
                            })
                    })
            })
    })
})