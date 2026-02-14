import { useState, useRef, useEffect } from 'react';
import Swal from 'sweetalert2';
import api from "../lib/api";
import {
    Upload,
    Trash2,
    Plus,
    Type,
    Save,
    Trash,
    Image as ImageIcon,
    Edit,
    Check,
    ShoppingBag,
    Store,
    Utensils,
    Building,
    Megaphone,
    Calendar,
    ArrowRight,
    EyeIcon
} from 'lucide-react';
import PageHeader from '../components/PageHeader';


const Services = () => {
    const [data, setData] = useState({
        subheading: 'SERVICES WE DO',
        heading: 'Our Featured Services',
        highlightedWord: '& Transformations',
        services: []
    });
    const [isLoading, setIsLoading] = useState(false);
    const [isEditingCard, setIsEditingCard] = useState(null); // ID of the card being edited
    const [cardForm, setCardForm] = useState({
        title: '',
        description: '',
        image: '',
        altText: '',
        icon: 'ShoppingBag',
        buttonText: 'Learn More',
        buttonUrl: '#',
        number: ''
    });

    const iconsList = [
        { name: 'ShoppingBag', icon: ShoppingBag },
        { name: 'Store', icon: Store },
        { name: 'Utensils', icon: Utensils },
        { name: 'Building', icon: Building },
        { name: 'Megaphone', icon: Megaphone },
        { name: 'Calendar', icon: Calendar },
        { name: 'ArrowRight', icon: ArrowRight }
    ];

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setIsLoading(true);
        try {
            const response = await api.get('/api/featured-services');
            if (response.data.success) {
                setData(response.data.data);
            }
        } catch (error) {
            console.error('Error fetching services:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleHeadingSave = async () => {
        setIsLoading(true);
        try {
            const response = await api.post('/api/featured-services/headings', {
                subheading: data.subheading,
                heading: data.heading,
                highlightedWord: data.highlightedWord
            });
            if (response.data.success) {
                Swal.fire({
                    icon: 'success',
                    title: 'Success',
                    text: 'Headings updated successfully',
                    timer: 1500,
                    showConfirmButton: false
                });
            }
        } catch (error) {
            Swal.fire('Error', 'Failed to update headings', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('image', file);

        try {
            setIsLoading(true);
            const response = await api.post('/api/featured-services/images', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            if (response.data.success) {
                setCardForm({ ...cardForm, image: response.data.data.url });
            }
        } catch (error) {
            Swal.fire('Error', 'Failed to upload image', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAddOrUpdateCard = async () => {
        if (!cardForm.title || !cardForm.description || !cardForm.image) {
            Swal.fire('Error', 'Title, Description, and Image are required', 'warning');
            return;
        }

        setIsLoading(true);
        try {
            let response;
            if (isEditingCard) {
                response = await api.put(`/api/featured-services/cards/${isEditingCard}`, cardForm);
            } else {
                response = await api.post('/api/featured-services/cards', cardForm);
            }

            if (response.data.success) {
                Swal.fire({
                    icon: 'success',
                    title: 'Success',
                    text: isEditingCard ? 'Card updated' : 'Card added',
                    timer: 1500,
                    showConfirmButton: false
                });
                resetForm();
                fetchData();
            }
        } catch (error) {
            Swal.fire('Error', 'Operation failed', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDeleteCard = async (id) => {
        const result = await Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: 'Yes, delete it!'
        });

        if (result.isConfirmed) {
            setIsLoading(true);
            try {
                const response = await api.delete(`/api/featured-services/cards/${id}`);
                if (response.data.success) {
                    Swal.fire('Deleted!', 'Service card has been deleted.', 'success');
                    fetchData();
                }
            } catch (error) {
                Swal.fire('Error', 'Failed to delete card', 'error');
            } finally {
                setIsLoading(false);
            }
        }
    };

    const startEdit = (card) => {
        setIsEditingCard(card._id);
        setCardForm({
            title: card.title,
            description: card.description,
            image: card.image,
            altText: card.altText || '',
            icon: card.icon || 'ShoppingBag',
            buttonText: card.buttonText || 'Learn More',
            buttonUrl: card.buttonUrl || '#',
            number: card.number || ''
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const resetForm = () => {
        setIsEditingCard(null);
        setCardForm({
            title: '',
            description: '',
            image: '',
            altText: '',
            icon: 'ShoppingBag',
            buttonText: 'Learn More',
            buttonUrl: '#',
            number: ''
        });
    };

    return (
        <div className="bg-white shadow-md mt-6 p-6 min-h-screen">
            <PageHeader
                title="FEATURED SERVICES MANAGEMENT"
                description="Manage global headings and individual service cards"
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Section: Headings and Form */}
                <div className="lg:col-span-1 space-y-6">
                    {/* Headings Management */}
                    <div className="bg-white border-2 border-gray-200 p-6 shadow-sm">
                        <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-[#134698]">
                            <Type className="w-5 h-5" /> Global Headings
                        </h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1 uppercase tracking-tight">Subheading</label>
                                <input
                                    type="text"
                                    value={data.subheading}
                                    onChange={(e) => setData({ ...data, subheading: e.target.value })}
                                    className="w-full px-4 py-2 border-2 border-gray-300 focus:border-[#134698] outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1 uppercase tracking-tight">Main Heading</label>
                                <input
                                    type="text"
                                    value={data.heading}
                                    onChange={(e) => setData({ ...data, heading: e.target.value })}
                                    className="w-full px-4 py-2 border-2 border-gray-300 focus:border-[#134698] outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1 uppercase tracking-tight">Highlighted Word</label>
                                <input
                                    type="text"
                                    value={data.highlightedWord}
                                    onChange={(e) => setData({ ...data, highlightedWord: e.target.value })}
                                    className="w-full px-4 py-2 border-2 border-gray-300 focus:border-[#134698] outline-none"
                                />
                            </div>
                            <button
                                onClick={handleHeadingSave}
                                disabled={isLoading}
                                className="w-full py-2 bg-[#134698] text-white font-bold hover:bg-[#0e3575] transition-colors flex items-center justify-center gap-2"
                            >
                                <Save className="w-4 h-4" /> Save Headings
                            </button>
                        </div>
                    </div>

                    {/* Card Form */}
                    <div className="bg-white border-2 border-gray-200 p-6 shadow-sm">
                        <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-[#DE802B]">
                            {isEditingCard ? <Edit className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                            {isEditingCard ? 'Edit Service Card' : 'Add New Service Card'}
                        </h2>
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase">Number (e.g. 01)</label>
                                    <input
                                        type="text"
                                        value={cardForm.number}
                                        onChange={(e) => setCardForm({ ...cardForm, number: e.target.value })}
                                        className="w-full px-3 py-2 border-2 border-gray-300 focus:border-[#134698] outline-none text-sm"
                                        placeholder="Auto if empty"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase">Icon</label>
                                    <select
                                        value={cardForm.icon}
                                        onChange={(e) => setCardForm({ ...cardForm, icon: e.target.value })}
                                        className="w-full px-3 py-2 border-2 border-gray-300 focus:border-[#134698] outline-none text-sm"
                                    >
                                        {iconsList.map(item => (
                                            <option key={item.name} value={item.name}>{item.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase">Title</label>
                                <input
                                    type="text"
                                    value={cardForm.title}
                                    onChange={(e) => setCardForm({ ...cardForm, title: e.target.value })}
                                    className="w-full px-3 py-2 border-2 border-gray-300 focus:border-[#134698] outline-none text-sm font-semibold"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase">Description</label>
                                <textarea
                                    value={cardForm.description}
                                    onChange={(e) => setCardForm({ ...cardForm, description: e.target.value })}
                                    className="w-full px-3 py-2 border-2 border-gray-300 focus:border-[#134698] outline-none text-sm"
                                    rows="3"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Image</label>
                                <div className="flex items-center gap-2">
                                    <div className="relative w-20 h-20 bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden">
                                        {cardForm.image ? (
                                            <img src={`http://localhost:5000${cardForm.image}`} className="w-full h-full object-cover" />
                                        ) : (
                                            <ImageIcon className="text-gray-400 w-8 h-8" />
                                        )}
                                        <input
                                            type="file"
                                            onChange={handleImageUpload}
                                            className="absolute inset-0 opacity-0 cursor-pointer"
                                        />
                                    </div>
                                    <div className="flex-1 space-y-2">
                                        <input
                                            type="text"
                                            value={cardForm.image}
                                            onChange={(e) => setCardForm({ ...cardForm, image: e.target.value })}
                                            className="w-full px-2 py-1 border-b border-gray-300 outline-none text-[10px]"
                                            placeholder="Image URL..."
                                        />
                                        <input
                                            type="text"
                                            value={cardForm.altText}
                                            onChange={(e) => setCardForm({ ...cardForm, altText: e.target.value })}
                                            className="w-full px-2 py-1 border-b border-gray-300 outline-none text-[10px]"
                                            placeholder="Alt Text (SEO)..."
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase">Button Text</label>
                                    <input
                                        type="text"
                                        value={cardForm.buttonText}
                                        onChange={(e) => setCardForm({ ...cardForm, buttonText: e.target.value })}
                                        className="w-full px-3 py-2 border-2 border-gray-300 focus:border-[#134698] outline-none text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase">Button URL</label>
                                    <input
                                        type="text"
                                        value={cardForm.buttonUrl}
                                        onChange={(e) => setCardForm({ ...cardForm, buttonUrl: e.target.value })}
                                        className="w-full px-3 py-2 border-2 border-gray-300 focus:border-[#134698] outline-none text-sm"
                                    />
                                </div>
                            </div>

                            <div className="flex gap-2 pt-2">
                                <button
                                    onClick={handleAddOrUpdateCard}
                                    disabled={isLoading}
                                    className="flex-1 py-2 bg-[#DE802B] text-white font-bold hover:bg-[#c66d21] transition-colors"
                                >
                                    {isEditingCard ? 'Update Card' : 'Add Card'}
                                </button>
                                {isEditingCard && (
                                    <button
                                        onClick={resetForm}
                                        className="px-4 py-2 bg-gray-500 text-white font-bold hover:bg-gray-600 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Section: Cards Table */}
                <div className="lg:col-span-2">
                    <div className="bg-white border-2 border-gray-200 shadow-sm overflow-hidden">
                        <div className="px-6 py-4 border-b bg-[#134698]">
                            <h2 className="text-lg font-bold text-white flex items-center gap-2">
                                <Store className="w-5 h-5 text-[#DE802B]" /> Service Cards List
                            </h2>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-gray-50 text-gray-600 text-xs uppercase font-bold">
                                        <th className="px-6 py-3 border-b">No.</th>
                                        <th className="px-6 py-3 border-b">Image</th>
                                        <th className="px-6 py-3 border-b">Title</th>
                                        <th className="px-6 py-3 border-b">Icon</th>
                                        <th className="px-6 py-3 border-b text-center">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {data.services.length === 0 ? (
                                        <tr>
                                            <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                                                No service cards found. Add your first service using the form.
                                            </td>
                                        </tr>
                                    ) : (
                                        data.services.map((card) => (
                                            <tr key={card._id} className="hover:bg-gray-50 transition-colors">
                                                <td className="px-6 py-4 font-bold text-[#134698]">{card.number}</td>
                                                <td className="px-6 py-4">
                                                    <div className="w-12 h-10 bg-gray-100 border border-gray-200 overflow-hidden">
                                                        <img
                                                            src={`http://localhost:5000${card.image}`}
                                                            alt={card.altText}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 font-medium text-gray-900 max-w-xs">{card.title}</td>
                                                <td className="px-6 py-4">
                                                    <div className="w-8 h-8 rounded bg-orange-50 flex items-center justify-center">
                                                        {(() => {
                                                            const IconComp = iconsList.find(i => i.name === card.icon)?.icon || ShoppingBag;
                                                            return <IconComp className="w-4 h-4 text-[#DE802B]" />;
                                                        })()}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex justify-center gap-2">
                                                        <button
                                                            onClick={() => startEdit(card)}
                                                            className="p-2 text-blue-600 hover:bg-blue-50 transition-colors"
                                                            title="Edit"
                                                        >
                                                            <Edit className="w-5 h-5" />
                                                        </button>
                                                        <button
                                                            onClick={() => handleDeleteCard(card._id)}
                                                            className="p-2 text-red-600 hover:bg-red-50 transition-colors"
                                                            title="Delete"
                                                        >
                                                            <Trash2 className="w-5 h-5" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Services;
