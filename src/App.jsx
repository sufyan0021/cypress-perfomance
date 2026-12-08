import { useMemo } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community';

ModuleRegistry.registerModules([AllCommunityModule]);

export default function App() {
  const rowData = useMemo(
    () =>
      Array.from({ length: 10000 }, (_, i) => ({
        id: i,
        user: `Engineer ${i}`,
        department: 'Platform Team',
        status: 'Active',
      })),
    []
  );

  const colDefs = useMemo(
    () => [
      { field: 'id', headerName: 'ID', width: 100 },
      { field: 'user', headerName: 'User', flex: 1 },
      { field: 'department', headerName: 'Department', flex: 1 },
      { field: 'status', headerName: 'Status', width: 140 },
    ],
    []
  );

  return (
    <main>
      <h1>AG Grid Large Dataset Lab</h1>
      <div style={{ height: 600, width: '100%' }}>
        <AgGridReact rowData={rowData} columnDefs={colDefs} />
      </div>
    </main>
  );
}