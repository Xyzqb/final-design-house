import { useState, useEffect } from "react";
import { List, Image, LayoutGrid, Type } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import api from "../../lib/api"; // Verify this path
import PageHeader from "../../components/PageHeader";

const GalleryCategory = () => {
    const navigate = useNavigate();

    // Portfolio Structure from Navbar (Hardcoded for now as per user request context)
    const portfolioStructure = [
        {
            label: "Interiors",
            subItems: [
                "Retail Interior",
                "Corporate Interior",
                "Restaurant Interior",
                "Shop in Shops",
            ],
        },
        {
            label: "Merchandising",
            subItems: [
                "Retail Display Merchandising",
                "Acrylic Display",
                "Gondolas",
                "Window Display",
            ],
        },
        {
            label: "Kiosk",
            subItems: ["Retail Kiosk", "Mobile Booth"],
        },
        { label: "Signage", subItems: [] },
        { label: "Exhibitions & Events", subItems: [] },
        {
            label: "Office Interior",
            subItems: ["Modular Work Station", "MD Cabin", "Chairs"],
        },
        {
            label: "Furniture",
            subItems: ["Wardrobe", "Kitchen", "LCD Unit", "Dressing Table", "Sofas"],
        },
    ];

    const [formData, setFormData] = useState({
        category: "",
        subCategory: "",
        title: "",
        highlightText: "",
        description: "",
        displayNumber: "",
        buttonLabel: "View Details",
        buttonUrl: "",
        slug: "",
        altText: "",
    });

    const [mainImage, setMainImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [availableSubCategories, setAvailableSubCategories] = useState([]);

    // Handle Category Change to populate SubCategories
    const handleCategoryChange = (e) => {
        const selectedCategory = e.target.value;
        const categoryData = portfolioStructure.find(
            (item) => item.label === selectedCategory
        );

        setFormData((prev) => ({
            ...prev,
            category: selectedCategory,
            subCategory: "", // Reset subcategory
        }));

        if (categoryData && categoryData.subItems.length > 0) {
            setAvailableSubCategories(categoryData.subItems);
        } else {
            setAvailableSubCategories([]);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setMainImage(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.title || !formData.category || !mainImage) {
            Swal.fire("Error", "Please fill all required fields", "error");
            return;
        }

        const data = new FormData();
        Object.keys(formData).forEach((key) => {
            data.append(key, formData[key]);
        });
        data.append("mainImage", mainImage);

        try {
            setIsLoading(true);
            const response = await api.post("/api/portfolio-gallery/create", data, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            if (response.data.success) {
                Swal.fire("Success", "Gallery Category Created!", "success");
                navigate("/gallery-list"); // Redirect to list
            }
        } catch (error) {
            Swal.fire(
                "Error",
                error.response?.data?.message || "Something went wrong",
                "error"
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-white shadow-md p-6 mt-6 min-h-screen">
            <PageHeader
                title="PORTFOLIO EVENT GALLERY"
                description="Manage your portfolio items with stunning visual layouts"
                buttonText="View All Listings"
                buttonPath="/gallery-list"
                buttonIcon={List}
            />

            <form
                onSubmit={handleSubmit}
                className="bg-white rounded-xl shadow-lg border border-gray-100 p-8 mt-6"
            >
                <div className="grid lg:grid-cols-3 gap-8">
                    {/* LEFT COLUMN - FORM FIELDS */}
                    <div className="lg:col-span-2 space-y-6">

                        {/* ROW 1: CATEGORY & TITLE */}
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">
                                    <LayoutGrid size={14} className="inline mr-1" /> Select Portfolio Gallery <span className="text-red-500">*</span>
                                </label>
                                <select
                                    name="category"
                                    value={formData.category}
                                    onChange={handleCategoryChange}
                                    className="w-full h-12 px-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#134698] focus:border-transparent transition-all text-gray-700 bg-gray-50/50"
                                    required
                                >
                                    <option value="">Choose Category...</option>
                                    {portfolioStructure.map((item, idx) => (
                                        <option key={idx} value={item.label}>
                                            {item.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">
                                    <Type size={14} className="inline mr-1" /> Gallery Title <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleInputChange}
                                    placeholder="e.g. Retail Kiosk"
                                    className="w-full h-12 px-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#134698] focus:border-transparent transition-all"
                                    required
                                />
                            </div>
                        </div>

                        {/* ROW 2: SUBCATEGORY (IF AVAILABLE) */}
                        {availableSubCategories.length > 0 && (
                            <div>
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">
                                    Select Sub-Category
                                </label>
                                <select
                                    name="subCategory"
                                    value={formData.subCategory}
                                    onChange={handleInputChange}
                                    className="w-full h-12 px-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#134698] focus:border-transparent transition-all text-gray-700 bg-gray-50/50"
                                >
                                    <option value="">Choose Sub-Category...</option>
                                    {availableSubCategories.map((sub, idx) => (
                                        <option key={idx} value={sub}>
                                            {sub}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}

                        {/* ROW 3: HIGHLIGHT & NUMBER */}
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">
                                    + Highlight Text
                                </label>
                                <input
                                    type="text"
                                    name="highlightText"
                                    value={formData.highlightText}
                                    onChange={handleInputChange}
                                    placeholder="e.g. Interior Design"
                                    className="w-full h-12 px-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#134698] focus:border-transparent transition-all"
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">
                                    # Display Number
                                </label>
                                <input
                                    type="text"
                                    name="displayNumber"
                                    value={formData.displayNumber}
                                    onChange={handleInputChange}
                                    placeholder="e.g. 01"
                                    className="w-full h-12 px-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#134698] focus:border-transparent transition-all"
                                />
                            </div>
                        </div>

                        {/* ROW 4: DESCRIPTION */}
                        <div>
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">
                                Short Description (Rich Text)
                            </label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleInputChange}
                                rows={5}
                                className="w-full p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#134698] focus:border-transparent transition-all resize-none"
                                placeholder="Enter description..."
                            />
                        </div>
                    </div>

                    {/* RIGHT COLUMN - IMAGE & BUTTONS */}
                    <div className="space-y-6">

                        {/* MAIN IMAGE UPLOAD */}
                        <div className="bg-gray-50 p-6 rounded-xl border border-dashed border-gray-300">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4 block text-center">
                                Main Display Image <span className="text-red-500">*</span>
                            </label>

                            <div className="relative group cursor-pointer" onClick={() => document.getElementById('mainImageInput').click()}>
                                {imagePreview ? (
                                    <img src={imagePreview} alt="Preview" className="w-full h-48 object-cover rounded-lg shadow-sm" />
                                ) : (
                                    <div className="w-full h-48 bg-white border border-gray-200 rounded-lg flex flex-col items-center justify-center text-gray-400 hover:text-[#134698] hover:border-[#134698] transition-all">
                                        <Image size={40} className="mb-2" />
                                        <span className="text-xs font-semibold">CLICK TO UPLOAD</span>
                                    </div>
                                )}
                                {/* Hidden Input */}
                                <input
                                    type="file"
                                    id="mainImageInput"
                                    className="hidden"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                />
                            </div>

                            <div className="mt-4">
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">
                                    Image Alt Text
                                </label>
                                <input
                                    type="text"
                                    name="altText"
                                    value={formData.altText}
                                    onChange={handleInputChange}
                                    placeholder="SEO Alt Tags"
                                    className="w-full h-10 px-3 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[#134698] focus:border-transparent"
                                />
                            </div>
                        </div>

                        {/* BUTTON SETTINGS */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">
                                    Btn Label
                                </label>
                                <input
                                    type="text"
                                    name="buttonLabel"
                                    value={formData.buttonLabel}
                                    onChange={handleInputChange}
                                    className="w-full h-10 px-3 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[#134698]"
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">
                                    Btn URL/Slug
                                </label>
                                <input
                                    type="text"
                                    name="slug"
                                    value={formData.slug}
                                    onChange={handleInputChange}
                                    placeholder="Auto-generated if empty"
                                    className="w-full h-10 px-3 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[#134698]"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">
                                Display Status
                            </label>
                            <div className="flex items-center gap-4 bg-gray-50 p-3 rounded-lg border border-gray-200">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input type="radio" name="status" value="Active" checked={formData.status !== "Inactive"} onChange={handleInputChange} className="accent-[#134698]" />
                                    <span className="text-sm font-medium text-gray-700">Active (Visible)</span>
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input type="radio" name="status" value="Inactive" checked={formData.status === "Inactive"} onChange={handleInputChange} className="accent-red-500" />
                                    <span className="text-sm font-medium text-gray-700">Hidden</span>
                                </label>
                            </div>
                        </div>


                        {/* SUBMIT BUTTON */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full h-14 bg-[#134698] text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:bg-[#0e3375] transition-all transform active:scale-95 uppercase tracking-wider flex items-center justify-center gap-2"
                        >
                            {isLoading ? "creating..." : "Create Gallery Category"}
                        </button>

                    </div>
                </div>
            </form>
        </div>
    );
};

export default GalleryCategory;
