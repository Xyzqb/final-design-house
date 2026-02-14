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
    Edit,
    Check,
    CheckCircle,
    HelpCircle,
    TrendingUp,
    Lightbulb,
    Award,
    Clock,
    ShieldCheck,
    Globe
} from 'lucide-react';
import PageHeader from '../components/PageHeader';


const WhyChooseUs = () => {
    const [data, setData] = useState({
        subheading: 'WHY CHOOSE US',
        heading: "Why We're India's Leading Interior Design",
        highlightedText: 'Leading Interior Design',
        descriptionHtml: '',
        excellenceCards: [
            { text: 'Founded in 2004 with 20+ years of excellence' },
            { text: 'PAN-India presence across major cities' },
            { text: '5000+ successful projects delivered' },
            { text: '150+ certified designers & architects' },
            { text: '98% client satisfaction rate' },
            { text: 'Award-winning design solutions' }
        ],
        featureCards: [
            { title: 'Innovative Designs', description: 'Cutting-edge designs blending aesthetics with functional brilliance' },
            { title: 'Expert Team', description: '150+ certified designers, architects, and craftsmen delivering perfection' },
            { title: 'Timely Delivery', description: 'Strict adherence to deadlines with 98% on-time project completion' },
            { title: 'Award-Winning', description: 'Multiple national awards for excellence in interior design' },
            { title: 'Client-Centric', description: '5000+ satisfied clients with 95% repeat business rate' },
            { title: 'Nationwide Service', description: 'Strategic presence across major cities with seamless project execution' }
        ],
        statCounters: [
            { number: '5000+', title: 'Projects Completed' },
            { number: '150+', title: 'Expert Team' },
            { number: '98%', title: 'Client Satisfaction' },
            { number: '50+', title: 'Cities Covered' }
        ],
        image: '',
        imageAltText: '',
        isPublished: true
    });

    const [isLoading, setIsLoading] = useState(false);
    const [imagePreview, setImagePreview] = useState(null);
    const editorRef = useRef(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setIsLoading(true);
        try {
            const response = await api.get('/api/why-choose-us/admin');
            if (response.data.success && response.data.data) {
                const fetched = response.data.data;
                setData(prev => ({
                    ...prev,
                    ...fetched,
                    excellenceCards: fetched.excellenceCards?.length ? fetched.excellenceCards : prev.excellenceCards,
                    featureCards: fetched.featureCards?.length ? fetched.featureCards : prev.featureCards,
                    statCounters: fetched.statCounters?.length ? fetched.statCounters : prev.statCounters
                }));
                if (editorRef.current) {
                    editorRef.current.innerHTML = fetched.descriptionHtml || '';
                }
                if (fetched.image) {
                    setImagePreview(fetched.image.startsWith('http') ? fetched.image : `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${fetched.image}`);
                }
            }
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const execCommand = (command, value = null) => {
        document.execCommand(command, false, value);
        editorRef.current?.focus();
    };

    const handleEditorInput = () => {
        setData(prev => ({
            ...prev,
            descriptionHtml: editorRef.current?.innerHTML || "",
        }));
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setData(prev => ({ ...prev, [name]: value }));
    };

    const handleArrayChange = (index, field, value, arrayName) => {
        const newArray = [...data[arrayName]];
        newArray[index] = { ...newArray[index], [field]: value };
        setData(prev => ({ ...prev, [arrayName]: newArray }));
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            setData(prev => ({ ...prev, imageFile: file }));
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            const formData = new FormData();
            formData.append('subheading', data.subheading);
            formData.append('heading', data.heading);
            formData.append('highlightedText', data.highlightedText);
            formData.append('descriptionHtml', data.descriptionHtml);
            formData.append('imageAltText', data.imageAltText);
            formData.append('isPublished', data.isPublished);
            formData.append('excellenceCards', JSON.stringify(data.excellenceCards));
            formData.append('featureCards', JSON.stringify(data.featureCards));
            formData.append('statCounters', JSON.stringify(data.statCounters));

            if (data.imageFile) {
                formData.append('image', data.imageFile);
            }

            const response = await api.post('/api/why-choose-us/update', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            if (response.data.success) {
                Swal.fire('Success', 'Why Choose Us section updated successfully!', 'success');
                fetchData();
            }
        } catch (error) {
            console.error('Error saving data:', error);
            Swal.fire('Error', 'Failed to update section', 'error');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-white shadow-md mt-6 p-6">
            <div className="w-full">
                <PageHeader
                    title="WHY CHOOSE US MANAGEMENT"
                    description='Manage the "Why Choose Us" section content'
                />

                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Basic Info Box */}
                    <div className="bg-white border-2 border-gray-200 p-6 shadow-lg rounded-lg">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-blue-50 rounded">
                                <Edit className="w-5 h-5 text-blue-600" />
                            </div>
                            <h2 className="text-xl font-semibold text-gray-900">Basic Content</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2 text-transform: uppercase">Subheading</label>
                                <input
                                    type="text"
                                    name="subheading"
                                    value={data.subheading}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border-2 border-gray-300 focus:outline-none focus:border-[#134698] transition-colors rounded-md shadow-sm font-medium"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2 text-transform: uppercase">Highlighted Text</label>
                                <input
                                    type="text"
                                    name="highlightedText"
                                    value={data.highlightedText}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border-2 border-gray-300 focus:outline-none focus:border-[#134698] transition-colors rounded-md shadow-sm font-medium"
                                />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-bold text-gray-700 mb-2 text-transform: uppercase">Main Heading</label>
                                <input
                                    type="text"
                                    name="heading"
                                    value={data.heading}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border-2 border-gray-300 focus:outline-none focus:border-[#134698] transition-colors rounded-md shadow-sm font-medium text-lg"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Rich Text Editor Box */}
                    <div className="bg-white border-2 border-gray-200 p-6 shadow-lg rounded-lg">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-purple-50 rounded">
                                <Type className="w-5 h-5 text-purple-600" />
                            </div>
                            <h2 className="text-xl font-semibold text-gray-900">Main Description Editor</h2>
                        </div>

                        <div className="border-2 border-gray-300 rounded-lg overflow-hidden">
                            <div className="bg-gray-50 p-2 border-b-2 border-gray-300 flex flex-wrap gap-2">
                                <button type="button" onClick={() => execCommand('bold')} className="p-2 hover:bg-gray-200 rounded font-bold border border-gray-300">B</button>
                                <button type="button" onClick={() => execCommand('italic')} className="p-2 hover:bg-gray-200 rounded italic border border-gray-300">I</button>
                                <button type="button" onClick={() => execCommand('underline')} className="p-2 hover:bg-gray-200 rounded underline border border-gray-300">U</button>
                                <div className="w-px h-6 bg-gray-300 mx-1 self-center"></div>
                                <button type="button" onClick={() => execCommand('insertUnorderedList')} className="p-2 hover:bg-gray-200 rounded border border-gray-300">UL</button>
                                <button type="button" onClick={() => execCommand('insertOrderedList')} className="p-2 hover:bg-gray-200 rounded border border-gray-300">OL</button>
                                <div className="w-px h-6 bg-gray-300 mx-1 self-center"></div>
                                <select onChange={(e) => execCommand('fontSize', e.target.value)} className="p-2 hover:bg-gray-200 rounded border border-gray-300 text-sm">
                                    <option value="3">Normal</option>
                                    <option value="4">Large</option>
                                    <option value="5">Extra Large</option>
                                    <option value="6">Huge</option>
                                </select>
                            </div>
                            <div
                                ref={editorRef}
                                contentEditable
                                onInput={handleEditorInput}
                                className="min-h-[300px] p-6 focus:outline-none bg-white text-gray-800 leading-relaxed text-lg"
                                style={{ border: 'none' }}
                            ></div>
                        </div>
                    </div>

                    {/* Excellence Cards Box */}
                    <div className="bg-white border-2 border-gray-200 p-6 shadow-lg rounded-lg">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-yellow-50 rounded">
                                <CheckCircle className="w-5 h-5 text-yellow-600" />
                            </div>
                            <h2 className="text-xl font-semibold text-gray-900">Excellence Points (6 Cards)</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {data.excellenceCards.map((card, idx) => (
                                <div key={idx} className="p-4 border-2 border-gray-100 rounded-md bg-gray-50 flex items-center gap-3">
                                    <span className="font-bold text-gray-400">{idx + 1}.</span>
                                    <input
                                        type="text"
                                        value={card.text}
                                        onChange={(e) => handleArrayChange(idx, 'text', e.target.value, 'excellenceCards')}
                                        className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:border-[#134698] rounded bg-white text-sm"
                                        placeholder="Excellence point text..."
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Feature Cards Box */}
                    <div className="bg-white border-2 border-gray-200 p-6 shadow-lg rounded-lg">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-green-50 rounded">
                                <Lightbulb className="w-5 h-5 text-green-600" />
                            </div>
                            <h2 className="text-xl font-semibold text-gray-900">Feature Details (6 Cards)</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {data.featureCards.map((card, idx) => (
                                <div key={idx} className="p-5 border-2 border-gray-100 rounded-lg bg-gray-50 space-y-3 shadow-sm hover:shadow-md transition-shadow">
                                    <div className="flex items-center gap-2">
                                        <span className="inline-block p-1 bg-white border border-gray-200 rounded text-xs font-bold text-gray-500">#{idx + 1}</span>
                                        <input
                                            type="text"
                                            value={card.title}
                                            onChange={(e) => handleArrayChange(idx, 'title', e.target.value, 'featureCards')}
                                            className="w-full px-3 py-1.5 border border-gray-300 focus:outline-none focus:border-[#134698] rounded font-bold text-sm"
                                            placeholder="Title"
                                        />
                                    </div>
                                    <textarea
                                        value={card.description}
                                        onChange={(e) => handleArrayChange(idx, 'description', e.target.value, 'featureCards')}
                                        className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:border-[#134698] rounded text-xs h-20 resize-none"
                                        placeholder="Description"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Stat Counters Box */}
                    <div className="bg-white border-2 border-gray-200 p-6 shadow-lg rounded-lg">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-orange-50 rounded">
                                <TrendingUp className="w-5 h-5 text-orange-600" />
                            </div>
                            <h2 className="text-xl font-semibold text-gray-900">Stat Counters (4 Counters)</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            {data.statCounters.map((stat, idx) => (
                                <div key={idx} className="p-4 border-2 border-gray-100 rounded-lg bg-white shadow-inner flex flex-col gap-3">
                                    <div>
                                        <label className="text-[10px] font-bold text-gray-400 block mb-1">NUMBER</label>
                                        <input
                                            type="text"
                                            value={stat.number}
                                            onChange={(e) => handleArrayChange(idx, 'number', e.target.value, 'statCounters')}
                                            className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:border-[#134698] rounded font-black text-center text-lg text-[#134698]"
                                            placeholder="5000+"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-bold text-gray-400 block mb-1">TITLE</label>
                                        <input
                                            type="text"
                                            value={stat.title}
                                            onChange={(e) => handleArrayChange(idx, 'title', e.target.value, 'statCounters')}
                                            className="w-full px-3 py-1.5 border border-gray-300 focus:outline-none focus:border-[#134698] rounded text-center text-xs font-medium"
                                            placeholder="Label"
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Image Box */}
                    <div className="bg-white border-2 border-gray-200 p-6 shadow-lg rounded-lg">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-indigo-50 rounded">
                                <ImageIcon className="w-5 h-5 text-indigo-600" />
                            </div>
                            <h2 className="text-xl font-semibold text-gray-900">Promotional Image</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                            <div className="space-y-4">
                                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-[#134698] transition-colors bg-gray-50 group">
                                    <input
                                        type="file"
                                        id="image-upload"
                                        className="hidden"
                                        onChange={handleImageUpload}
                                        accept="image/*"
                                    />
                                    <label htmlFor="image-upload" className="cursor-pointer flex flex-col items-center">
                                        <div className="p-4 bg-white rounded-full shadow-md group-hover:scale-110 transition-transform mb-4">
                                            <Upload className="w-8 h-8 text-[#134698]" />
                                        </div>
                                        <p className="font-bold text-gray-700">Click to upload new image</p>
                                        <p className="text-xs text-gray-400 mt-1">Recommended: 1200x800px or larger</p>
                                    </label>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 mb-2">IMAGE ALT TEXT</label>
                                        <input
                                            type="text"
                                            name="imageAltText"
                                            value={data.imageAltText}
                                            onChange={handleInputChange}
                                            placeholder="Descriptive text for SEO..."
                                            className="w-full px-4 py-3 border-2 border-gray-300 focus:outline-none focus:border-[#134698] rounded-md shadow-sm"
                                        />
                                    </div>
                                    <div className="flex items-center justify-between p-4 bg-gray-50 border-2 border-gray-100 rounded-md">
                                        <span className="font-bold text-gray-700">PUBLISH SECTION</span>
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={data.isPublished}
                                                onChange={(e) => setData(prev => ({ ...prev, isPublished: e.target.checked }))}
                                                className="sr-only peer"
                                            />
                                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                                        </label>
                                    </div>
                                </div>
                            </div>

                            <div className="relative">
                                {imagePreview ? (
                                    <div className="border-4 border-gray-200 shadow-2xl rounded-xl overflow-hidden aspect-video bg-gray-100 flex items-center justify-center">
                                        <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full border border-gray-300 text-xs font-bold text-gray-800 shadow-md">PREVIEW</div>
                                    </div>
                                ) : (
                                    <div className="border-4 border-dashed border-gray-200 shadow-inner rounded-xl aspect-video bg-gray-50 flex flex-col items-center justify-center text-gray-300">
                                        <ImageIcon className="w-16 h-16 mb-2 opacity-20" />
                                        <p className="text-sm font-bold opacity-30">No Image Uploaded</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end pt-6 sticky bottom-6 z-20">
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="px-6 py-3 bg-[#9E2A3A] text-white font-bold transition-all shadow-lg hover:shadow-xl flex items-center gap-2 uppercase tracking-wider text-sm disabled:opacity-50 rounded-none"
                        >
                            {isLoading ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                    <span>SAVING...</span>
                                </>
                            ) : (
                                <>
                                    <Save className="w-4 h-4" />
                                    <span>SAVE ALL CHANGES</span>
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>

            <style jsx>{`
                .min-h-[300px] ul {
                    list-style-type: disc !important;
                    margin-left: 20px !important;
                    display: block !important;
                }
                .min-h-[300px] ol {
                    list-style-type: decimal !important;
                    margin-left: 20px !important;
                    display: block !important;
                }
                .min-h-[300px] [contenteditable]:focus {
                    outline: none;
                }
            `}</style>
        </div>
    );
};

export default WhyChooseUs;
