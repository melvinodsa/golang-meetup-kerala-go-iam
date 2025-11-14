import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ArrowLeft, User } from 'lucide-react';
import type { Invention } from '../types/invention';
import inventionService from '../services/invention.service';

interface InventionDetailProps {
    inventionId: string;
    onBack: () => void;
}

export default function InventionDetail({ inventionId, onBack }: InventionDetailProps) {
    const [invention, setInvention] = useState<Invention | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchInvention = async () => {
            try {
                setIsLoading(true);
                setError(null);
                const data = await inventionService.getInventionById(inventionId);
                setInvention(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to fetch invention details');
            } finally {
                setIsLoading(false);
            }
        };

        if (inventionId) {
            fetchInvention();
        }
    }, [inventionId]);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="space-y-4">
                <Button onClick={onBack} variant="outline" className="flex items-center gap-2">
                    <ArrowLeft className="h-4 w-4" />
                    Back to List
                </Button>
                <Alert variant="destructive">
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            </div>
        );
    }

    if (!invention) {
        return (
            <div className="space-y-4">
                <Button onClick={onBack} variant="outline" className="flex items-center gap-2">
                    <ArrowLeft className="h-4 w-4" />
                    Back to List
                </Button>
                <Alert>
                    <AlertDescription>Invention not found.</AlertDescription>
                </Alert>
            </div>
        );
    }

    return (
        <div className="space-y-6 max-w-4xl mx-auto">
            <Button onClick={onBack} variant="outline" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to List
            </Button>

            <Card>
                <CardHeader>
                    <CardTitle className="text-3xl">{invention.name}</CardTitle>
                    <div className="flex items-center gap-4 text-gray-600">
                        <div className="flex items-center gap-1">
                            <User className="h-4 w-4" />
                            <span>Created by: {invention.creator}</span>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div>
                        <h3 className="text-lg font-semibold mb-3">Description</h3>
                        <div className="prose max-w-none">
                            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                                {invention.description}
                            </p>
                        </div>
                    </div>

                    <div className="bg-gray-50 p-4 rounded-lg">
                        <h3 className="text-lg font-semibold mb-2">Invention Details</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                            <div>
                                <span className="font-medium">ID:</span>
                                <span className="ml-2 font-mono text-xs bg-gray-200 px-2 py-1 rounded">
                                    {invention.id}
                                </span>
                            </div>
                            <div>
                                <span className="font-medium">Creator:</span>
                                <span className="ml-2">{invention.creator}</span>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}