package db

type demo struct{}

func (d demo) DbName() string {
	return "demo"
}

type Invention struct {
	demo
}

func (i Invention) Name() string {
	return "inventions"
}
