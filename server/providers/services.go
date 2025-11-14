package providers

import (
	"invention-service/db"
	"invention-service/services"

	"github.com/gofiber/fiber/v2"

	goiam "github.com/melvinodsa/go-iam-sdk/golang"
)

type Services struct {
	InventionService services.InventionService
	Auth             goiam.Service
}

func NewServices(db db.DB) *Services {
	service := goiam.NewService(
		"http://localhost:3000",
		"1c43ab17-fad2-444c-a2d0-d4254f49f9e6",
		"YdQQV1ZKv6Er0ZQGuonuq5gZ_qxOLLac",
	)
	return &Services{
		InventionService: *services.NewInventionService(db),
		Auth:             service,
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
