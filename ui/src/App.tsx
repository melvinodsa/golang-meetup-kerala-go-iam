import { useState } from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import InventionList from './components/InventionList';
import InventionForm from './components/InventionForm';
import InventionDetail from './components/InventionDetail';
import inventionService from './services/invention.service';
import type { InventionFormData } from './types/invention';
import './App.css';

type ViewState = 'list' | 'create' | 'detail';

function App() {
  const [currentView, setCurrentView] = useState<ViewState>('list');
  const [selectedInventionId, setSelectedInventionId] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleCreateInvention = async (inventionData: InventionFormData) => {
    try {
      setIsCreating(true);
      setCreateError(null);
      await inventionService.createInvention(inventionData);
      setCurrentView('list');
      setRefreshTrigger(prev => prev + 1); // Trigger refresh of the list
    } catch (error) {
      setCreateError(error instanceof Error ? error.message : 'Failed to create invention');
    } finally {
      setIsCreating(false);
    }
  };

  const handleViewInvention = (id: string) => {
    setSelectedInventionId(id);
    setCurrentView('detail');
  };

  const handleBackToList = () => {
    setCurrentView('list');
    setSelectedInventionId(null);
  };

  const handleCreateNew = () => {
    setCurrentView('create');
    setCreateError(null);
  };

  const handleCancelCreate = () => {
    setCurrentView('list');
    setCreateError(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Invention Manager
          </h1>
          <p className="text-gray-600">
            Manage and showcase your brilliant inventions
          </p>
        </div>

        {/* Main Content */}
        {currentView === 'list' && (
          <InventionList
            onCreateNew={handleCreateNew}
            onViewInvention={handleViewInvention}
            refreshTrigger={refreshTrigger}
          />
        )}

        {currentView === 'detail' && selectedInventionId && (
          <InventionDetail
            inventionId={selectedInventionId}
            onBack={handleBackToList}
          />
        )}

        {/* Create Invention Dialog */}
        <Dialog open={currentView === 'create'} onOpenChange={(open) => {
          if (!open) handleCancelCreate();
        }}>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Create New Invention</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              {createError && (
                <Alert variant="destructive">
                  <AlertDescription>{createError}</AlertDescription>
                </Alert>
              )}
              <InventionForm
                onSubmit={handleCreateInvention}
                isLoading={isCreating}
                onCancel={handleCancelCreate}
              />
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

export default App
