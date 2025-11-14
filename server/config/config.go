package config

type Config struct {
	Host     string `json:"host"`
	Port     string `json:"port"`
	MongoUrl string `json:"mongo_url"`
}

func NewConfig() *Config {
	return &Config{
		Host:     "localhost",
		Port:     "8080",
		MongoUrl: "mongodb://localhost:27017",
	}
}
