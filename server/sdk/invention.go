package sdk

type Invention struct {
	ID          string `json:"id" bson:"_id,omitempty"`
	Name        string `json:"name" bson:"name"`
	Description string `json:"description" bson:"description"`
	Creator     string `json:"creator" bson:"creator"`
}
