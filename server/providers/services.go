package providers

import (
	"invention-service/db"
	"invention-service/services"

	"github.com/gofiber/fiber/v2"
)

type Services struct {
	InventionService services.InventionService
}

func NewServices(db db.DB) *Services {
	return &Services{
		InventionService: *services.NewInventionService(db),
	}
}

type keyType struct {
	key string
}

var servicesKey = keyType{"services"}

func Handle(p *Services) func(c *fiber.Ctx) error {
	return func(c *fiber.Ctx) error {
		c.Locals(servicesKey, p)
		return c.Next()
	}
}

func GetServices(c *fiber.Ctx) *Services {
	return c.Locals(servicesKey).(*Services)
}
