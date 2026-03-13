import React, { useState, useEffect } from 'react';
import { DataGrid } from '@mui/x-data-grid';

import {
    Box,
    Avatar,
    IconButton,
    CircularProgress,
    Modal,
    Typography,
    Button,
    TextField,
    Paper,
    Divider
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import InventoryIcon from '@mui/icons-material/Inventory';
import CloseIcon from '@mui/icons-material/Close';
import axios from 'axios';

const modalStyle = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    bgcolor: 'background.paper',
    boxShadow: 24,
    borderRadius: 2,
    outline: 'none'
};

export default function Products() {
    const [rows, setRows] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [openView, setOpenView] = useState(false);
    const [openEdit, setOpenEdit] = useState(false);

    const API_URL = 'https://698044146570ee87d50e9697.mockapi.io/dashboard/v1/Cricket-Products';
    const calculateMRP = (Price, DiscountStr) => {
        const sp = parseFloat(Price?.toString().replace(/[^\d.-]/g, '')) || 0;
        const DiscountPercent = parseFloat(DiscountStr?.toString().replace('%', '')) || 0;
        if (DiscountPercent === 0) return sp;
        const mrp = sp / (1 - DiscountPercent / 100);
        return Math.round(mrp);
    };

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const response = await axios.get(API_URL);
            const normalizedData = response.data.map((item) => ({
                id: item.id,
                Name: item.name || item.Name || 'Unknown Product',
                Image: item.image || item.avatar || item.img || item.Image || '',
                Material: item.material || item.Material || 'N/A',
                Price: item.price || item.Price || '0',
                Discount: item.discount || item.Discount || '0%',
                Sold: item.sold || item.Sold || '0',
                Description: item.description || item.Description || 'No description available.',
                Tags: item.tags || 'cricket, sports, equipment',
                Category: item.category || item.Category || "Men's Clothings",
                Rating: item.rating || item.Rating || 4,
                SalesHistory: item.salesHistory || []
            }));
            setRows(normalizedData);
        } catch (error) {
            console.error('Fetch Error:', error);
            setRows([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);
    const handleView = (Product) => {
        setSelectedProduct(Product);
        setOpenView(true);
    };

    const handleEdit = (Product) => {
        setSelectedProduct({ ...Product });
        setOpenEdit(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure?')) {
            try {
                await axios.delete(`${API_URL}/${String(id)}`);
                setRows((prev) => prev.filter((row) => row.id != id));
            } catch (error) {
                console.error('Delete error:', error.response || error);
                alert('Failed to delete product.');
            }
        }
    };

    const handleUpdate = async () => {
        try {
            const payload = {
                name: selectedProduct.Name,
                image: selectedProduct.Image,
                material: selectedProduct.Material,
                price: selectedProduct.Price,
                discount: selectedProduct.Discount,
                sold: selectedProduct.Sold,
                description: selectedProduct.Description,
                tags: selectedProduct.Tags,
                category: selectedProduct.Category,
                rating: selectedProduct.Rating
            };

            await axios.put(`${API_URL}/${selectedProduct.id}`, payload);
            
            setRows((prev) =>
                prev.map((row) => (row.id === selectedProduct.id ? { ...selectedProduct } : row))
            );
            setOpenEdit(false);
        } catch (error) {
            alert('Update failed');
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setSelectedProduct((prev) => ({ ...prev, [name]: value }));
    };
    const columns = [
        { field: 'id', headerName: 'ID', width: 70 },
        {
            field: 'Image',
            headerName: 'Image',
            width: 80,
            renderCell: (params) => (
                <Box sx={{ display: 'flex', alignItems: 'center', height: '100%' }}>
                    <Avatar
                        src={params.value}
                        variant="rounded"
                        sx={{ width: 45, height: 45, bgcolor: '#f1f5f9' }}
                    >
                        <InventoryIcon sx={{ color: '#cbd5e1' }} />
                    </Avatar>
                </Box>
            )
        },
        { field: 'Name', headerName: 'Name', width: 180 },
        { field: 'Material', headerName: 'Material', width: 130 },
        { field: 'Price', headerName: 'Price', width: 100, renderCell: (p) => `₹${p.value}` },
        { field: 'Discount', headerName: 'Discount', width: 90 },
        { field: 'Sold', headerName: 'Sold', width: 80 },
        { field: 'Description', headerName: 'Description', flex: 1, minWidth: 200 },
        {
            field: 'Actions',
            headerName: 'Actions',
            width: 140,
            renderCell: (params) => (
                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', height: '100%' }}>
                    <IconButton size="small" onClick={() => handleView(params.row)}>
                        <VisibilityIcon sx={{ color: '#64748b' }} />
                    </IconButton>
                    <IconButton size="small" onClick={() => handleEdit(params.row)}>
                        <EditIcon sx={{ color: '#3b82f6' }} />
                    </IconButton>
                    <IconButton size="small" onClick={() => handleDelete(params.row.id)}>
                        <DeleteIcon sx={{ color: '#ef4444' }} />
                    </IconButton>
                </Box>
            )
        }
    ];

    return (
        <Box sx={{ p: 4, minHeight: '100vh', bgcolor: '#031221' }}>
            <Box sx={{ mb: 4 }}>
                <Typography variant="h4" sx={{ color: 'white', fontWeight: 'bold' }}>Inventory Management</Typography>
                <Typography variant="body1" sx={{ color: '#10b981' }}>View, Edit or Delete products</Typography>
            </Box>

            <Paper sx={{ height: 650, width: '100%', borderRadius: 2, overflow: 'hidden' }}>
                {loading ? (
                    <Box sx={{ height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}><CircularProgress /></Box>
                ) : (
                    <DataGrid
                        rows={rows}
                        columns={columns}
                        rowHeight={70}
                        pageSizeOptions={[10, 25]}
                        disableRowSelectionOnClick
                    />
                )}
            </Paper>
            <Modal open={openView} onClose={() => setOpenView(false)}>
                <Box sx={{ ...modalStyle, width: 650, p: 0, overflow: 'hidden' }}>
                    {selectedProduct && (
                        <Box>
                            <Box sx={{ display: 'flex', justifyContent: 'center', p: 2, position: 'relative' }}>
                                <Typography variant="h5" sx={{ fontWeight: 300 }}>Product Details: {selectedProduct.Name}</Typography>
                                <IconButton onClick={() => setOpenView(false)} sx={{ position: 'absolute', right: 8, top: 8 }}><CloseIcon /></IconButton>
                            </Box>
                            <Divider />
                            <Box sx={{ p: 3 }}>
                                <Box sx={{ display: 'flex', gap: 3, mb: 3 }}>
                                    <Box component="img" src={selectedProduct.Image} sx={{ width: 200, height: 240, objectFit: 'cover', borderRadius: 1, bgcolor: '#f1f5f9' }} />
                                    <Box sx={{ flex: 1 }}>
                                        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
                                            <Typography sx={{ color: '#10b981', fontWeight: 'bold', fontSize: '1.2rem' }}>{selectedProduct.Discount}</Typography>
                                            <Typography sx={{ fontWeight: 'bold', fontSize: '1.5rem' }}>₹{selectedProduct.Price}</Typography>
                                        </Box>
                                        <Typography variant="caption" sx={{ color: 'gray', mb: 2, display: 'block' }}>
                                            M.R.P.: <span style={{ textDecoration: 'line-through' }}>₹{calculateMRP(selectedProduct.Price, selectedProduct.Discount)}</span>
                                        </Typography>
                                        <Box sx={{ '& p': { fontSize: '0.9rem', mb: 0.5 } }}>
                                            <Typography><strong>Material:</strong> {selectedProduct.Material}</Typography>
                                            <Typography><strong>Category:</strong> {selectedProduct.Category}</Typography>
                                            <Typography><strong>Quantity Sold:</strong> {selectedProduct.Sold}</Typography>
                                            <Typography><strong>Average Rating:</strong> {selectedProduct.Rating}</Typography>
                                            <Typography><strong>Total Revenue:</strong> ₹{parseInt(selectedProduct.Price) * parseInt(selectedProduct.Sold)}</Typography>
                                            <Typography><strong>Tags:</strong> {selectedProduct.Tags}</Typography>
                                        </Box>
                                    </Box>
                                </Box>
                                <Typography variant="body2" sx={{ color: '#555', mb: 4, lineHeight: 1.6 }}>{selectedProduct.Description}</Typography>

                                <Typography variant="h6" align="center" sx={{ mb: 2, borderBottom: '2px solid #10b981', width: 'fit-content', mx: 'auto', px: 2 }}>Sales Record</Typography>
                                <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                                    <thead>
                                        <tr style={{ backgroundColor: '#fafafa', borderBottom: '1px solid #eee' }}>
                                            <th style={{ padding: '10px', textAlign: 'left' }}>ID</th>
                                            <th style={{ padding: '10px', textAlign: 'left' }}>Customer</th>
                                            <th style={{ padding: '10px', textAlign: 'right' }}>Qty</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {selectedProduct.SalesHistory && selectedProduct.SalesHistory.length > 0 ? (
                                            selectedProduct.SalesHistory.map((sale, index) => (
                                                <tr key={index} style={{ borderBottom: '1px solid #eee' }}>
                                                    <td style={{ padding: '10px' }}>{index + 1}</td>
                                                    <td style={{ padding: '10px' }}>{sale.customerName}</td>
                                                    <td style={{ padding: '10px', textAlign: 'right' }}>{sale.quantity}</td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan="3" style={{ padding: '20px', textAlign: 'center', color: '#999' }}>
                                                    No sales records found for this product.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </Box>
                            </Box>
                        </Box>
                    )}
                </Box>
            </Modal>
            <Modal open={openEdit} onClose={() => setOpenEdit(false)}>
                <Box sx={{
                    ...modalStyle,
                    width: 800,
                    p: 4,
                    maxHeight: '90vh',
                    overflowY: 'auto',
                    border: '1px solid #10b981'
                }}>
                    {selectedProduct && (
                        <Box component="form" noValidate sx={{ mt: 1 }}>
                            <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold' }}>
                                Update <span style={{ color: '#10b981' }}>{selectedProduct.Name}</span>
                            </Typography>
                            <Box sx={{ border: '1px solid #10b981', borderRadius: 1, p: 2, mb: 3, position: 'relative' }}>
                                <Typography variant="caption" sx={{ position: 'absolute', top: -10, left: 10, bgcolor: 'background.paper', px: 1, color: '#10b981', fontWeight: 'bold' }}>
                                    Product Information
                                </Typography>
                                <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mb: 2 }}>
                                    <TextField fullWidth label="Product Name" name="Name" value={selectedProduct.Name} onChange={handleInputChange} size="small" />
                                    <TextField fullWidth label="Product Image URL" name="Image" value={selectedProduct.Image} onChange={handleInputChange} size="small" />
                                </Box>
                                <TextField fullWidth label="Product Description" name="Description" value={selectedProduct.Description} onChange={handleInputChange} multiline rows={2} size="small" sx={{ mb: 2 }} />
                                <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 2 }}>
                                    <TextField label="Product Material" name="Material" value={selectedProduct.Material} onChange={handleInputChange} size="small" />
                                    <TextField label="Product Price" name="Price" type="number" value={selectedProduct.Price} onChange={handleInputChange} size="small" />
                                    <TextField label="Product Discount" name="Discount" value={selectedProduct.Discount} onChange={handleInputChange} size="small" />
                                </Box>
                            </Box>

                            <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
                                <Box sx={{ flex: 1, border: '1px solid #10b981', borderRadius: 1, p: 2, position: 'relative' }}>
                                    <Typography variant="caption" sx={{ position: 'absolute', top: -10, left: 10, bgcolor: 'background.paper', px: 1, color: '#10b981', fontWeight: 'bold' }}>
                                        Product Category
                                    </Typography>
                                    <TextField select fullWidth label="Category" name="Category" value={selectedProduct.Category} onChange={handleInputChange} SelectProps={{ native: true }} size="small">
                                        <option value="Men's Clothings">Men's Clothings</option>
                                        <option value="Women's Clothings">Women's Clothings</option>
                                        <option value="Sports Gear">Sports Gear</option>
                                    </TextField>
                                </Box>

                                <Box sx={{ flex: 2, border: '1px solid #10b981', borderRadius: 1, p: 2, position: 'relative' }}>
                                    <Typography variant="caption" sx={{ position: 'absolute', top: -10, left: 10, bgcolor: 'background.paper', px: 1, color: '#10b981', fontWeight: 'bold' }}>
                                        Sales Information
                                    </Typography>
                                    <Box sx={{ display: 'flex', gap: 2 }}>
                                        <TextField fullWidth label="Quantity Sold" name="Sold" value={selectedProduct.Sold} onChange={handleInputChange} size="small" />
                                        <TextField fullWidth label="Total Revenue" disabled value={parseInt(selectedProduct.Price) * parseInt(selectedProduct.Sold) || 0} size="small" />
                                    </Box>
                                </Box>
                            </Box>

                            <Box sx={{ border: '1px solid #10b981', borderRadius: 1, p: 2, mb: 3, position: 'relative' }}>
                                <Typography variant="caption" sx={{ position: 'absolute', top: -10, left: 10, bgcolor: 'background.paper', px: 1, color: '#10b981', fontWeight: 'bold' }}>
                                    Additional Information
                                </Typography>
                                <Box sx={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 2 }}>
                                    <TextField fullWidth label="Tags" name="Tags" value={selectedProduct.Tags} onChange={handleInputChange} size="small" helperText="Separate each tag with comma" />
                                    <TextField fullWidth label="Avg Rating" name="Rating" value={selectedProduct.Rating} onChange={handleInputChange} size="small" />
                                </Box>
                            </Box>

                            <Box sx={{ display: 'flex', gap: 2 }}>
                                <Button
                                    variant="contained"
                                    onClick={handleUpdate}
                                    sx={{ bgcolor: '#10b981', color: 'white', '&:hover': { bgcolor: '#059669' }, px: 4, fontWeight: 'bold' }}
                                >
                                    SUBMIT
                                </Button>
                                <Button variant="outlined" onClick={() => setOpenEdit(false)}>CANCEL</Button>
                            </Box>
                        </Box>
                    )}
                </Box>
            </Modal>
        </Box>
    );
}