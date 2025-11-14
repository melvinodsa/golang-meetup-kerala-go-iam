import { useGoIam } from '@goiam/react';
import type { Invention, CreateInventionRequest } from '../types/invention';

const API_BASE_URL = 'http://localhost:8080';

class InventionService {
    private baseUrl: string;

    constructor(baseUrl: string = API_BASE_URL) {
        this.baseUrl = baseUrl;
    }

    async getAllInventions(fetch: any): Promise<Invention[]> {
        const response = await fetch(`${this.baseUrl}/inventions/v1`);
        if (!response.ok) {
            throw new Error(`Failed to fetch inventions: ${response.statusText}`);
        }
        return response.json();
    }

    async getInventionById(id: string): Promise<Invention> {
        const response = await fetch(`${this.baseUrl}/inventions/v1/${id}`);
        if (!response.ok) {
            throw new Error(`Failed to fetch invention: ${response.statusText}`);
        }
        return response.json();
    }

    async createInvention(invention: CreateInventionRequest): Promise<Invention> {
        const response = await fetch(`${this.baseUrl}/inventions/v1`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(invention),
        });

        if (!response.ok) {
            throw new Error(`Failed to create invention: ${response.statusText}`);
        }

        return response.json();
    }
}

export default new InventionService();