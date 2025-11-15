import { useEffect, useState } from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import InventionList from './components/InventionList';
import InventionForm from './components/InventionForm';
import InventionDetail from './components/InventionDetail';
import inventionService from './services/invention.service';
import type { InventionFormData } from './types/invention';
import { useGoIam } from '@goiam/react';
import './App.css';
import { Button } from './components/ui/button';

type ViewState = 'list' | 'create' | 'detail';

function App() {
  const [currentView, setCurrentView] = useState<ViewState>('list');
  const [selectedInventionId, setSelectedInventionId] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const { user, login, fetch, logout, verify, loadedState, verifying, setBaseUrl, setClientId, dashboardMe, setCallbackPageUrl } = useGoIam();

  useEffect(() => {
    // Configure the SDK
    setBaseUrl('http://localhost:3000');
    setClientId('d7917983-8066-4daa-ba55-97def6cf4f6b');
    setCallbackPageUrl('http://localhost:5174/auth');

    // Load user data on app start
    if (!loadedState) {
      dashboardMe(true).then(() => {
        console.log('App initialized and user data requested');
      });
    }
  }, [setBaseUrl, setClientId, dashboardMe, user, loadedState]);

  useEffect(() => {
    if (window.location.pathname === '/auth' && !verifying) {
      const params = new URLSearchParams(window.location.search)
      verify(params.get('code_challenge') || '', params.get('code') || '').then(() => {
        window.history.replaceState({}, document.title, "/");
      });
    }
  }, [verify, verifying]);


  const handleCreateInvention = async (inventionData: InventionFormData) => {
    try {
      setIsCreating(true);
      setCreateError(null);
      await inventionService.createInvention(inventionData, fetch);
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

  if (!loadedState) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-600">Loading...</p>
      </div>
    )
  }

  if (!user) {

    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white p-8 rounded shadow-md text-center">
          <h1 className="text-2xl font-bold mb-4">Welcome to Invention Manager</h1>
          <p className="mb-6">Please log in to manage your inventions.</p>
          <button
            onClick={() => login()}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Log In
          </button>
        </div>
      </div>
    )
  }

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
        <div>
          <p className="text-gray-700 mb-4">Logged in as: <strong>{user.email}</strong></p>
          <Button variant="outline" onClick={() => { logout() }}>Log Out</Button>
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
