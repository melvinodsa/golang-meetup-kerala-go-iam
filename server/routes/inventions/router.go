package inventions

import "github.com/gofiber/fiber/v2"

func RegisterRoutes(router fiber.Router) {
	v1Path := "/v1"
	v1Router := router.Group(v1Path)
	v1Router.Post("/", CreateInvention)
	v1Router.Get("/", ListInventions)
	v1Router.Get("/:id", GetInvention)
}
