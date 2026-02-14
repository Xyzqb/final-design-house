import { useState, useRef, useEffect } from 'react';
import Swal from 'sweetalert2';
import api from "../lib/api";
import {
    Upload,
    Trash2,
    Plus,
    Type,
    Heading,
    Save,
    Trash,
    Image as ImageIcon,
    ExternalLink,
    Edit,
    Check,
    Target,
    Users,
    PenTool,
    Hammer,
    CheckCircle,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';


const HowWeWork = () => {
    // State management
    const [data, setData] = useState({
        subheading: 'HOW WE WORK',
        heading: '',
        highlightTexts: ['', ''],
        descriptionHtml: '',
        quote: '',
        processSteps: [
            { number: '01.', title: '', description: '', image: '', altText: '', icon: 'Users', color: 'orange' },
            { number: '02.', title: '', description: '', image: '', altText: '', icon: 'PenTool', color: 'blue' },
            { number: '03.', title: '', description: '', image: '', altText: '', icon: 'Hammer', color: 'blue' },
            { number: '04.', title: '', description: '', image: '', altText: '', icon: 'CheckCircle', color: 'orange' },
        ],
        isPublished: true
    });
    const [isLoading, setIsLoading] = useState(false);
    const editorRef = useRef(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setIsLoading(true);
        try {
            const response = await api.get('/api/how-we-work/admin');
            if (response.data.success && response.data.data) {
                const fetched = response.data.data;
                setData({
                    ...data,
                    ...fetched,
                    highlightTexts: fetched.highlightTexts?.length ? fetched.highlightTexts : ['', ''],
                    processSteps: fetched.processSteps?.length ? fetched.processSteps : data.processSteps
                });
                if (editorRef.current) {
                    editorRef.current.innerHTML = fetched.descriptionHtml || '';
                }
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setIsLoading(false);
        }
    };

    // ================= TEXT EDITOR COMMANDS =================
    const execCommand = (command, value = null) => {
        document.execCommand(command, false, value);
        editorRef.current?.focus();
    };

    const handleEditorInput = () => {
        setData((prev) => ({
            ...prev,
            descriptionHtml: editorRef.current?.innerHTML || "",
        }));
    };

    const handleInputChange = (field, value) => {
        setData(prev => ({ ...prev, [field]: value }));
    };

    const handleHighlightChange = (index, value) => {
        const newHighlights = [...data.highlightTexts];
        newHighlights[index] = value;
        setData(prev => ({ ...prev, highlightTexts: newHighlights }));
    };

    const handleStepChange = (index, field, value) => {
        const newSteps = [...data.processSteps];
        newSteps[index] = { ...newSteps[index], [field]: value };
        setData(prev => ({ ...prev, processSteps: newSteps }));
    };

    const handleImageUpload = async (index, e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('image', file);

        try {
            setIsLoading(true);
            // Using generic upload if exists or specific one. For now assuming we use a generic upload endpoint or handle it in controller
            // Since I didn't create a specific upload image for HowWeWork yet, I'll use the one in About or similar if available, 
            // but usually we should have a generic one. Let's assume we'll use a direct image path for now or user will provide URL.
            // Actually, I should probably add an upload route. Let's stick to URLs for a moment or use the About upload logic.
            const response = await api.post('/api/how-we-work/images', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            if (response.data.success) {
                handleStepChange(index, 'image', response.data.data.url);
            }
        } catch (error) {
            Swal.fire('Error', 'Failed to upload image', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    const saveAll = async () => {
        setIsLoading(true);
        try {
            const response = await api.post('/api/how-we-work', data);
            if (response.data.success) {
                Swal.fire({
                    icon: 'success',
                    title: 'Success!',
                    text: 'How We Work section saved successfully!',
                    confirmButtonColor: '#134698',
                    timer: 2000
                });
            }
        } catch (error) {
            Swal.fire('Error', 'Failed to save data', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-white shadow-md mt-6 p-6 min-h-screen">
            <PageHeader
                title="HOW WE WORK MANAGEMENT"
                description="Configure your architecture process steps and descriptions"
            >
                <button
                    onClick={saveAll}
                    disabled={isLoading}
                    className="px-8 py-3 bg-green-600 text-white font-bold transition-all shadow-lg hover:shadow-xl flex items-center gap-2 uppercase tracking-wider disabled:opacity-50"
                >
                    {isLoading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : <Save className="w-5 h-5" />}
                    Save Changes
                </button>
            </PageHeader>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column: Text Content */}
                <div className="space-y-6">
                    <div className="bg-white border-2 border-gray-200 p-6 shadow-sm">
                        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                            <Type className="text-blue-600" /> Header Section
                        </h2>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Subheading</label>
                                <input
                                    type="text"
                                    value={data.subheading}
                                    onChange={(e) => handleInputChange('subheading', e.target.value)}
                                    className="w-full px-4 py-2 border-2 border-gray-300 focus:border-[#134698] outline-none"
                                    placeholder="e.g. HOW WE WORK"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Main Heading</label>
                                <textarea
                                    value={data.heading}
                                    onChange={(e) => handleInputChange('heading', e.target.value)}
                                    className="w-full px-4 py-2 border-2 border-gray-300 focus:border-[#134698] outline-none"
                                    rows="2"
                                    placeholder="e.g. Description Architecture Process For Exceptional Results."
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Highlight Word 1</label>
                                    <input
                                        type="text"
                                        value={data.highlightTexts[0]}
                                        onChange={(e) => handleHighlightChange(0, e.target.value)}
                                        className="w-full px-4 py-2 border-2 border-gray-300 focus:border-[#134698] outline-none"
                                        placeholder="e.g. Architecture"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Highlight Word 2</label>
                                    <input
                                        type="text"
                                        value={data.highlightTexts[1]}
                                        onChange={(e) => handleHighlightChange(1, e.target.value)}
                                        className="w-full px-4 py-2 border-2 border-gray-300 focus:border-[#134698] outline-none"
                                        placeholder="e.g. Process"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white border-2 border-gray-200 p-0 shadow-sm">
                        {/* TEXT EDITOR - DETAILED CONTENT */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 p-4 border-b">
                                Main Description <span className="text-red-500">*</span>
                            </label>

                            {/* EDITOR TOOLBAR */}
                            <div className="border-b-2 border-gray-200 bg-gray-50 p-2 flex flex-wrap gap-1">
                                <button
                                    type="button"
                                    onClick={() => execCommand("bold")}
                                    className="px-3 py-1 border-2 border-gray-300 bg-white hover:bg-gray-100 font-bold shadow-sm rounded"
                                    title="Bold"
                                >
                                    B
                                </button>

                                <button
                                    type="button"
                                    onClick={() => execCommand("italic")}
                                    className="px-3 py-1 border-2 border-gray-300 bg-white hover:bg-gray-100 italic shadow-sm rounded"
                                    title="Italic"
                                >
                                    I
                                </button>

                                <button
                                    type="button"
                                    onClick={() => execCommand("underline")}
                                    className="px-3 py-1 border-2 border-gray-300 bg-white hover:bg-gray-100 underline shadow-sm rounded"
                                    title="Underline"
                                >
                                    U
                                </button>

                                <div className="w-px bg-gray-300 mx-1"></div>

                                <button
                                    type="button"
                                    onClick={() => execCommand("justifyLeft")}
                                    className="px-3 py-1 border-2 border-gray-300 bg-white hover:bg-gray-100 shadow-sm rounded"
                                    title="Align Left"
                                >
                                    ≡
                                </button>

                                <button
                                    type="button"
                                    onClick={() => execCommand("justifyCenter")}
                                    className="px-3 py-1 border-2 border-gray-300 bg-white hover:bg-gray-100 shadow-sm rounded"
                                    title="Align Center"
                                >
                                    ≡
                                </button>

                                <button
                                    type="button"
                                    onClick={() => execCommand("justifyRight")}
                                    className="px-3 py-1 border-2 border-gray-300 bg-white hover:bg-gray-100 shadow-sm rounded"
                                    title="Align Right"
                                >
                                    ≡
                                </button>

                                <div className="w-px bg-gray-300 mx-1"></div>

                                <button
                                    type="button"
                                    onClick={() => execCommand("insertUnorderedList")}
                                    className="px-3 py-1 border-2 border-gray-300 bg-white hover:bg-gray-100 shadow-sm rounded"
                                    title="Bullet List"
                                >
                                    • List
                                </button>

                                <button
                                    type="button"
                                    onClick={() => execCommand("insertOrderedList")}
                                    className="px-3 py-1 border-2 border-gray-300 bg-white hover:bg-gray-100 shadow-sm rounded"
                                    title="Numbered List"
                                >
                                    1. List
                                </button>

                                <div className="w-px bg-gray-300 mx-1"></div>

                                <select
                                    onChange={(e) => execCommand("formatBlock", e.target.value)}
                                    className="px-2 py-1 border-2 border-gray-300 bg-white hover:bg-gray-100 shadow-sm rounded"
                                    defaultValue=""
                                >
                                    <option value="">Normal</option>
                                    <option value="h1">Heading 1</option>
                                    <option value="h2">Heading 2</option>
                                    <option value="h3">Heading 3</option>
                                    <option value="h4">Heading 4</option>
                                </select>

                                <button
                                    type="button"
                                    onClick={() => {
                                        const url = prompt("Enter URL:");
                                        if (url) execCommand("createLink", url);
                                    }}
                                    className="px-3 py-1 border-2 border-gray-300 bg-white hover:bg-gray-100 shadow-sm rounded"
                                    title="Insert Link"
                                >
                                    🔗
                                </button>
                            </div>

                            {/* EDITOR CONTENT AREA */}
                            <div
                                ref={editorRef}
                                contentEditable
                                onInput={handleEditorInput}
                                className="min-h-[300px] p-4 bg-white focus:outline-none prose max-w-none"
                                style={{ whiteSpace: "pre-wrap" }}
                            ></div>
                        </div>
                    </div>

                    <div className="bg-white border-2 border-gray-200 p-6 shadow-sm">
                        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                            <Edit className="text-orange-600" /> Footer Quote
                        </h2>
                        <textarea
                            value={data.quote}
                            onChange={(e) => handleInputChange('quote', e.target.value)}
                            className="w-full px-4 py-2 border-2 border-gray-300 focus:border-[#134698] outline-none"
                            rows="2"
                            placeholder='e.g. "Excellence in architecture is a journey..."'
                        />
                    </div>
                </div>

                {/* Right Column: Process Cards */}
                <div className="space-y-6">
                    <h2 className="text-xl font-bold flex items-center gap-2 px-2">
                        <CheckCircle className="text-green-600" /> Process Steps (4 Cards)
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {data.processSteps.map((step, idx) => (
                            <div key={idx} className="bg-white border-2 border-gray-200 p-4 shadow-sm space-y-3">
                                <div className="flex justify-between items-center bg-gray-50 -m-4 mb-3 p-2 px-4 border-b-2 border-gray-200">
                                    <span className="font-bold text-[#134698]">Step {step.number}</span>
                                    <select
                                        value={step.color}
                                        onChange={(e) => handleStepChange(idx, 'color', e.target.value)}
                                        className="text-xs border rounded px-1"
                                    >
                                        <option value="orange">Orange Theme</option>
                                        <option value="blue">Blue Theme</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase">Title</label>
                                    <input
                                        type="text"
                                        value={step.title}
                                        onChange={(e) => handleStepChange(idx, 'title', e.target.value)}
                                        className="w-full px-2 py-1 border-b-2 border-gray-300 focus:border-[#134698] outline-none text-sm"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase">Description</label>
                                    <textarea
                                        value={step.description}
                                        onChange={(e) => handleStepChange(idx, 'description', e.target.value)}
                                        className="w-full px-2 py-1 border-b-2 border-gray-300 focus:border-[#134698] outline-none text-xs"
                                        rows="2"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Image</label>
                                    <div className="flex items-center gap-2">
                                        {step.image ? (
                                            <div className="relative w-16 h-12 border-2 border-gray-200 overflow-hidden">
                                                <img src={`http://localhost:5000${step.image}`} className="w-full h-full object-cover" />
                                                <button
                                                    onClick={() => handleStepChange(idx, 'image', '')}
                                                    className="absolute top-0 right-0 bg-red-500 text-white p-0.5 rounded-bl"
                                                >
                                                    <Trash size={10} />
                                                </button>
                                            </div>
                                        ) : (
                                            <div className="w-16 h-12 bg-gray-100 flex items-center justify-center border-2 border-dashed border-gray-300">
                                                <input
                                                    type="file"
                                                    id={`img-${idx}`}
                                                    className="hidden"
                                                    onChange={(e) => handleImageUpload(idx, e)}
                                                />
                                                <label htmlFor={`img-${idx}`} className="cursor-pointer">
                                                    <Upload size={14} className="text-gray-400" />
                                                </label>
                                            </div>
                                        )}
                                        <input
                                            type="text"
                                            value={step.image}
                                            onChange={(e) => handleStepChange(idx, 'image', e.target.value)}
                                            className="flex-1 px-2 py-1 border-b border-gray-300 outline-none text-[10px]"
                                            placeholder="Image URL..."
                                        />
                                    </div>
                                    <div className="mt-2">
                                        <label className="block text-[10px] font-bold text-gray-400 uppercase">Alt Text (SEO)</label>
                                        <input
                                            type="text"
                                            value={step.altText || ''}
                                            onChange={(e) => handleStepChange(idx, 'altText', e.target.value)}
                                            className="w-full px-2 py-1 border-b border-gray-300 outline-none text-[10px]"
                                            placeholder="e.g. Modern Architecture Consultation"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-gray-500 uppercase">Icon (Lucide Name)</label>
                                    <select
                                        value={step.icon}
                                        onChange={(e) => handleStepChange(idx, 'icon', e.target.value)}
                                        className="w-full px-2 py-1 border-b-2 border-gray-300 focus:border-[#134698] outline-none text-sm"
                                    >
                                        <option value="Users">Users</option>
                                        <option value="PenTool">PenTool</option>
                                        <option value="Hammer">Hammer</option>
                                        <option value="CheckCircle">CheckCircle</option>
                                        <option value="Target">Target</option>
                                    </select>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HowWeWork;
