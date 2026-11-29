describe("Pizza Sipariş Formu", () => {
    beforeEach(() => {
        cy.visit("http://localhost:5173/OrderPage");
    });

    it("İnputa metin giren test", () => {
        cy.get('[name="isim"]').type('Ada')
        cy.get('[name="isim"]').should('have.value', 'Ada')
    });

    it("3 karakterden kısa isim sipariş butonunu devre dışı bırakır", () => {
        cy.get('[name="boyut"][value="Orta"]').check()
        cy.get('[name="hamurKalinligi"]').select("İnce")

        const validIngredients = ["Pepperoni", "Domates", "Mısır", "Biber"];
        validIngredients.forEach((item) => {
            cy.get(`input[type="checkbox"][value="${item}"]`).check();
        });

        cy.get('[name="isim"]').type("Ad")
        cy.get(".siparis-ver-btn").should("be.disabled")
        cy.get('[name="isim"]').type("a")
        cy.get(".siparis-ver-btn").should("be.enabled")
    });

    it("birden fazla malzeme seçen test", () => {
        cy.get('[name="isim"]').type("Ada")
        cy.get('[name="boyut"][value="Orta"]').check()
        cy.get('[name="hamurKalinligi"]').select("İnce")

        const ingredients = ["Pepperoni", "Domates", "Mısır", "Biber"];
        ingredients.forEach((item) => {
            cy.get(`input[type="checkbox"][value="${item}"]`).check();
        });

        ingredients.forEach((item) => {
            cy.get(`input[type="checkbox"][value="${item}"]`).should("be.checked");
        });
        cy.get(".siparis-ver-btn").should("be.enabled")
    });

    it("3 malzeme seçilince sipariş verilemez", () => {
        cy.get('[name="isim"]').type("Ada")
        cy.get('[name="boyut"][value="Orta"]').check()
        cy.get('[name="hamurKalinligi"]').select("İnce")

        const ingredients = ["Pepperoni", "Domates", "Mısır"];
        ingredients.forEach((item) => {
            cy.get(`input[type="checkbox"][value="${item}"]`).check();
        });

        ingredients.forEach((item) => {
            cy.get(`input[type="checkbox"][value="${item}"]`).should("be.checked");
        });
        cy.get(".siparis-ver-btn").should("be.disabled")
    });

    it("11 tane malzeme seçilince sipariş verilemez", () => {
        cy.get('[name="isim"]').type("Ada")
        cy.get('[name="boyut"][value="Orta"]').check()
        cy.get('[name="hamurKalinligi"]').select("İnce")

        const ingredients = [
            "Pepperoni",
            "Sosis",
            "Kanada Jambonu",
            "Tavuk Izgara",
            "Soğan",
            "Domates",
            "Mısır",
            "Sucuk",
            "Jalepeno",
            "Sarımsak",
            "Biber",
        ];
        ingredients.forEach((item) => {
            cy.get(`input[type="checkbox"][value="${item}"]`).check();
        });

        ingredients.forEach((item) => {
            cy.get(`input[type="checkbox"][value="${item}"]`).should("be.checked");
        });
        cy.get(".siparis-ver-btn").should("be.disabled")
    });

    it("adet sayısı artırılıp azaltılır ve 1'in altına düşmez", () => {
        cy.get(".sayac span").should("have.text", "1")

        cy.get('[aria-label="Adedi artır"]').click()
        cy.get(".sayac span").should("have.text", "2")

        cy.get('[aria-label="Adedi artır"]').click()
        cy.get(".sayac span").should("have.text", "3")

        cy.get('[aria-label="Adedi azalt"]').click()
        cy.get(".sayac span").should("have.text", "2")

        cy.get('[aria-label="Adedi azalt"]').click()
        cy.get(".sayac span").should("have.text", "1")

        cy.get('[aria-label="Adedi azalt"]').click()
        cy.get(".sayac span").should("have.text", "1")
    });

    it("formu gönderince sipariş verisini POST eder", () => {
        cy.intercept("POST", "https://reqres.in/api/users", (req) => {
            req.reply({
                statusCode: 201,
                body: {
                    id: 1,
                    createdAt: "2026-11-28T00:00:00.000Z",
                    ...req.body,
                },
            });
        }).as("pizzaOrder");

        cy.get('[name="isim"]').type("Ada");
        cy.get('[name="boyut"][value="Orta"]').check();
        cy.get('[name="hamurKalinligi"]').select("İnce");

        const ingredients = ["Pepperoni", "Domates", "Mısır", "Biber"];
        ingredients.forEach((item) => {
            cy.get(`input[type="checkbox"][value="${item}"]`).check();
        });

        cy.get(".siparis-ver-btn").click();

        cy.wait("@pizzaOrder").then(({ request, response }) => {
            expect(request.body).to.deep.include({
                name: "Ada",
                size: "Orta",
                dough: "İnce",
                ingredients,
            });
            expect(response.statusCode).to.eq(201);
        });
        cy.location("pathname").should("eq", "/Success");
    });

    it("API isteği başarısız olunca hata gösterir ve sipariş sayfasında kalır", () => {
        cy.intercept("POST", "https://reqres.in/api/users", {
            statusCode: 500,
            body: { message: "Sunucu hatası" },
        }).as("failedOrder");

        cy.get('[name="isim"]').type("Ada");
        cy.get('[name="boyut"][value="Orta"]').check();
        cy.get('[name="hamurKalinligi"]').select("İnce");

        const ingredients = ["Pepperoni", "Domates", "Mısır", "Biber"];
        ingredients.forEach((item) => {
            cy.get(`input[type="checkbox"][value="${item}"]`).check();
        });

        cy.get(".siparis-ver-btn").click();

        cy.wait("@failedOrder").its("response.statusCode").should("eq", 500);
        cy.get('[role="alert"]')
            .should("be.visible")
            .and("have.text", "Sipariş gönderilirken bir hata oluştu. Lütfen tekrar deneyin.");
        cy.location("pathname").should("eq", "/OrderPage");
    });
});
