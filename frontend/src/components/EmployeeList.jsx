import React, { useState, useEffect } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';

const API_URL = `${process.env.REACT_APP_API_URL}/employees` || 'http://localhost:8080/api/employees';

export default function EmployeeManager() {
  const [employees, setEmployees] = useState([]);
  const [displayDialog, setDisplayDialog] = useState(false);
  const [employee, setEmployee] = useState({ id: null, name: '', nickname: '' });
  const [isEditing, setIsEditing] = useState(false);

  // Fetch all employees
  const fetchEmployees = () => {
    fetch(API_URL)
      .then(res => res.json())
      .then(setEmployees)
      .catch(console.error);
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const openNew = () => {
    setEmployee({ id: null, name: '', nickname: '' });
    setIsEditing(false);
    setDisplayDialog(true);
  };

  const editEmployee = (emp) => {
    setEmployee(emp);
    setIsEditing(true);
    setDisplayDialog(true);
  };

  const deleteEmployee = (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      fetch(`${API_URL}/${id}`, { method: 'DELETE' })
        .then(() => fetchEmployees())
        .catch(console.error);
    }
  };

  const saveEmployee = () => {
    const method = employee.id ? 'PUT' : 'POST';
    const url = employee.id ? `${API_URL}/${employee.id}` : API_URL;

    fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(employee),
    })
      .then(() => {
        setDisplayDialog(false);
        fetchEmployees();
      })
      .catch(console.error);
  };

  const onInputChange = (e, field) => {
    const val = e.target.value;
    setEmployee({ ...employee, [field]: val });
  };

  return (
    <div>
      <h2>Employees</h2>
      <Button label="New Employee" icon="pi pi-plus" onClick={openNew} />

      <DataTable value={employees} paginator rows={10} style={{ marginTop: '1rem' }}>
        <Column field="name" header="Name" />
        <Column field="nickname" header="Nickname" />
        <Column
          header="Actions"
          body={(rowData) => (
            <div style={{display: 'flex', gap: '1rem'}}>
              <Button
                icon="pi pi-pencil"
                className="p-button-rounded p-button-success p-mr-2"
                onClick={() => editEmployee(rowData)}
              />
              <Button
                icon="pi pi-trash"
                className="p-button-rounded p-button-danger"
                onClick={() => deleteEmployee(rowData.id)}
              />
            </div>
          )}
        />
      </DataTable>

      <Dialog
        header={isEditing ? 'Edit Employee' : 'New Employee'}
        visible={displayDialog}
        onHide={() => setDisplayDialog(false)}
        modal
      >
        <div className="p-fluid" style={{marginBottom: '1rem'}}>
          <div className="p-field">
            <label htmlFor="name">Name</label>
            <InputText id="name" value={employee.name} onChange={(e) => onInputChange(e, 'name')} />
          </div>
          <div className="p-field">
            <label htmlFor="nickname">Nickname</label>
            <InputText id="nickname" value={employee.nickname} onChange={(e) => onInputChange(e, 'nickname')} />
          </div>
        </div>

        <Button label="Save" icon="pi pi-check" onClick={saveEmployee} className="p-mt-2" />
      </Dialog>
    </div>
  );
}
