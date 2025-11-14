package main

import (
	"invention-service/config"
	"invention-service/db"
	"invention-service/providers"
	"invention-service/routes"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/log"
	"github.com/gofiber/fiber/v2/middleware/cors"
)

func main() {
	app := fiber.New(fiber.Config{
		ReadBufferSize: 8192,
	})

	cnf := config.NewConfig()
	d, err := db.NewMongoConnection(cnf.MongoUrl)
	if err != nil {
		log.Fatal(err)
		return
	}
	svcs := providers.NewServices(d)
	app.Use(providers.Handle(svcs))
	app.Use(cors.New())

	routes.RegisterRoutes(app)

	for _, route := range app.GetRoutes() {
		if route.Method == "OPTIONS" || route.Method == "HEAD" || route.Method == "TRACE" || route.Method == "CONNECT" {
			continue
		}
		if route.Path == "/" {
			continue
		}
		log.Infof("%s %s", route.Method, route.Path)
	}

	err = app.Listen(":" + cnf.Port)
	if err != nil {
		log.Fatal(err)
		return
	}
}
