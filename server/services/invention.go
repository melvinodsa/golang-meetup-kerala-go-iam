package services

import (
	"context"
	"invention-service/db"
	"invention-service/sdk"

	"github.com/google/uuid"
	"go.mongodb.org/mongo-driver/bson"
)

type InventionService struct {
	db db.DB
}

func NewInventionService(db db.DB) *InventionService {
	return &InventionService{db: db}
}

func (s *InventionService) List() ([]sdk.Invention, error) {
	// Implementation for listing inventions
	md := db.Invention{}
	cursor, err := s.db.Find(context.Background(), md, bson.D{{}})
	if err != nil {
		return nil, err
	}
	defer cursor.Close(context.Background())

	var inventions []sdk.Invention
	for cursor.Next(context.Background()) {
		var inv sdk.Invention
		if err := cursor.Decode(&inv); err != nil {
			return nil, err
		}
		inventions = append(inventions, inv)
	}

	return inventions, nil
}

func (s *InventionService) Get(id string) (*sdk.Invention, error) {
	// Implementation for getting a single invention by ID
	md := db.Invention{}
	var inv sdk.Invention
	err := s.db.FindOne(context.Background(), md, bson.M{"_id": id}).Decode(&inv)
	if err != nil {
		return nil, err
	}
	return &inv, nil
}

func (s *InventionService) Create(invention *sdk.Invention) error {
	// Implementation for creating a new invention
	md := db.Invention{}
	invention.ID = uuid.New().String()
	_, err := s.db.InsertOne(context.Background(), md, invention)
	if err != nil {
		return err
	}
	return nil
}
