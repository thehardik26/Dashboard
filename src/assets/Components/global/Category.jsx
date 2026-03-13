import React, { useState, useEffect } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { 
    Box, Avatar, IconButton, Tooltip, CircularProgress, 
    Modal, Typography, Button, TextField 
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import axios from 'axios';

export default function Category() {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [openView, setOpenView] = useState(false);
    const [openEdit, setOpenEdit] = useState(false);

    const API_URL = "https://698044146570ee87d50e9697.mockapi.io/dashboard/v1/category";

    const fetchCategories = async () => {
        try {
            setLoading(true);
            const response = await axios.get(API_URL);
            setRows(response.data);
        } catch (error) {
            console.error("Fetch Error:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchCategories(); }, []);

    const handleView = (category) => {
        setSelectedCategory(category);
        setOpenView(true);
    };

    const handleEdit = (category) => {
        setSelectedCategory({ ...category }); 
        setOpenEdit(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this category?")) {
            try {
                await axios.delete(`${API_URL}/${id}`);
                setRows(rows.filter((row) => row.id !== id));
                alert("Category Deleted Successfully");
            } catch (error) {
                alert("Failed to delete category");
            }
        }
    };

    const handleUpdate = async () => {
        try {
            const response = await axios.put(`${API_URL}/${selectedCategory.id}`, selectedCategory);
            setRows(rows.map(row => row.id === selectedCategory.id ? response.data : row));
            setOpenEdit(false);
            alert("Updated successfully!");
        } catch (error) {
            alert("Update failed");
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setSelectedCategory(prev => ({ ...prev, [name]: value }));
    };

    const columns = [
        { field: 'id', headerName: 'ID', width: 70 },
        {
            field: 'image',
            headerName: 'Image',
            width: 80,
            renderCell: (params) => <Avatar src={params.value} sx={{ width: 40, height: 40 }} />,
        },
        { field: 'name', headerName: 'Players Name', width: 200, flex: 1 },
        { field: 'description', headerName: 'Description', width: 350, flex: 2 },
        {
            field: 'actions',
            headerName: 'Actions',
            width: 150,
            renderCell: (params) => (
                <div className="flex items-center gap-2 h-full">
                    <Tooltip title="View">
                        <IconButton onClick={() => handleView(params.row)}>
                            <VisibilityIcon className="text-slate-500 hover:text-cyan-500" />
                        </IconButton>
                    </Tooltip>
                    <Tooltip title="Edit">
                        <IconButton onClick={() => handleEdit(params.row)}>
                            <EditIcon className="text-blue-500 hover:text-blue-700" />
                        </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete">
                        <IconButton onClick={() => handleDelete(params.row.id)}>
                            <DeleteIcon className="text-red-400 hover:text-red-600" />
                        </IconButton>
                    </Tooltip>
                </div>
            ),
        },
    ];

    const modalStyle = {
        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
        width: 450, bgcolor: 'white', borderRadius: 4, p: 4, textAlign: 'center', boxShadow: 24
    };

    return (
        <div className="p-6 w-full min-h-screen bg-[#031221]">
            <h1 className="text-3xl font-bold text-white mb-6">Team Management</h1>

            <Box sx={{ height: 600, width: '100%', bgcolor: 'white', borderRadius: '12px', p: 1 }}>
                {loading ? (
                    <Box display="flex" justifyContent="center" alignItems="center" height="100%">
                        <CircularProgress />
                    </Box>
                ) : (
                    <DataGrid rows={rows} columns={columns} disableRowSelectionOnClick />
                )}
            </Box>
            <Modal open={openView} onClose={() => setOpenView(false)}>
                <Box sx={modalStyle}>
                    <Typography variant="h5" fontWeight="bold">{selectedCategory?.name}</Typography>
                    <img 
                        src={selectedCategory?.image} 
                        alt="preview" 
                        className="w-full h-40 object-contain my-4 rounded-lg bg-gray-50" 
                    />
                    <Typography variant="body2" color="textSecondary">{selectedCategory?.description}</Typography>
                    <Button onClick={() => setOpenView(false)} sx={{ mt: 3 }} variant="contained" fullWidth>Close</Button>
                </Box>
            </Modal>
            <Modal open={openEdit} onClose={() => setOpenEdit(false)}>
                <Box sx={modalStyle}>
                    <Typography variant="h6" fontWeight="bold" mb={3}>Edit Category</Typography>
                    
                    <TextField
                        fullWidth
                        label="Category Name"
                        name="name"
                        value={selectedCategory?.name || ''}
                        onChange={handleInputChange}
                        margin="normal"
                    />
                    
                    <TextField
                        fullWidth
                        label="Image URL"
                        name="image"
                        value={selectedCategory?.image || ''}
                        onChange={handleInputChange}
                        margin="normal"
                    />

                    <TextField
                        fullWidth
                        label="Description"
                        name="description"
                        multiline
                        rows={3}
                        value={selectedCategory?.description || ''}
                        onChange={handleInputChange}
                        margin="normal"
                    />

                    <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
                        <Button onClick={() => setOpenEdit(false)} variant="outlined" fullWidth>Cancel</Button>
                        <Button onClick={handleUpdate} variant="contained" color="primary" fullWidth>Save Changes</Button>
                    </Box>
                </Box>
            </Modal>
        </div>
    );
}