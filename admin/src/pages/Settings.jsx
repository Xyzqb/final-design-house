import { useState, useEffect } from 'react';
import {
    Upload,
    Mail,
    Phone,
    MapPin,
    Plus,
    Trash2,
    X,
    Edit2,
    Globe,
    Building,
    Save,
    Layout,
    Check,
    Settings as SettingsIcon,
    Image as ImageIcon,
    Star,
    ArrowUp,
    Contact
} from 'lucide-react';
import axios from 'axios';
import Swal from 'sweetalert2';
import Table from '../components/table/Table';
import PageHeader from '../components/PageHeader';


const Settings = () => {
    // Logo state
    const [logo, setLogo] = useState(null);
    const [logoPreview, setLogoPreview] = useState('');

    // Email addresses state
    const [emails, setEmails] = useState([
        { id: 1, email: 'info@tilesdesignhouse.com', isEditing: false, forTopbar: true, forContact: true },
        { id: 2, email: 'support@introvideo.com', isEditing: false, forTopbar: false, forContact: false }
    ]);
    const [newEmail, setNewEmail] = useState('');

    // Phone numbers state
    const [phones, setPhones] = useState([
        { id: 1, phone: '+91 98765 43210', isEditing: false, forTopbar: true, forContact: true },
        { id: 2, phone: '+91 96549 00525', isEditing: false, forTopbar: false, forContact: false }
    ]);
    const [newPhone, setNewPhone] = useState('');

    // Company addresses state
    const [addresses, setAddresses] = useState([
        {
            id: 1,
            title: 'Head Office',
            street: '12/29, Site-II, Loni Road, Industrial Area, Mohan Nagar',
            city: 'Ghaziabad',
            state: 'Uttar Pradesh',
            zipCode: '201007',
            country: 'India',
            isEditing: false
        },
        {
            id: 2,
            title: 'Delhi Branch',
            street: 'Ground Floor, Main Market, E-1, opposite KFC, Kalkaji',
            city: 'New Delhi',
            state: 'Delhi',
            zipCode: '110019',
            country: 'India',
            isEditing: false
        },
        {
            id: 3,
            title: 'Mumbai Branch',
            street: '212 Bussa Industrial Estate, Lower Parel',
            city: 'Mumbai',
            state: 'Maharashtra',
            zipCode: '400013',
            country: 'India',
            isEditing: false
        },
    ]);

    // Quick Links state
    const [quickLinks, setQuickLinks] = useState([
        { id: 1, label: 'Retail Interiors', href: '#', isEditing: false },
        { id: 2, label: 'Corporate Interiors', href: '#', isEditing: false },
        { id: 3, label: 'Restaurant Interior', href: '#', isEditing: false },
        { id: 4, label: 'Shop In Shops', href: '#', isEditing: false },
        { id: 5, label: 'Retail Display Merchandising', href: '#', isEditing: false },
        { id: 6, label: 'Retail Kiosk', href: '#', isEditing: false },
        { id: 7, label: 'Exhibition & Events', href: '#', isEditing: false },
        { id: 8, label: 'Interior Design Company', href: '#', isEditing: false },
    ]);
    const [newLinkLabel, setNewLinkLabel] = useState('');
    const [newLinkHref, setNewLinkHref] = useState('');
    const [editMode, setEditMode] = useState(false);
    const [currentLinkId, setCurrentLinkId] = useState(null);

    // Fetch settings on mount
    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/settings`);
            if (res.data.success && res.data.data) {
                const { logo, emails, phones, addresses } = res.data.data;

                if (logo) {
                    setLogoPreview(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${logo}`);
                }

                // Only update if arrays are not empty, otherwise default demo data remains
                if (emails && emails.length > 0) {
                    setEmails(emails.map((e, index) => ({ ...e, id: Date.now() + index, isEditing: false })));
                }
                if (phones && phones.length > 0) {
                    setPhones(phones.map((p, index) => ({ ...p, id: Date.now() + index, isEditing: false })));
                }
                if (addresses && addresses.length > 0) {
                    setAddresses(addresses.map((a, index) => ({ ...a, id: Date.now() + index, isEditing: false })));
                }
                if (quickLinks && quickLinks.length > 0) {
                    setQuickLinks(quickLinks.map((l, index) => ({ ...l, id: Date.now() + index, isEditing: false })));
                }
            }
        } catch (error) {
            console.error('Error fetching settings:', error);
            // Optionally show error, but silent fail to default data is okay for initial load
        }
    };

    const saveSystemSettings = async () => {
        try {
            const formData = new FormData();

            if (logo) {
                formData.append('logo', logo);
            }

            // Map state to backend model structure
            const emailsToSave = emails.map(({ id, isEditing, ...rest }) => rest);
            const phonesToSave = phones.map(({ id, isEditing, ...rest }) => rest);
            const addressesToSave = addresses.map(({ id, isEditing, ...rest }) => rest);
            const quickLinksToSave = quickLinks.map(({ id, isEditing, ...rest }) => rest);

            formData.append('emails', JSON.stringify(emailsToSave));
            formData.append('phones', JSON.stringify(phonesToSave));
            formData.append('addresses', JSON.stringify(addressesToSave));
            formData.append('quickLinks', JSON.stringify(quickLinksToSave));

            const res = await axios.put(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/settings`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });

            if (res.data.success) {
                Swal.fire({
                    icon: 'success',
                    title: 'Configuration Saved',
                    text: 'System settings have been updated successfully.',
                    confirmButtonColor: '#9E2A3A'
                });

                // Update logo preview if new logo was uploaded
                if (res.data.data.logo) {
                    setLogoPreview(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${res.data.data.logo}`);
                    setLogo(null); // Reset file input
                }
            }
        } catch (error) {
            console.error('Error saving settings:', error);
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Failed to save configuration. Please try again.',
                confirmButtonColor: '#9E2A3A'
            });
        }
    };

    // Handle logo upload
    const handleLogoUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            setLogo(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setLogoPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    // Add new email
    const addEmail = () => {
        if (newEmail && !emails.some(e => e.email === newEmail)) {
            const newEmailObj = {
                id: Date.now(),
                email: newEmail,
                isEditing: false,
                forTopbar: emails.length === 0,
                forContact: emails.length === 0
            };
            setEmails([...emails, newEmailObj]);
            setNewEmail('');
        }
    };

    // Start editing email
    const startEditingEmail = (id) => {
        setEmails(emails.map(email =>
            email.id === id ? { ...email, isEditing: true } : email
        ));
    };

    // Save edited email
    const saveEmail = (id, newValue) => {
        if (newValue.trim()) {
            setEmails(emails.map(email =>
                email.id === id ? { ...email, email: newValue, isEditing: false } : email
            ));
        }
    };

    // Cancel email editing
    const cancelEmailEdit = (id) => {
        setEmails(emails.map(email =>
            email.id === id ? { ...email, isEditing: false } : email
        ));
    };

    // Remove email
    const removeEmail = (id) => {
        if (emails.length > 1) {
            const updatedEmails = emails.filter(email => email.id !== id);
            // Reassign defaults if needed logic can go here, but user can manually select
            setEmails(updatedEmails);
        }
    };

    // Set Topbar email
    const setTopbarEmail = (id) => {
        setEmails(emails.map(email => ({
            ...email,
            forTopbar: email.id === id
        })));
    };

    // Set Contact Page email
    const setContactEmail = (id) => {
        setEmails(emails.map(email => ({
            ...email,
            forContact: email.id === id
        })));
    };

    // Add new phone
    const addPhone = () => {
        if (newPhone && !phones.some(p => p.phone === newPhone)) {
            const newPhoneObj = {
                id: Date.now(),
                phone: newPhone,
                isEditing: false,
                forTopbar: phones.length === 0,
                forContact: phones.length === 0
            };
            setPhones([...phones, newPhoneObj]);
            setNewPhone('');
        }
    };

    // Start editing phone
    const startEditingPhone = (id) => {
        setPhones(phones.map(phone =>
            phone.id === id ? { ...phone, isEditing: true } : phone
        ));
    };

    // Save edited phone
    const savePhone = (id, newValue) => {
        if (newValue.trim()) {
            setPhones(phones.map(phone =>
                phone.id === id ? { ...phone, phone: newValue, isEditing: false } : phone
            ));
        }
    };

    // Cancel phone editing
    const cancelPhoneEdit = (id) => {
        setPhones(phones.map(phone =>
            phone.id === id ? { ...phone, isEditing: false } : phone
        ));
    };

    // Remove phone
    const removePhone = (id) => {
        if (phones.length > 1) {
            const updatedPhones = phones.filter(phone => phone.id !== id);
            setPhones(updatedPhones);
        }
    };

    // Set Topbar phone
    const setTopbarPhone = (id) => {
        setPhones(phones.map(phone => ({
            ...phone,
            forTopbar: phone.id === id
        })));
    };

    // Set Contact Page phone
    const setContactPhone = (id) => {
        setPhones(phones.map(phone => ({
            ...phone,
            forContact: phone.id === id
        })));
    };

    // Add new address
    const addNewAddress = () => {
        const newAddress = {
            id: Date.now(),
            title: '',
            street: '',
            city: '',
            state: '',
            zipCode: '',
            country: '',
            isEditing: true
        };
        setAddresses([newAddress, ...addresses]);
    };

    // Start editing address
    const startEditingAddress = (id) => {
        setAddresses(addresses.map(address =>
            address.id === id ? { ...address, isEditing: true } : address
        ));
    };

    // Save edited address field
    const saveAddressField = (id, field, value) => {
        setAddresses(addresses.map(address =>
            address.id === id ? { ...address, [field]: value } : address
        ));
    };

    // Save all address edits
    const saveAllAddressEdits = (id) => {
        const address = addresses.find(a => a.id === id);
        if (address.street && address.city && address.country && address.title) {
            setAddresses(addresses.map(address =>
                address.id === id ? { ...address, isEditing: false } : address
            ));
        } else {
            Swal.fire({
                icon: 'warning',
                title: 'Missing Fields',
                text: 'Please fill in Property Title, Street, City and Country to save.',
                confirmButtonColor: '#9E2A3A'
            })
        }
    };

    // Cancel address editing
    const cancelAddressEdit = (id) => {
        const address = addresses.find(a => a.id === id);
        if (!address.street && !address.city && !address.country) {
            removeAddress(id);
        } else {
            setAddresses(addresses.map(address =>
                address.id === id ? { ...address, isEditing: false } : address
            ));
        }
    };

    // Remove address
    const removeAddress = (id) => {
        if (addresses.length > 0) {
            setAddresses(addresses.filter(address => address.id !== id));
        }
    };

    const startEditingLink = (link) => {
        setEditMode(true);
        setCurrentLinkId(link.id);
        setNewLinkLabel(link.label);
        setNewLinkHref(link.href);
    };

    const handleLinkSubmit = () => {
        if (newLinkLabel && newLinkHref) {
            if (editMode) {
                setQuickLinks(quickLinks.map(link =>
                    link.id === currentLinkId ? { ...link, label: newLinkLabel, href: newLinkHref } : link
                ));
                setEditMode(false);
                setCurrentLinkId(null);
            } else {
                setQuickLinks([...quickLinks, { id: Date.now(), label: newLinkLabel, href: newLinkHref, isEditing: false }]);
            }
            setNewLinkLabel('');
            setNewLinkHref('');
        }
    };

    const removeQuickLink = (link) => {
        setQuickLinks(quickLinks.filter(l => l.id !== link.id));
    };

    const columns = [
        {
            key: "sno",
            label: "S.NO",
            width: "80px",
            render: (row, index) => <div className="font-semibold">{index + 1}</div>
        },
        {
            key: "label",
            label: "LINK LABEL",
            render: (row) => <div className="font-medium text-gray-800">{row.label}</div>
        },
        {
            key: "href",
            label: "URL / PATH",
            render: (row) => <div className="text-gray-500 font-mono text-xs">{row.href}</div>
        }
    ];

    return (
        <div className="bg-white shadow-md mt-6 p-6 min-h-screen">
            <PageHeader
                title="SYSTEM CONFIGURATION"
                description="Manage your interior design studio's branding and contact information"
            >
                <button
                    onClick={saveSystemSettings}
                    className="py-2.5 px-6 bg-green-600 text-white font-bold transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 uppercase text-xs tracking-wider"
                >
                    <Save className="w-4 h-4" />
                    Save Configuration
                </button>
            </PageHeader>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column - Branding */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white border border-gray-200 p-6 shadow-sm rounded-lg">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-blue-50 rounded">
                                <SettingsIcon className="w-5 h-5 text-blue-600" />
                            </div>
                            <h2 className="text-lg font-semibold text-gray-900 uppercase">Brand Identity</h2>
                        </div>

                        {/* Logo Upload */}
                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wider tracking-widest">
                                    Studio Logo (PNG, SVG)
                                </label>
                                <div className="border border-dashed border-gray-300 p-4 text-center relative group min-h-[160px] flex items-center justify-center bg-gray-50/30 rounded-lg hover:border-[#1e3a8a] transition-colors overflow-hidden">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleLogoUpload}
                                        className="absolute inset-0 opacity-0 cursor-pointer z-10"
                                    />
                                    {logoPreview ? (
                                        <div className="relative w-full h-full flex flex-col items-center justify-center">
                                            <div className="w-24 h-24 mb-2 p-2 border border-gray-100 bg-white rounded flex items-center justify-center">
                                                <img src={logoPreview} alt="Preview" className="max-w-full max-h-full object-contain" />
                                            </div>
                                            <button
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    setLogo(null);
                                                    setLogoPreview('');
                                                }}
                                                className="absolute top-0 right-0 p-1 bg-white rounded-full shadow-sm border border-gray-200 hover:bg-red-50 text-gray-400 hover:text-red-500 z-20"
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                            <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded pointer-events-none">
                                                <span className="text-xs font-bold text-gray-600 bg-white/90 px-2 py-1 rounded shadow-sm">Change Logo</span>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center py-4">
                                            <ImageIcon className="w-8 h-8 text-gray-300 mb-2" />
                                            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">Click to upload brand logo</p>
                                        </div>
                                    )}
                                </div>
                                <p className="text-[10px] text-gray-400 mt-2">Recommended: 512x512px, Transparent Background</p>
                            </div>
                        </div>
                    </div>

                    {/* Quick Contact Settings */}
                    <div className="bg-white border border-gray-200 p-6 shadow-sm rounded-lg">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-green-50 rounded">
                                <Mail className="w-5 h-5 text-green-600" />
                            </div>
                            <h2 className="text-lg font-semibold text-gray-900 uppercase">Contact Channels</h2>
                        </div>

                        {/* Emails */}
                        <div className="space-y-4 mb-8">
                            <div className="flex justify-between items-center">
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">Email Addresses</label>
                                <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">{emails.length} Active</span>
                            </div>
                            <p className="text-[10px] text-gray-400 italic">Toggle: Topbar (Layout) / Contact Page (Book).</p>

                            <div className="space-y-2">
                                {emails.map(item => (
                                    <div key={item.id} className={`group flex items-center gap-2 p-2 border rounded transition-colors ${item.forTopbar || item.forContact ? 'border-green-500 bg-green-50/30' : 'border-gray-100 bg-gray-50/50 hover:border-gray-300'}`}>
                                        <div className="flex gap-1">
                                            <button
                                                onClick={() => setTopbarEmail(item.id)}
                                                className={`p-1.5 rounded-full transition-colors ${item.forTopbar ? 'text-green-600 bg-green-100' : 'text-gray-300 hover:text-green-400'}`}
                                                title="Show in Topbar"
                                            >
                                                <ArrowUp className={`w-3.5 h-3.5 ${item.forTopbar ? 'stroke-[3px]' : ''}`} />
                                            </button>
                                            <button
                                                onClick={() => setContactEmail(item.id)}
                                                className={`p-1.5 rounded-full transition-colors ${item.forContact ? 'text-blue-600 bg-blue-100' : 'text-gray-300 hover:text-blue-400'}`}
                                                title="Show in Contact Page"
                                            >
                                                <Contact className={`w-3.5 h-3.5 ${item.forContact ? 'stroke-[3px]' : ''}`} />
                                            </button>
                                        </div>

                                        <div className="p-1.5 bg-white rounded border border-gray-100 text-green-600">
                                            <Mail className="w-3.5 h-3.5" />
                                        </div>
                                        {item.isEditing ? (
                                            <input
                                                autoFocus
                                                type="email"
                                                defaultValue={item.email}
                                                onBlur={(e) => saveEmail(item.id, e.target.value)}
                                                onKeyDown={(e) => e.key === 'Enter' && saveEmail(item.id, e.currentTarget.value)}
                                                className="flex-1 bg-white px-2 py-1 text-xs border border-blue-300 rounded focus:outline-none"
                                            />
                                        ) : (
                                            <span className="flex-1 text-sm text-gray-700 font-medium truncate">{item.email}</span>
                                        )}

                                        <div className="flex gap-1 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button onClick={() => startEditingEmail(item.id)} className="p-1 text-gray-400 hover:text-blue-600 rounded">
                                                <Edit2 className="w-3.5 h-3.5" />
                                            </button>
                                            <button onClick={() => removeEmail(item.id)} className="p-1 text-gray-400 hover:text-red-600 rounded">
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="flex gap-2 pt-2 border-t border-gray-100">
                                <input
                                    type="text"
                                    value={newEmail}
                                    onChange={(e) => setNewEmail(e.target.value)}
                                    placeholder="Add new email..."
                                    className="flex-1 px-3 py-1.5 border border-gray-200 text-xs rounded focus:outline-none focus:border-[#1e3a8a]"
                                    onKeyDown={(e) => e.key === 'Enter' && addEmail()}
                                />
                                <button onClick={addEmail} disabled={!newEmail} className="p-1.5 bg-[#1e3a8a] text-white rounded hover:bg-[#162a63] disabled:opacity-50">
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        {/* Phones */}
                        <div className="space-y-4">
                            <div className="flex justify-between items-center">
                                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">Phone Numbers</label>
                                <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">{phones.length} Active</span>
                            </div>
                            <p className="text-[10px] text-gray-400 italic">Toggle: Topbar (Layout) / Contact Page (Book).</p>

                            <div className="space-y-2">
                                {phones.map(item => (
                                    <div key={item.id} className={`group flex items-center gap-2 p-2 border rounded transition-colors ${item.forTopbar || item.forContact ? 'border-orange-500 bg-orange-50/30' : 'border-gray-100 bg-gray-50/50 hover:border-gray-300'}`}>
                                        <div className="flex gap-1">
                                            <button
                                                onClick={() => setTopbarPhone(item.id)}
                                                className={`p-1.5 rounded-full transition-colors ${item.forTopbar ? 'text-orange-600 bg-orange-100' : 'text-gray-300 hover:text-orange-400'}`}
                                                title="Show in Topbar"
                                            >
                                                <ArrowUp className={`w-3.5 h-3.5 ${item.forTopbar ? 'stroke-[3px]' : ''}`} />
                                            </button>
                                            <button
                                                onClick={() => setContactPhone(item.id)}
                                                className={`p-1.5 rounded-full transition-colors ${item.forContact ? 'text-blue-600 bg-blue-100' : 'text-gray-300 hover:text-blue-400'}`}
                                                title="Show in Contact Page"
                                            >
                                                <Contact className={`w-3.5 h-3.5 ${item.forContact ? 'stroke-[3px]' : ''}`} />
                                            </button>
                                        </div>

                                        <div className="p-1.5 bg-white rounded border border-gray-100 text-orange-600">
                                            <Phone className="w-3.5 h-3.5" />
                                        </div>
                                        {item.isEditing ? (
                                            <input
                                                autoFocus
                                                type="tel"
                                                defaultValue={item.phone}
                                                onBlur={(e) => savePhone(item.id, e.target.value)}
                                                onKeyDown={(e) => e.key === 'Enter' && savePhone(item.id, e.currentTarget.value)}
                                                className="flex-1 bg-white px-2 py-1 text-xs border border-blue-300 rounded focus:outline-none"
                                            />
                                        ) : (
                                            <span className="flex-1 text-sm text-gray-700 font-medium truncate">{item.phone}</span>
                                        )}

                                        <div className="flex gap-1 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button onClick={() => startEditingPhone(item.id)} className="p-1 text-gray-400 hover:text-blue-600 rounded">
                                                <Edit2 className="w-3.5 h-3.5" />
                                            </button>
                                            <button onClick={() => removePhone(item.id)} className="p-1 text-gray-400 hover:text-red-600 rounded">
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="flex gap-2 pt-2 border-t border-gray-100">
                                <input
                                    type="text"
                                    value={newPhone}
                                    onChange={(e) => setNewPhone(e.target.value)}
                                    placeholder="Add new phone..."
                                    className="flex-1 px-3 py-1.5 border border-gray-200 text-xs rounded focus:outline-none focus:border-[#1e3a8a]"
                                    onKeyDown={(e) => e.key === 'Enter' && addPhone()}
                                />
                                <button onClick={addPhone} disabled={!newPhone} className="p-1.5 bg-[#1e3a8a] text-white rounded hover:bg-[#162a63] disabled:opacity-50">
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                        </div>


                    </div>
                </div>

                {/* Right Column - Addresses and Quick Links */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Office Locations */}
                    <div className="bg-white border border-gray-200 shadow-sm rounded-lg overflow-hidden">
                        <div className="px-6 py-4 border-b bg-[#1e3a8a] flex justify-between items-center">
                            <div>
                                <h2 className="text-sm font-semibold text-white uppercase tracking-wider">Office Locations</h2>
                                <p className="text-[10px] text-blue-100 uppercase mt-0.5 font-medium">{addresses.length} Locations Listed</p>
                            </div>
                            <button
                                onClick={addNewAddress}
                                className="px-4 py-1.5 bg-white text-[#1e3a8a] font-semibold text-[10px] uppercase rounded flex items-center gap-2 hover:bg-blue-50 transition-colors shadow-sm"
                            >
                                <Plus className="w-3.5 h-3.5" />
                                Add New Location
                            </button>
                        </div>

                        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                            {addresses.map((address) => (
                                <div key={address.id} className={`relative border rounded-lg transition-all ${address.isEditing ? 'border-[#1e3a8a] ring-1 ring-[#1e3a8a] bg-blue-50/10' : 'border-gray-200 hover:border-blue-200 bg-white hover:shadow-md'}`}>
                                    {address.isEditing ? (
                                        <div className="p-5 space-y-4">
                                            <div>
                                                <label className="block text-[10px] font-bold text-gray-500 mb-1 uppercase tracking-wider">Property Title</label>
                                                <input
                                                    type="text"
                                                    value={address.title}
                                                    onChange={(e) => saveAddressField(address.id, 'title', e.target.value)}
                                                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-[#1e3a8a]"
                                                    placeholder="Head Office"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-[10px] font-bold text-gray-500 mb-1 uppercase tracking-wider">Street</label>
                                                <input
                                                    type="text"
                                                    value={address.street}
                                                    onChange={(e) => saveAddressField(address.id, 'street', e.target.value)}
                                                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-[#1e3a8a]"
                                                />
                                            </div>
                                            <div className="grid grid-cols-2 gap-3">
                                                <input
                                                    type="text"
                                                    value={address.city}
                                                    onChange={(e) => saveAddressField(address.id, 'city', e.target.value)}
                                                    className="px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-[#1e3a8a]"
                                                    placeholder="City"
                                                />
                                                <input
                                                    type="text"
                                                    value={address.state}
                                                    onChange={(e) => saveAddressField(address.id, 'state', e.target.value)}
                                                    className="px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-[#1e3a8a]"
                                                    placeholder="State"
                                                />
                                            </div>
                                            <div className="flex gap-2">
                                                <button onClick={() => saveAllAddressEdits(address.id)} className="flex-1 py-2 bg-[#1e3a8a] text-white text-xs font-bold uppercase rounded shadow-sm hover:bg-[#162a63]">Save</button>
                                                <button onClick={() => cancelAddressEdit(address.id)} className="px-4 py-2 bg-white border border-gray-200 text-gray-600 text-xs font-bold uppercase rounded">Cancel</button>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="p-5 flex flex-col h-full">
                                            <div className="flex justify-between items-start mb-2">
                                                <div className="flex items-center gap-2">
                                                    <MapPin className="w-4 h-4 text-blue-600" />
                                                    <h3 className="font-bold text-gray-800 text-sm">{address.title}</h3>
                                                </div>
                                                <div className="flex gap-1">
                                                    <button onClick={() => startEditingAddress(address.id)} className="p-1 text-gray-400 hover:text-blue-600"><Edit2 className="w-3.5 h-3.5" /></button>
                                                    <button onClick={() => removeAddress(address.id)} className="p-1 text-gray-400 hover:text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
                                                </div>
                                            </div>
                                            <p className="text-xs text-gray-600 flex-1">{address.street}, {address.city}, {address.state} {address.zipCode}</p>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="bg-white border border-gray-200 shadow-sm rounded-lg overflow-hidden">
                        <div className="px-6 py-4 border-b bg-[#1e3a8a] flex justify-between items-center">
                            <div>
                                <h2 className="text-sm font-semibold text-white uppercase tracking-wider">Quick Links</h2>
                                <p className="text-[10px] text-blue-100 uppercase mt-0.5 font-medium">{quickLinks.length} Links Listed</p>
                            </div>
                        </div>

                        <div className="p-6">
                            {/* Form to Add/Edit Link */}
                            <div className="bg-gray-50 border border-gray-100 p-4 rounded-lg mb-6">
                                <h3 className="text-[10px] font-bold text-gray-500 uppercase mb-3 tracking-widest">{editMode ? 'Edit' : 'Add New'} Quick Link</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-gray-400 uppercase">Label</label>
                                        <input
                                            type="text"
                                            value={newLinkLabel}
                                            onChange={(e) => setNewLinkLabel(e.target.value)}
                                            placeholder="e.g. Retail Interiors"
                                            className="w-full px-3 py-2 border border-gray-200 text-xs rounded focus:outline-none focus:border-[#1e3a8a]"
                                        />
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-gray-400 uppercase">URL / Path</label>
                                        <div className="flex gap-2">
                                            <input
                                                type="text"
                                                value={newLinkHref}
                                                onChange={(e) => setNewLinkHref(e.target.value)}
                                                placeholder="/services/..."
                                                className="flex-1 px-3 py-2 border border-gray-200 text-xs rounded focus:outline-none focus:border-[#1e3a8a]"
                                            />
                                            <button
                                                onClick={handleLinkSubmit}
                                                disabled={!newLinkLabel || !newLinkHref}
                                                className={`px-4 bg-[#1e3a8a] text-white rounded hover:bg-[#162a63] transition-colors disabled:opacity-50`}
                                            >
                                                {editMode ? <Save className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                                            </button>
                                            {editMode && (
                                                <button
                                                    onClick={() => { setEditMode(false); setNewLinkLabel(''); setNewLinkHref(''); setCurrentLinkId(null); }}
                                                    className="px-4 bg-white border border-gray-200 text-gray-400 rounded hover:bg-gray-50"
                                                >
                                                    <X className="w-4 h-4" />
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Links Table */}
                            <Table
                                columns={columns}
                                data={quickLinks}
                                onEdit={startEditingLink}
                                onDelete={removeQuickLink}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;