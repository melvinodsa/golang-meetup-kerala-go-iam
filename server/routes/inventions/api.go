package inventions

import (
	"invention-service/providers"
	"invention-service/sdk"

	"github.com/gofiber/fiber/v2"
)

func ListInventions(c *fiber.Ctx) error {
	svc := providers.GetServices(c)
	inventions, err := svc.InventionService.List()
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
			"error": "Failed to fetch inventions",
		})
	}
	return c.JSON(inventions)
}

func GetInvention(c *fiber.Ctx) error {
	svc := providers.GetServices(c)
	id := c.Params("id")
	invention, err := svc.InventionService.Get(id)
	if err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
			"error": "Failed to fetch invention",
		})
	}
	return c.JSON(invention)
}

func CreateInvention(c *fiber.Ctx) error {
	svc := providers.GetServices(c)
	var invention sdk.Invention
	if err := c.BodyParser(&invention); err != nil {
		return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{
			"error": "Invalid request body",
		})
	}
	if err := svc.InventionService.Create(&invention); err != nil {
		return c.Status(fiber.StatusInternalServerError).JSON(fiber.Map{
			"error": "Failed to create invention",
		})
	}
	return c.Status(fiber.StatusCreated).JSON(invention)
}
