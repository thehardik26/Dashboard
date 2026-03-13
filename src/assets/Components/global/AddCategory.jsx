import { Formik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useState } from "react";
import { FaCheckCircle, FaUpload, FaDatabase } from "react-icons/fa";
import { useNavigate } from "react-router-dom"; // Added for better UX

const AddCategory = () => {
    const navigate = useNavigate();
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const addCategorySchema = Yup.object({
        name: Yup.string().required("Required"),
        image: Yup.string().url("Invalid URL").required("Required"),
        description: Yup.string().required("Required"),
    });

    // Styles kept exactly as per your preference
    const glassInput = "w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all duration-300";
    const labelStyle = "text-xs font-bold text-cyan-400 uppercase tracking-widest mb-2 block";

    return (
        <div className="flex justify-center items-start pt-10 animate-in fade-in zoom-in duration-500">
            <div className="w-full max-w-2xl bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
                
                {/* Glow Effects */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-cyan-500/20 blur-[100px] rounded-full"></div>
                <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-purple-500/20 blur-[100px] rounded-full"></div>

                {/* Header */}
                <div className="relative z-10 mb-10 flex items-center gap-4">
                    <div className="h-12 w-12 bg-linear-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(34,211,238,0.4)]">
                        <FaDatabase className="text-black text-xl" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-black text-white tracking-tight uppercase">Data Entry</h2>
                        <p className="text-gray-400 text-sm font-mono">CATEGORY_NODE // ADD_NEW</p>
                    </div>
                </div>

                <Formik
                    initialValues={{ name: "", image: "", description: "" }}
                    validationSchema={addCategorySchema}
                    onSubmit={async (values, { setSubmitting, resetForm }) => {
                        try {
                            // Ensure URL matches your Category list API
                            await axios.post("https://698044146570ee87d50e9697.mockapi.io/dashboard/v1/category", values);
                            
                            setSuccess("Database Updated Successfully.");
                            setError("");
                            resetForm();
                            
                            // Redirect to list after 2 seconds so they see the success message
                            setTimeout(() => navigate("/category"), 2000);
                        } catch (err) {
                            setError("Signal Lost: Unable to reach database.");
                        } finally {
                            setSubmitting(false);
                        }
                    }}
                >
                    {({ values, errors, touched, handleChange, handleBlur, handleSubmit, isSubmitting }) => (
                        <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label className={labelStyle}>Identity Name</label>
                                    <input
                                        name="name"
                                        placeholder="Enter Category..."
                                        className={glassInput}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        value={values.name}
                                    />
                                    {errors.name && touched.name && <p className="text-red-400 text-[10px] mt-1 italic">{errors.name}</p>}
                                </div>

                                <div>
                                    <label className={labelStyle}>Asset Source (URL)</label>
                                    <div className="relative">
                                        <input
                                            name="image"
                                            placeholder="https://..."
                                            className={glassInput}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            value={values.image}
                                        />
                                        <FaUpload className="absolute right-4 top-4 text-gray-500 text-xs" />
                                    </div>
                                    {errors.image && touched.image && <p className="text-red-400 text-[10px] mt-1 italic">{errors.image}</p>}
                                </div>
                            </div>

                            <div>
                                <label className={labelStyle}>System Description</label>
                                <textarea
                                    name="description"
                                    rows="4"
                                    placeholder="Brief summary of category..."
                                    className={`${glassInput} resize-none`}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    value={values.description}
                                />
                                {errors.description && touched.description && <p className="text-red-400 text-[10px] mt-1 italic">{errors.description}</p>}
                            </div>

                            {/* Status UI */}
                            {error && <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs rounded-lg animate-pulse">{error}</div>}
                            {success && (
                                <div className="p-3 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs rounded-lg flex items-center gap-2">
                                    <FaCheckCircle /> {success}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="group relative w-full overflow-hidden rounded-xl bg-cyan-500 py-4 font-black uppercase tracking-[0.2em] text-black transition-all hover:bg-cyan-400 disabled:opacity-50 shadow-[0_0_20px_rgba(6,182,212,0.3)]"
                            >
                                <span className="relative z-10">{isSubmitting ? "Uploading..." : "Commit To Database"}</span>
                                <div className="absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/40 to-transparent transition-transform duration-500 group-hover:translate-x-full"></div>
                            </button>
                        </form>
                    )}
                </Formik>
            </div>
        </div>
    );
};

export default AddCategory;