import { useState, useEffect } from "react";
import { List, UploadCloud, X, LayoutGrid } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import api from "../../lib/api";
import PageHeader from "../../components/PageHeader";

const AddGalleryImages = () => {
    const navigate = useNavigate();
    const [galleries, setGalleries] = useState([]);
    const [selectedGallery, setSelectedGallery] = useState("");
    const [images, setImages] = useState([]);
    const [altTexts, setAltTexts] = useState({});
    const [isLoading, setIsLoading] = useState(false);

    // Fetch Existing Galleries for Dropdown
    useEffect(() => {
        const fetchGalleries = async () => {
            try {
                const response = await api.get("/api/portfolio-gallery/all");
                if (response.data.success) {
                    setGalleries(response.data.data);
                }
            } catch (error) {
                console.error("Failed to fetch galleries", error);
            }
        };
        fetchGalleries();
    }, []);

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        if (files.length + images.length > 10) {
            Swal.fire("Warning", "Max 10 images at a time", "warning");
            return;
        }
        setImages((prev) => [...prev, ...files]);
    };

    const removeImage = (index) => {
        setImages((prev) => prev.filter((_, i) => i !== index));
        // Also remove alt text logic if needed, but keeping it simple
    };

    const handleAltTextChange = (index, value) => {
        setAltTexts((prev) => ({ ...prev, [index]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!selectedGallery || images.length === 0) {
            Swal.fire("Error", "Please select a gallery and upload images", "error");
            return;
        }

        const formData = new FormData();
        formData.append("galleryId", selectedGallery);

        // Create ordered array of alt texts matching the files
        const altTextArray = images.map((_, idx) => altTexts[idx] || "");
        formData.append("altTexts", JSON.stringify(altTextArray));

        images.forEach((file) => {
            formData.append("images", file);
        });

        try {
            setIsLoading(true);
            const response = await api.post("/api/portfolio-gallery/add-images", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            if (response.data.success) {
                Swal.fire("Success", "Images Added Successfully!", "success");
                setImages([]);
                setAltTexts({});
                navigate("/gallery-list");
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
                title="ADD GALLERY IMAGES"
                description="Upload multiple images to your existing portfolio events"
                buttonText="View All Listings"
                buttonPath="/gallery-list"
                buttonIcon={List}
            />

            <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8 mt-6 max-w-4xl mx-auto">

                {/* STEP 1: SELECT GALLERY */}
                <div className="mb-8">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 block">
                        <LayoutGrid size={14} className="inline mr-1" /> Select Existing Gallery Category <span className="text-red-500">*</span>
                    </label>
                    <select
                        value={selectedGallery}
                        onChange={(e) => setSelectedGallery(e.target.value)}
                        className="w-full h-14 px-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-[#134698]/10 focus:border-[#134698] transition-all text-lg font-medium text-gray-800 bg-gray-50"
                    >
                        <option value="">-- Choose Gallery to Add Images --</option>
                        {galleries.map((g) => (
                            <option key={g._id} value={g._id}>
                                {g.title} ({g.category} {g.subCategory ? `- ${g.subCategory}` : ""})
                            </option>
                        ))}
                    </select>
                </div>

                {/* STEP 2: UPLOAD AREA */}
                <div className="border-2 border-dashed border-gray-300 rounded-2xl p-10 bg-gray-50 text-center hover:bg-gray-100 transition-all cursor-pointer group"
                    onClick={() => document.getElementById('multiImgInput').click()}
                >
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto shadow-sm mb-4 text-[#134698] group-hover:scale-110 transition-transform">
                        <UploadCloud size={32} />
                    </div>
                    <h3 className="text-lg font-bold text-gray-800">Click to Upload Images</h3>
                    <p className="text-gray-500 text-sm mt-1">Select up to 10 images at once (JPG, PNG, WEBP)</p>
                    <input
                        type="file"
                        id="multiImgInput"
                        multiple
                        accept="image/*"
                        className="hidden"
                        onChange={handleImageChange}
                    />
                </div>

                {/* STEP 3: PREVIEW LIST */}
                {images.length > 0 && (
                    <div className="mt-8 space-y-4">
                        <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider border-b pb-2 mb-4">Selected Images ({images.length})</h4>

                        <div className="grid gap-4">
                            {images.map((file, idx) => (
                                <div key={idx} className="flex items-center gap-4 bg-white p-3 rounded-lg border border-gray-200 shadow-sm animate-fadeIn">
                                    <img
                                        src={URL.createObjectURL(file)}
                                        alt="preview"
                                        className="w-16 h-16 object-cover rounded-md border border-gray-100"
                                    />
                                    <div className="flex-1">
                                        <p className="text-sm font-semibold text-gray-800 truncate max-w-[200px]">{file.name}</p>
                                        <input
                                            type="text"
                                            placeholder="Enter Alt Text for this image..."
                                            className="mt-1 w-full text-xs p-2 border border-gray-200 rounded focus:border-[#134698] outline-none"
                                            value={altTexts[idx] || ""}
                                            onChange={(e) => handleAltTextChange(idx, e.target.value)}
                                        />
                                    </div>
                                    <button
                                        onClick={() => removeImage(idx)}
                                        className="w-8 h-8 flex items-center justify-center text-red-500 hover:bg-red-50 rounded-full transition-all"
                                    >
                                        <X size={18} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* STEP 4: SUBMIT */}
                <div className="mt-8 pt-6 border-t border-gray-100">
                    <button
                        onClick={handleSubmit}
                        disabled={isLoading}
                        className="w-full h-14 bg-[#DE802B] text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:bg-[#c97224] transition-all transform active:scale-95 uppercase tracking-wider"
                    >
                        {isLoading ? "Uploading..." : `Upload ${images.length > 0 ? images.length : ""} Images`}
                    </button>
                </div>

            </div>
        </div>
    );
};

export default AddGalleryImages;
