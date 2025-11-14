export interface Invention {
    id: string;
    name: string;
    description: string;
    creator: string;
}

export interface CreateInventionRequest {
    name: string;
    description: string;
}

export interface InventionFormData {
    name: string;
    description: string;
}