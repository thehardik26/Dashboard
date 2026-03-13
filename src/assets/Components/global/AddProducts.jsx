import { Formik } from "formik";
import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaDatabase, FaRocket, FaShoppingCart, FaInfoCircle } from "react-icons/fa";

const AddProducts = () => {
    const [CategoryList, setCategoryList] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        axios
            .get("https://698044146570ee87d50e9697.mockapi.io/dashboard/v1/category")
            .then((res) => setCategoryList(res.data))
            .catch((err) => console.error("ERROR : " + err));
    }, []);
    const glassCard = "bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl mb-6 relative overflow-hidden";
    const glassInput = "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all duration-300";
    const labelStyle = "text-xs font-bold text-cyan-400 uppercase tracking-widest mb-2 block ml-1";
    const sectionHeader = "text-cyan-400 font-black text-lg uppercase tracking-tight mb-4 flex items-center gap-2";

    return (
        <div className="p-6 min-h-screen animate-in fade-in duration-700">
            <div className="mb-8 relative z-10">
                <h2 className="text-4xl font-black text-white tracking-tighter">ADD PRODUCT</h2>
                <p className="text-cyan-400 font-mono text-sm">Create or Add Product here</p>
            </div>

            <Formik
                initialValues={{
                    name: "", description: "", image: "", material: "",
                    price: "", discount: "", category: "", quantity: "",
                    tags: "", rating: "",
                }}
                validate={(values) => {
                    const errors = {};
                    if (!values.name) errors.name = "Required";
                    if (!values.description) errors.description = "Required";
                    if (!values.image) errors.image = "Required";
                    if (!values.material) errors.material = "Required";
                    if (!values.price) errors.price = "Required";
                    if (!values.discount) errors.discount = "Required";
                    if (!values.category) errors.category = "Required";
                    if (!values.Sold) errors.Sold = "Required";
                    if (!values.tags) errors.tags = "Required";
                    if (!values.rating) errors.rating = "Required";
                    return errors;
                }}
                onSubmit={(values, { setSubmitting }) => {
                    axios.post("https://698044146570ee87d50e9697.mockapi.io/dashboard/v1/Cricket-Products", values)
                        .then((res) => {
                            console.log(res.data);
                            alert("Product Added Successfully");
                            navigate("/products");
                        })
                        .catch((err) => console.error(err))
                        .finally(() => setSubmitting(false));
                }}
            >
                {({ values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting }) => (
                    <form onSubmit={handleSubmit} className="max-w-5xl space-y-6 pb-20">
                        <div className={glassCard}>
                            <h3 className={sectionHeader}><FaDatabase className="text-sm"/> Product Information</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className={labelStyle}>Product Name</label>
                                    <input name="name" type="text" placeholder="Product Name" className={glassInput} onChange={handleChange} onBlur={handleBlur} value={values.name} />
                                    {errors.name && touched.name && <p className="text-red-500 text-[10px] mt-1 italic">{errors.name}</p>}
                                </div>
                                <div>
                                    <label className={labelStyle}>Product Image</label>
                                    <input name="image" type="text" placeholder="Product Image (URL)" className={glassInput} onChange={handleChange} onBlur={handleBlur} value={values.image} />
                                    {errors.image && touched.image && <p className="text-red-500 text-[10px] mt-1 italic">{errors.image}</p>}
                                </div>
                                <div className="md:col-span-2">
                                    <label className={labelStyle}>Product Description</label>
                                    <textarea name="description" rows="2" placeholder="Product Description" className={`${glassInput} resize-none`} onChange={handleChange} onBlur={handleBlur} value={values.description} />
                                    {errors.description && touched.description && <p className="text-red-500 text-[10px] mt-1 italic">{errors.description}</p>}
                                </div>
                                <div>
                                    <label className={labelStyle}>Product Material</label>
                                    <input name="material" type="text" placeholder="Product Material" className={glassInput} onChange={handleChange} onBlur={handleBlur} value={values.material} />
                                    {errors.material && touched.material && <p className="text-red-500 text-[10px] mt-1 italic">{errors.material}</p>}
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className={labelStyle}>Product Price</label>
                                        <input name="price" type="text" placeholder="Price" className={glassInput} onChange={handleChange} onBlur={handleBlur} value={values.price} />
                                        {errors.price && touched.price && <p className="text-red-500 text-[10px] mt-1 italic">{errors.price}</p>}
                                    </div>
                                    <div>
                                        <label className={labelStyle}>Product Discount</label>
                                        <input name="discount" type="text" placeholder="Discount" className={glassInput} onChange={handleChange} onBlur={handleBlur} value={values.discount} />
                                        {errors.discount && touched.discount && <p className="text-red-500 text-[10px] mt-1 italic">{errors.discount}</p>}
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className={glassCard}>
                                <h3 className={sectionHeader}><FaRocket className="text-sm"/> Product Category</h3>
                                <select name="category" value={values.category} onChange={handleChange} className={`${glassInput} appearance-none cursor-pointer`}>
                                    <option value="" className="bg-[#031221]">Select Category</option>
                                    {CategoryList.map((a) => (
                                        <option key={a.id} value={a.name} className="bg-[#031221]">{a.name}</option>
                                    ))}
                                </select>
                                {errors.category && touched.category && <p className="text-red-500 text-[10px] mt-1 italic">{errors.category}</p>}
                            </div>

                            <div className={glassCard}>
                                <h3 className={sectionHeader}><FaShoppingCart className="text-sm"/> Sales Information</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className={labelStyle}>Product Quantity</label>
                                        <input name="quantity" type="text" placeholder="Quantity" className={glassInput} onChange={handleChange} onBlur={handleBlur} value={values.Sold} />
                                        {errors.Sold && touched.Sold && <p className="text-red-500 text-[10px] mt-1 italic">{errors.Sold}</p>}
                                    </div>
                                    <div>
                                        <label className={labelStyle}>Total Revenue</label>
                                        <input type="number" placeholder="0" disabled className={`${glassInput} opacity-50 cursor-not-allowed`} />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className={glassCard}>
                            <h3 className={sectionHeader}><FaInfoCircle className="text-sm"/> Additional Information</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className={labelStyle}>Product Tags</label>
                                    <input name="tags" type="text" placeholder="Product Tags" className={glassInput} onChange={handleChange} onBlur={handleBlur} value={values.tags} />
                                    {errors.tags && touched.tags && <p className="text-red-500 text-[10px] mt-1 italic">{errors.tags}</p>}
                                </div>
                                <div>
                                    <label className={labelStyle}>Product Rating</label>
                                    <input name="rating" type="text" placeholder="Product Rating" className={glassInput} onChange={handleChange} onBlur={handleBlur} value={values.rating} />
                                    {errors.rating && touched.rating && <p className="text-red-500 text-[10px] mt-1 italic">{errors.rating}</p>}
                                </div>
                            </div>
                        </div>

                        <button 
                            type="submit" 
                            disabled={isSubmitting}
                            className="group relative w-full md:w-60 overflow-hidden rounded-xl bg-cyan-500 py-4 font-black uppercase tracking-[0.2em] text-black transition-all hover:bg-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] active:scale-95 disabled:opacity-50"
                        >
                            <span className="relative z-10">{isSubmitting ? "TRANSMITTING..." : "SUBMIT"}</span>
                            <div className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"></div>
                        </button>
                    </form>
                )}
            </Formik>
        </div>
    );
};

export default AddProducts;