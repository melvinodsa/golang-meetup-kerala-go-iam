import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Invention } from '../types/invention';

interface InventionCardProps {
    invention: Invention;
    onView: (id: string) => void;
}

export default function InventionCard({ invention, onView }: InventionCardProps) {
    return (
        <Card className="w-full hover:shadow-lg transition-shadow">
            <CardHeader>
                <CardTitle className="text-lg">{invention.name}</CardTitle>
                <CardDescription>Created by: {invention.creator}</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-gray-600 mb-4 h-12 overflow-hidden">
                    {invention.description}
                </p>
                <Button
                    onClick={() => onView(invention.id)}
                    variant="outline"
                    size="sm"
                >
                    View Details
                </Button>
            </CardContent>
        </Card>
    );
}