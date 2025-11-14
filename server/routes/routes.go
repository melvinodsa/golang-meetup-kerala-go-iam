package routes

import (
	"invention-service/routes/inventions"

	"github.com/gofiber/fiber/v2"
)

func RegisterRoutes(router fiber.Router) {
	inventions.RegisterRoutes(router.Group("/inventions"))
}
