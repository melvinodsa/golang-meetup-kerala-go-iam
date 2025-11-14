import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Plus, Lightbulb } from 'lucide-react';
import InventionCard from './InventionCard';
import type { Invention } from '../types/invention';
import inventionService from '../services/invention.service';
import { useGoIam } from '@goiam/react';

interface InventionListProps {
    onCreateNew: () => void;
    onViewInvention: (id: string) => void;
    refreshTrigger?: number;
}

export default function InventionList({
    onCreateNew,
    onViewInvention,
    refreshTrigger = 0
}: InventionListProps) {
    const [inventions, setInventions] = useState<Invention[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const { fetch } = useGoIam();

    const fetchInventions = async () => {
        try {
            setIsLoading(true);
            setError(null);
            const data = await inventionService.getAllInventions(fetch);
            setInventions(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to fetch inventions');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchInventions();
    }, [refreshTrigger]);

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[200px]">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    if (error) {
        return (
            <Alert variant="destructive">
                <AlertDescription>
                    {error}
                    <Button
                        onClick={fetchInventions}
                        variant="outline"
                        size="sm"
                        className="ml-2"
                    >
                        Retry
                    </Button>
                </AlertDescription>
            </Alert>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Lightbulb className="h-6 w-6 text-yellow-500" />
                    <h2 className="text-2xl font-bold">My Inventions</h2>
                </div>
                <Button onClick={onCreateNew} className="flex items-center gap-2">
                    <Plus className="h-4 w-4" />
                    New Invention
                </Button>
            </div>

            {inventions.length === 0 ? (
                <div className="text-center py-12">
                    <Lightbulb className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No inventions yet</h3>
                    <p className="text-gray-500 mb-4">
                        Start building the future by creating your first invention!
                    </p>
                    <Button onClick={onCreateNew}>Create Your First Invention</Button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {inventions.map((invention) => (
                        <InventionCard
                            key={invention.id}
                            invention={invention}
                            onView={onViewInvention}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}