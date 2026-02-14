import { useState, useRef, useEffect } from 'react';
import Swal from 'sweetalert2';
import api from "../lib/api";
import {
  Upload,
  Trash2,
  Edit,
  Plus,
  Image as ImageIcon,
  Video,
  Type,
  Heading,
  Target,
  Eye as EyeIcon,
  Globe,
  FileText,
  Check,
  AlertCircle,
  ExternalLink,
  Youtube,
  Save,
  X,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';


const About = () => {
  // State management
  const [sections, setSections] = useState([]);
  const [descriptionBoxes, setDescriptionBoxes] = useState([]);
  const [media, setMedia] = useState({ images: [], videos: [] });
  const [bottomMediaType, setBottomMediaType] = useState('image');
  const [isLoading, setIsLoading] = useState(false);

  // Form states
  const [activeDescriptionForm, setActiveDescriptionForm] = useState(null);
  const [newDescription, setNewDescription] = useState({
    type: 'normal',
    title: '',
    content: ''
  });
  const [newSection, setNewSection] = useState({
    heading: "",
    subheading: "",
    highlightedWord: "",
  });

  // const [newSection, setNewSection] = useState({ type: 'heading', content: '' });
  const [videoUrl, setVideoUrl] = useState('');
  const [newVideoTitle, setNewVideoTitle] = useState('');

  // View modal
  const [viewModal, setViewModal] = useState(false);
  const [viewData, setViewData] = useState(null);
  const [viewType, setViewType] = useState(''); // 'section', 'description', 'image', 'video'

  // Refs
  const imageInputRef = useRef(null);
  const descriptionEditorRef = useRef(null);
  const fileInputRef = useRef(null);

  const execCommand = (command, value = null) => {
    document.execCommand(command, false, value);
    descriptionEditorRef.current?.focus();
  };

  const handleEditorChange = () => {
    setNewDescription((prev) => ({
      ...prev,
      content: descriptionEditorRef.current?.innerHTML || "",
    }));
  };


  // Fetch about page data on mount
  useEffect(() => {
    fetchAboutData();
  }, []);

  // Fetch about data from API
  const fetchAboutData = async () => {
    setIsLoading(true);
    try {
      const response = await api.get('/api/about/admin');

      if (response.data.success) {
        const data = response.data.data;
        setSections(data.sections || []);
        setDescriptionBoxes(data.descriptionBoxes || []);
        setMedia(data.media || { images: [], videos: [] });
        setBottomMediaType(data.bottomMediaType || 'image');
      }
    } catch (error) {
      console.error('Error fetching about data:', error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: error.response?.data?.message || 'Failed to load about page data',
        confirmButtonColor: '#134698'
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Save complete about page
  const saveAboutPage = async () => {
    setIsLoading(true);
    try {
      const response = await api.post('/api/about', {
        sections,
        descriptionBoxes,
        media,
        bottomMediaType,
        isPublished: true
      });

      if (response.data.success) {
        await Swal.fire({
          icon: 'success',
          title: 'Success!',
          text: 'About page saved successfully!',
          confirmButtonColor: '#134698',
          timer: 2000
        });
      }
    } catch (error) {
      console.error('Error saving about page:', error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: error.response?.data?.message || 'Failed to save about page',
        confirmButtonColor: '#134698'
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Add new section
  const addNewSection = async () => {
    if (!newSection.heading.trim() || !newSection.subheading.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Missing Fields",
        text: "Please fill Heading and Subheading",
        confirmButtonColor: "#134698",
      });
      return;
    }
    try {
      setIsLoading(true);
      const response = await api.post("/api/about/sections", {
        type: "heading",
        content: newSection.heading,
        heading: newSection.heading,
        subheading: newSection.subheading,
        highlightedWord: newSection.highlightedWord,
      });

      if (response.data.success) {
        await Swal.fire({
          icon: 'success',
          title: 'Success!',
          text: 'Section added successfully!',
          confirmButtonColor: '#134698',
          timer: 2000
        });
        await fetchAboutData();
        setNewSection({
          heading: "",
          subheading: "",
          highlightedWord: "",
        });

        // setNewSection({ type: 'heading', content: '' });
      }
    } catch (error) {
      console.error('Error adding section:', error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: error.response?.data?.message || 'Failed to add section',
        confirmButtonColor: '#134698'
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Update section
  const updateSection = async (sectionId, field, value) => {
    try {
      await api.put(`/api/about/sections/${sectionId}`, { [field]: value });
      await fetchAboutData();
    } catch (error) {
      console.error('Error updating section:', error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: error.response?.data?.message || 'Failed to update section',
        confirmButtonColor: '#134698'
      });
    }
  };

  // Delete section
  const deleteSection = async (section) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      html: `Delete this section?<br><span class="text-red-600">This cannot be undone!</span>`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#DC2626',
      cancelButtonColor: '#6B7280',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel'
    });

    if (result.isConfirmed) {
      try {
        setIsLoading(true);
        await api.delete(`/api/about/sections/${section._id}`);
        await Swal.fire({
          icon: 'success',
          title: 'Deleted!',
          text: 'Section deleted successfully',
          confirmButtonColor: '#134698',
          timer: 2000
        });
        await fetchAboutData();
      } catch (error) {
        console.error('Error deleting section:', error);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: error.response?.data?.message || 'Failed to delete section',
          confirmButtonColor: '#134698'
        });
      } finally {
        setIsLoading(false);
      }
    }
  };

  // Toggle edit mode
  const toggleEdit = (id) => {
    setSections(sections.map(section =>
      section._id === id ? { ...section, isEditing: !section.isEditing } : section
    ));
  };

  // View section
  const handleViewSection = (section) => {
    setViewData(section);
    setViewType('section');
    setViewModal(true);
  };

  const insertHTML = (html) => {
    document.execCommand('insertHTML', false, html);
    descriptionEditorRef.current.focus();
    // Update state after inserting HTML
    setTimeout(() => {
      setNewDescription({
        ...newDescription,
        content: descriptionEditorRef.current.innerHTML
      });
    }, 0);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Check file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      Swal.fire({
        icon: 'warning',
        title: 'File Too Large',
        text: 'File size should be less than 5MB',
        confirmButtonColor: '#134698'
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = `<img src="${event.target.result}" alt="${file.name}" style="max-width: 100%; height: auto; margin: 10px 0;" />`;
      insertHTML(img);
    };
    reader.readAsDataURL(file);

    // Reset file input
    e.target.value = '';
  };

  // Add description box
  const addDescriptionBox = (type) => {
    setActiveDescriptionForm('new');
    setNewDescription({
      type: type,
      title: type === 'normal' ? 'Description' :
        type === 'mission' ? 'Mission' :
          type === 'vision' ? 'Vision' : 'Custom',
      content: ''
    });

    // Focus editor after a small delay
    setTimeout(() => {
      if (descriptionEditorRef.current) {
        descriptionEditorRef.current.focus();
      }
    }, 100);
  };

  // Edit description box
  const editDescriptionBox = (box) => {
    setActiveDescriptionForm(box._id);
    setNewDescription({
      type: box.type,
      title: box.title,
      content: box.content
    });

    // Focus editor after a small delay
    setTimeout(() => {
      if (descriptionEditorRef.current) {
        descriptionEditorRef.current.innerHTML = box.content;
        descriptionEditorRef.current.focus();
      }
    }, 100);

    window.scrollTo({ top: 400, behavior: 'smooth' });
    Swal.fire({
      icon: 'info',
      title: 'Edit Mode',
      text: 'Update the description box details',
      confirmButtonColor: '#134698',
      timer: 1500
    });
  };

  // Save description box
  const saveDescriptionBox = async () => {
    if (!newDescription.title.trim() || !newDescription.content.trim()) {
      Swal.fire({
        icon: 'warning',
        title: 'Missing Fields',
        text: 'Please fill in both title and content',
        confirmButtonColor: '#134698'
      });
      return;
    }

    try {
      setIsLoading(true);

      if (activeDescriptionForm === 'new') {
        // Add new box
        const response = await api.post('/api/about/description-boxes', newDescription);
        if (response.data.success) {
          await Swal.fire({
            icon: 'success',
            title: 'Success!',
            text: 'Description box added successfully!',
            confirmButtonColor: '#134698',
            timer: 2000
          });
        }
      } else {
        // Update existing box
        const response = await api.put(`/api/about/description-boxes/${activeDescriptionForm}`, newDescription);
        if (response.data.success) {
          await Swal.fire({
            icon: 'success',
            title: 'Success!',
            text: 'Description box updated successfully!',
            confirmButtonColor: '#134698',
            timer: 2000
          });
        }
      }

      await fetchAboutData();
      cancelDescriptionBoxEdit();
    } catch (error) {
      console.error('Error saving description box:', error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: error.response?.data?.message || 'Failed to save description box',
        confirmButtonColor: '#134698'
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Delete description box
  const deleteDescriptionBox = async (box) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      html: `Delete description box: <strong>${box.title}</strong>?<br><span class="text-red-600">This cannot be undone!</span>`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#DC2626',
      cancelButtonColor: '#6B7280',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel'
    });

    if (result.isConfirmed) {
      try {
        setIsLoading(true);
        await api.delete(`/api/about/description-boxes/${box._id}`);
        await Swal.fire({
          icon: 'success',
          title: 'Deleted!',
          text: 'Description box deleted successfully',
          confirmButtonColor: '#134698',
          timer: 2000
        });
        await fetchAboutData();
      } catch (error) {
        console.error('Error deleting description box:', error);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: error.response?.data?.message || 'Failed to delete description box',
          confirmButtonColor: '#134698'
        });
      } finally {
        setIsLoading(false);
      }
    }
  };

  // View description box
  const handleViewDescription = (box) => {
    setViewData(box);
    setViewType('description');
    setViewModal(true);
  };

  // Cancel description box edit
  const cancelDescriptionBoxEdit = () => {
    setActiveDescriptionForm(null);
    setNewDescription({
      type: 'normal',
      title: '',
      content: ''
    });
    if (descriptionEditorRef.current) {
      descriptionEditorRef.current.innerHTML = '';
    }
  };

  // Handle image upload
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (media.images.length >= 4) {
      Swal.fire({
        icon: 'warning',
        title: 'Limit Reached',
        text: 'Maximum 4 images allowed',
        confirmButtonColor: '#134698'
      });
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      Swal.fire({
        icon: 'warning',
        title: 'File Too Large',
        text: 'Image size should be less than 5MB',
        confirmButtonColor: '#134698'
      });
      return;
    }

    const formData = new FormData();
    formData.append('image', file);
    formData.append('caption', file.name);

    try {
      setIsLoading(true);
      const response = await api.post('/api/about/images', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (response.data.success) {
        await Swal.fire({
          icon: 'success',
          title: 'Success!',
          text: 'Image uploaded successfully!',
          confirmButtonColor: '#134698',
          timer: 2000
        });
        await fetchAboutData();
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: error.response?.data?.message || 'Failed to upload image',
        confirmButtonColor: '#134698'
      });
    } finally {
      setIsLoading(false);
    }

    e.target.value = '';
  };

  // Handle video add
  const handleVideoAdd = async () => {
    if (!videoUrl.trim()) {
      Swal.fire({
        icon: 'warning',
        title: 'Missing URL',
        text: 'Please enter a video URL',
        confirmButtonColor: '#134698'
      });
      return;
    }

    const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+/;
    const vimeoRegex = /^(https?:\/\/)?(www\.)?vimeo\.com\/.+/;

    if (!youtubeRegex.test(videoUrl) && !vimeoRegex.test(videoUrl)) {
      Swal.fire({
        icon: 'warning',
        title: 'Invalid URL',
        text: 'Please enter a valid YouTube or Vimeo URL',
        confirmButtonColor: '#134698'
      });
      return;
    }

    if (media.videos.length >= 4) {
      Swal.fire({
        icon: 'warning',
        title: 'Limit Reached',
        text: 'Maximum 4 videos allowed',
        confirmButtonColor: '#134698'
      });
      return;
    }

    try {
      setIsLoading(true);
      const response = await api.post('/api/about/videos', {
        url: videoUrl,
        title: newVideoTitle || 'New Video',
        platform: youtubeRegex.test(videoUrl) ? 'youtube' : 'vimeo'
      });

      if (response.data.success) {
        await Swal.fire({
          icon: 'success',
          title: 'Success!',
          text: 'Video added successfully!',
          confirmButtonColor: '#134698',
          timer: 2000
        });
        await fetchAboutData();
        setVideoUrl('');
        setNewVideoTitle('');
      }
    } catch (error) {
      console.error('Error adding video:', error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: error.response?.data?.message || 'Failed to add video',
        confirmButtonColor: '#134698'
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Remove image
  const removeImage = async (image) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      html: `Delete this image?<br><span class="text-red-600">This cannot be undone!</span>`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#DC2626',
      cancelButtonColor: '#6B7280',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel'
    });

    if (result.isConfirmed) {
      try {
        setIsLoading(true);
        await api.delete(`/api/about/images/${image._id}`);
        await Swal.fire({
          icon: 'success',
          title: 'Deleted!',
          text: 'Image deleted successfully',
          confirmButtonColor: '#134698',
          timer: 2000
        });
        await fetchAboutData();
      } catch (error) {
        console.error('Error deleting image:', error);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: error.response?.data?.message || 'Failed to delete image',
          confirmButtonColor: '#134698'
        });
      } finally {
        setIsLoading(false);
      }
    }
  };

  // Remove video
  const removeVideo = async (video) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      html: `Delete video: <strong>${video.title}</strong>?<br><span class="text-red-600">This cannot be undone!</span>`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#DC2626',
      cancelButtonColor: '#6B7280',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel'
    });

    if (result.isConfirmed) {
      try {
        setIsLoading(true);
        await api.delete(`/api/about/videos/${video._id}`);
        await Swal.fire({
          icon: 'success',
          title: 'Deleted!',
          text: 'Video deleted successfully',
          confirmButtonColor: '#134698',
          timer: 2000
        });
        await fetchAboutData();
      } catch (error) {
        console.error('Error deleting video:', error);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: error.response?.data?.message || 'Failed to delete video',
          confirmButtonColor: '#134698'
        });
      } finally {
        setIsLoading(false);
      }
    }
  };

  // View image
  const handleViewImage = (image) => {
    setViewData(image);
    setViewType('image');
    setViewModal(true);
  };

  // View video
  const handleViewVideo = (video) => {
    setViewData(video);
    setViewType('video');
    setViewModal(true);
  };

  // Clear all data
  const clearAllData = async () => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      html: 'Clear ALL about page data?<br><span class="text-red-600 font-bold">This cannot be undone!</span>',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#DC2626',
      cancelButtonColor: '#6B7280',
      confirmButtonText: 'Yes, clear everything!',
      cancelButtonText: 'Cancel'
    });

    if (result.isConfirmed) {
      try {
        setIsLoading(true);
        await api.delete('/api/about/clear');
        await Swal.fire({
          icon: 'success',
          title: 'Cleared!',
          text: 'All data cleared successfully',
          confirmButtonColor: '#134698',
          timer: 2000
        });
        await fetchAboutData();
      } catch (error) {
        console.error('Error clearing data:', error);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: error.response?.data?.message || 'Failed to clear data',
          confirmButtonColor: '#134698'
        });
      } finally {
        setIsLoading(false);
      }
    }
  };

  // Get icon for section type
  const getSectionIcon = (type) => {
    switch (type) {
      case 'heading': return <Heading className="w-5 h-5 text-blue-600" />;
      case 'subheading': return <Type className="w-5 h-5 text-green-600" />;
      case 'description': return <FileText className="w-5 h-5 text-purple-600" />;
      case 'highlight': return <AlertCircle className="w-5 h-5 text-yellow-600" />;
      default: return <FileText className="w-5 h-5 text-gray-600" />;
    }
  };

  // Get icon for description box type
  const getDescriptionBoxIcon = (type) => {
    switch (type) {
      case 'normal': return <FileText className="w-5 h-5 text-blue-600" />;
      case 'mission': return <Target className="w-5 h-5 text-green-600" />;
      case 'vision': return <EyeIcon className="w-5 h-5 text-purple-600" />;
      default: return <Globe className="w-5 h-5 text-gray-600" />;
    }
  };

  // Get color for description box type
  const getDescriptionBoxColor = (type) => {
    switch (type) {
      case 'normal': return 'bg-blue-50 border-blue-200 text-blue-800';
      case 'mission': return 'bg-green-50 border-green-200 text-green-800';
      case 'vision': return 'bg-purple-50 border-purple-200 text-purple-800';
      default: return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  // Get title for description box type
  const getDescriptionBoxTitle = (type) => {
    switch (type) {
      case 'normal': return 'Description';
      case 'mission': return 'Mission';
      case 'vision': return 'Vision';
      default: return 'Custom';
    }
  };

  return (
    <div className="bg-white shadow-md mt-6 p-6">
      <div className="w-full">
        {/* Header */}
        <PageHeader
          title="ABOUT PAGE MANAGEMENT"
          description="Manage your company's about page content"
        >
          <div className="flex gap-3">
            <button
              onClick={saveAboutPage}
              disabled={isLoading}
              className="px-6 py-3 bg-green-600 text-white font-bold transition-all shadow-lg hover:shadow-xl flex items-center gap-2 uppercase tracking-wider text-sm disabled:opacity-50"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <Save className="w-4 h-4" />
              )}
              Save All
            </button>
            <button
              onClick={clearAllData}
              className="px-6 py-3 bg-red-600 text-white font-bold transition-all shadow-lg hover:shadow-xl flex items-center gap-2 uppercase tracking-wider text-sm"
            >
              <Trash2 className="w-4 h-4" />
              Clear All
            </button>
          </div>
        </PageHeader>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Content Sections */}
          <div className="lg:col-span-2 space-y-6">
            {/* Add New Section */}
            <div className="bg-white border-2 border-gray-200 p-3 shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-blue-50">
                  <Plus className="w-4 h-4 text-blue-600" />
                </div>
                <h2 className="text-lg font-semibold text-gray-900">Add New Section</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                {/* Heading */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Heading <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={newSection.heading}
                    onChange={(e) => setNewSection({ ...newSection, heading: e.target.value })}
                    placeholder="Enter heading..."
                    className="w-full px-4 py-3 border-2 border-gray-300 focus:outline-none focus:border-[#134698] shadow-md"
                  />
                </div>

                {/* Subheading */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subheading <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={newSection.subheading}
                    onChange={(e) => setNewSection({ ...newSection, subheading: e.target.value })}
                    placeholder="Enter subheading..."
                    className="w-full px-4 py-3 border-2 border-gray-300 focus:outline-none focus:border-[#134698] shadow-md"
                  />
                </div>

                {/* Highlighted Word */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Highlighted Word
                  </label>
                  <input
                    type="text"
                    value={newSection.highlightedWord}
                    onChange={(e) => setNewSection({ ...newSection, highlightedWord: e.target.value })}
                    placeholder="Enter highlighted word..."
                    className="w-full px-4 py-3 border-2 border-gray-300 focus:outline-none focus:border-[#134698] shadow-md"
                  />
                </div>
              </div>

              <div className="flex justify-end mt-4">
                <button
                  onClick={addNewSection}
                  disabled={
                    !newSection.heading.trim() ||
                    !newSection.subheading.trim() ||
                    isLoading
                  }
                  className="px-6 py-3 bg-[#9E2A3A] text-white font-bold transition-all shadow-lg hover:shadow-xl flex items-center gap-2 uppercase tracking-wider text-sm disabled:opacity-50"
                >
                  {isLoading ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <Plus className="w-4 h-4" />
                  )}
                  Add Section
                </button>
              </div>
            </div>

            {/* Content Sections List */}
            <div className="bg-white border-2 border-gray-200 overflow-hidden shadow-lg">
              <div className="px-6 py-4 border-b bg-[#1e3a8a]">
                <h2 className="text-lg font-semibold text-white">Content Sections</h2>
                <p className="text-sm text-blue-100 mt-0.5">
                  {sections.length} sections
                </p>
              </div>

              <div className="bg-white">
                {isLoading ? (
                  <div className="flex items-center justify-center py-20">
                    <div className="w-12 h-12 border-4 border-[#134698] border-t-transparent rounded-full animate-spin"></div>
                  </div>
                ) : sections.length === 0 ? (
                  <div className="text-center py-12">
                    <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No sections yet</h3>
                    <p className="text-gray-600">Add your first section using the form above</p>
                  </div>
                ) : (
                  <div className="divide-y divide-gray-200">
                    {sections.map((section) => (
                      <div key={section._id} className="p-6 hover:bg-gray-50 transition-colors">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            {getSectionIcon(section.type)}
                            <span className="inline-flex items-center px-3 py-1 text-xs font-semibold bg-gray-100 text-gray-800">
                              {section.type}
                            </span>
                          </div>

                          <div className="flex space-x-2">
                            <button
                              onClick={() => handleViewSection(section)}
                              className="p-2 text-blue-600 hover:bg-blue-50 transition-colors"
                              title="View"
                            >
                              <EyeIcon className="w-5 h-5" />
                            </button>
                            <button
                              onClick={() => toggleEdit(section._id)}
                              className="p-2 text-green-600 hover:bg-green-50 transition-colors"
                              title="Edit"
                            >
                              {section.isEditing ? <Check className="w-5 h-5" /> : <Edit className="w-5 h-5" />}
                            </button>
                            <button
                              onClick={() => deleteSection(section)}
                              className="p-2 text-red-600 hover:bg-red-50 transition-colors"
                              title="Delete"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                        </div>

                        {section.isEditing ? (
                          <div className="space-y-4">
                            {section.type === 'highlight' ? (
                              <>
                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Title
                                  </label>
                                  <input
                                    type="text"
                                    value={section.title || ''}
                                    onChange={(e) => updateSection(section._id, 'title', e.target.value)}
                                    className="w-full px-4 py-2 border-2 border-gray-300 focus:outline-none focus:border-[#134698] shadow-lg"
                                  />
                                </div>
                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Content
                                  </label>
                                  <textarea
                                    value={section.content}
                                    onChange={(e) => updateSection(section._id, 'content', e.target.value)}
                                    rows="3"
                                    className="w-full px-4 py-2 border-2 border-gray-300 focus:outline-none focus:border-[#134698] shadow-lg"
                                  />
                                </div>
                              </>
                            ) : section.type === 'heading' ? (
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-1">Heading</label>
                                  <input
                                    type="text"
                                    value={section.heading || ''}
                                    onChange={(e) => updateSection(section._id, 'heading', e.target.value)}
                                    className="w-full px-4 py-2 border-2 border-gray-300 focus:outline-none focus:border-[#134698] shadow-lg"
                                  />
                                </div>
                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-1">Subheading</label>
                                  <input
                                    type="text"
                                    value={section.subheading || ''}
                                    onChange={(e) => updateSection(section._id, 'subheading', e.target.value)}
                                    className="w-full px-4 py-2 border-2 border-gray-300 focus:outline-none focus:border-[#134698] shadow-lg"
                                  />
                                </div>
                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-1">Highlighted</label>
                                  <input
                                    type="text"
                                    value={section.highlightedWord || ''}
                                    onChange={(e) => updateSection(section._id, 'highlightedWord', e.target.value)}
                                    className="w-full px-4 py-2 border-2 border-gray-300 focus:outline-none focus:border-[#134698] shadow-lg"
                                  />
                                </div>
                              </div>
                            ) : (
                              <textarea
                                value={section.content}
                                onChange={(e) => updateSection(section._id, 'content', e.target.value)}
                                rows={section.type === 'description' ? 4 : 2}
                                className="w-full px-4 py-3 border-2 border-gray-300 focus:outline-none focus:border-[#134698] shadow-lg"
                              />
                            )}
                          </div>
                        ) : (
                          <div>
                            {section.type === 'heading' && (
                              <div className="space-y-1">
                                <h2 className="text-2xl font-bold text-gray-900">{section.heading || section.content}</h2>
                                {section.subheading && (
                                  <p className="text-lg text-gray-600 font-medium">{section.subheading}</p>
                                )}
                                {section.highlightedWord && (
                                  <p className="text-sm text-[#DE802B] font-bold">
                                    Highlight: <span className="underline decoration-[#134698]/30">{section.highlightedWord}</span>
                                  </p>
                                )}
                              </div>
                            )}
                            {section.type === 'subheading' && (
                              <h3 className="text-xl text-gray-700 font-medium">{section.content}</h3>
                            )}
                            {section.type === 'description' && (
                              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{section.content}</p>
                            )}
                            {section.type === 'highlight' && (
                              <div className="bg-blue-50 border-2 border-blue-200 p-4">
                                <h4 className="text-lg font-bold text-blue-900 mb-2">{section.title}</h4>
                                <p className="text-blue-800 whitespace-pre-wrap">{section.content}</p>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Description Boxes */}
            <div className="bg-white border-2 border-gray-200 overflow-hidden shadow-lg">
              <div className="px-6 py-4 border-b bg-[#1e3a8a]">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-semibold text-white">Description Boxes</h2>
                    <p className="text-sm text-blue-100 mt-0.5">
                      {descriptionBoxes.length} boxes
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => addDescriptionBox('normal')}
                      className="px-3 py-2 bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 shadow-lg transition-all flex items-center gap-1"
                    >
                      <Plus className="w-4 h-4" />
                      Description
                    </button>
                    <button
                      onClick={() => addDescriptionBox('mission')}
                      className="px-3 py-2 bg-green-600 text-white text-sm font-bold hover:bg-green-700 shadow-lg transition-all flex items-center gap-1"
                    >
                      <Plus className="w-4 h-4" />
                      Mission
                    </button>
                    <button
                      onClick={() => addDescriptionBox('vision')}
                      className="px-3 py-2 bg-purple-600 text-white text-sm font-bold hover:bg-purple-700 shadow-lg transition-all flex items-center gap-1"
                    >
                      <Plus className="w-4 h-4" />
                      Vision
                    </button>
                  </div>
                </div>
              </div>

              {/* Add/Edit Form */}
              {activeDescriptionForm && (
                <div className="p-6 bg-gray-50 border-b-2 border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    {activeDescriptionForm === 'new' ? 'Add New Description Box' : 'Edit Description Box'}
                  </h3>
                  <div className="space-y-4">
                    {/* Title Input */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Title <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={newDescription.title}
                        onChange={(e) => setNewDescription({ ...newDescription, title: e.target.value })}
                        className="w-full px-4 py-2 border-2 border-gray-300 focus:outline-none focus:border-[#134698] shadow-lg mb-4"
                        placeholder="Enter box title..."
                      />
                    </div>

                    {/* TEXT EDITOR (AddBlogs Style) */}
                    <div>
                      {/* TOOLBAR */}
                      <div className="border-2 border-gray-300 bg-gray-50 p-2 flex flex-wrap gap-1 shadow-lg">
                        <button
                          type="button"
                          onClick={() => execCommand("bold")}
                          className="px-3 py-1 border-2 border-gray-300 bg-white hover:bg-gray-100 font-bold shadow-lg"
                          title="Bold"
                        >
                          B
                        </button>

                        <button
                          type="button"
                          onClick={() => execCommand("italic")}
                          className="px-3 py-1 border-2 border-gray-300 bg-white hover:bg-gray-100 italic shadow-lg"
                          title="Italic"
                        >
                          I
                        </button>

                        <button
                          type="button"
                          onClick={() => execCommand("underline")}
                          className="px-3 py-1 border-2 border-gray-300 bg-white hover:bg-gray-100 underline shadow-lg"
                          title="Underline"
                        >
                          U
                        </button>

                        <div className="w-px bg-gray-300 mx-1"></div>

                        <button
                          type="button"
                          onClick={() => execCommand("justifyLeft")}
                          className="px-3 py-1 border-2 border-gray-300 bg-white hover:bg-gray-100 shadow-lg"
                          title="Align Left"
                        >
                          ≡
                        </button>

                        <button
                          type="button"
                          onClick={() => execCommand("justifyCenter")}
                          className="px-3 py-1 border-2 border-gray-300 bg-white hover:bg-gray-100 shadow-lg"
                          title="Align Center"
                        >
                          ≡
                        </button>

                        <button
                          type="button"
                          onClick={() => execCommand("justifyRight")}
                          className="px-3 py-1 border-2 border-gray-300 bg-white hover:bg-gray-100 shadow-lg"
                          title="Align Right"
                        >
                          ≡
                        </button>

                        <div className="w-px bg-gray-300 mx-1"></div>

                        <button
                          type="button"
                          onClick={() => execCommand("insertUnorderedList")}
                          className="px-3 py-1 border-2 border-gray-300 bg-white hover:bg-gray-100 shadow-lg"
                          title="Bullet List"
                        >
                          • List
                        </button>

                        <button
                          type="button"
                          onClick={() => execCommand("insertOrderedList")}
                          className="px-3 py-1 border-2 border-gray-300 bg-white hover:bg-gray-100 shadow-lg"
                          title="Numbered List"
                        >
                          1. List
                        </button>

                        <div className="w-px bg-gray-300 mx-1"></div>

                        <select
                          onChange={(e) => execCommand("formatBlock", e.target.value)}
                          className="px-2 py-1 border-2 border-gray-300 bg-white hover:bg-gray-100 shadow-lg"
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
                          className="px-3 py-1 border-2 border-gray-300 bg-white hover:bg-gray-100 shadow-lg"
                          title="Insert Link"
                        >
                          🔗
                        </button>
                      </div>

                      {/* EDITOR */}
                      <div
                        ref={descriptionEditorRef}
                        contentEditable
                        onInput={handleEditorChange}
                        className="min-h-[250px] p-4 border-2 border-t-0 border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#134698] shadow-lg"
                        style={{ whiteSpace: "pre-wrap" }}
                        placeholder="Start typing your description here..."
                      ></div>
                    </div>

                    <div className="text-xs text-gray-500 mt-2">
                      <p>• Use toolbar for formatting (bold, italic, lists, alignment)</p>
                      <p>• You can paste content directly from other sources</p>
                      <p>• Maximum 5000 characters recommended</p>
                    </div>

                    <div className="flex justify-end space-x-3">
                      <button
                        onClick={cancelDescriptionBoxEdit}
                        className="px-6 py-3 bg-gray-500 text-white font-bold transition-all shadow-lg hover:shadow-xl uppercase tracking-wider text-sm"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={saveDescriptionBox}
                        disabled={isLoading || !newDescription.title.trim() || !newDescription.content.trim()}
                        className="px-6 py-3 bg-[#9E2A3A] text-white font-bold transition-all shadow-lg hover:shadow-xl flex items-center gap-2 uppercase tracking-wider text-sm disabled:opacity-50"
                      >
                        {isLoading ? (
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                          <Save className="w-4 h-4" />
                        )}
                        Save Description
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div className="bg-white">
                {descriptionBoxes.length === 0 ? (
                  <div className="text-center py-12">
                    <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No description boxes yet</h3>
                    <p className="text-gray-600 mb-4">Add your first description box using the buttons above</p>
                    <div className="flex justify-center space-x-3">
                      <button
                        onClick={() => addDescriptionBox('normal')}
                        className="px-4 py-2 bg-blue-600 text-white text-sm font-bold hover:bg-blue-700 shadow-lg transition-all flex items-center gap-1"
                      >
                        <Plus className="w-4 h-4" />
                        Add Description
                      </button>
                      <button
                        onClick={() => addDescriptionBox('mission')}
                        className="px-4 py-2 bg-green-600 text-white text-sm font-bold hover:bg-green-700 shadow-lg transition-all flex items-center gap-1"
                      >
                        <Plus className="w-4 h-4" />
                        Add Mission
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="divide-y divide-gray-200">
                    {descriptionBoxes.map((box) => (
                      <div key={box._id} className={`p-6 ${getDescriptionBoxColor(box.type)}`}>
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            {getDescriptionBoxIcon(box.type)}
                            <div>
                              <h3 className="font-bold text-lg">{box.title}</h3>
                              <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium bg-white">
                                {getDescriptionBoxTitle(box.type)}
                              </span>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <button
                              onClick={() => handleViewDescription(box)}
                              className="p-1.5 text-blue-600 hover:bg-blue-50"
                              title="View"
                            >
                              <EyeIcon className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => editDescriptionBox(box)}
                              className="p-1.5 text-green-600 hover:bg-green-50"
                              title="Edit"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => deleteDescriptionBox(box)}
                              className="p-1.5 text-red-600 hover:bg-red-50"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        <div className="mt-4">
                          <div
                            className="prose max-w-none text-sm leading-relaxed"
                            dangerouslySetInnerHTML={{ __html: box.content }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Media */}
          <div className="space-y-6">
            {/* Images */}
            <div className="bg-white border-2 border-gray-200 p-6 shadow-lg">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-green-600" />
                  <h2 className="text-lg font-semibold text-gray-900">Images</h2>
                </div>
                <span className="text-sm text-gray-600 font-bold">
                  {media.images.length}/4
                </span>
              </div>

              <div className="space-y-4">
                {media.images.length < 4 && (
                  <div className="border-2 border-dashed border-gray-300 p-4 text-center hover:border-green-400 transition-colors">
                    <input
                      ref={imageInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    <button
                      onClick={() => imageInputRef.current?.click()}
                      className="w-full flex flex-col items-center justify-center p-4"
                    >
                      <Upload className="w-6 h-6 text-gray-400 mb-2" />
                      <span className="text-sm font-bold text-gray-700">Upload Image</span>
                      <span className="text-xs text-gray-500 mt-1">JPG, PNG, WebP (Max 5MB)</span>
                    </button>
                  </div>
                )}

                <div className="space-y-3">
                  {media.images.map((image) => (
                    <div key={image._id} className="relative group border-2 border-gray-300 overflow-hidden">
                      <img
                        src={`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}${image.url}`}
                        alt={image.caption}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                        <button
                          onClick={() => handleViewImage(image)}
                          className="p-2 bg-blue-600 text-white shadow-lg"
                          title="View"
                        >
                          <EyeIcon className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => removeImage(image)}
                          className="p-2 bg-red-600 text-white shadow-lg"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Videos */}
            <div className="bg-white border-2 border-gray-200 p-6 shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Video className="w-5 h-5 text-red-600" />
                  <h2 className="text-lg font-semibold text-gray-900">Videos</h2>
                </div>
                <span className="text-sm text-gray-600 font-bold">
                  {media.videos.length}/4
                </span>
              </div>

              <div className="space-y-4">
                {media.videos.length < 4 && (
                  <div className="border-2 border-gray-300 p-4 shadow-lg">
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Video URL (YouTube/Vimeo) <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={videoUrl}
                          onChange={(e) => setVideoUrl(e.target.value)}
                          placeholder="https://www.youtube.com/watch?v=..."
                          className="w-full px-3 py-2 border-2 border-gray-300 focus:outline-none focus:border-[#134698] text-sm shadow-lg"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Video Title
                        </label>
                        <input
                          type="text"
                          value={newVideoTitle}
                          onChange={(e) => setNewVideoTitle(e.target.value)}
                          placeholder="Enter video title..."
                          className="w-full px-3 py-2 border-2 border-gray-300 focus:outline-none focus:border-[#134698] text-sm shadow-lg"
                        />
                      </div>
                      <button
                        onClick={handleVideoAdd}
                        disabled={!videoUrl.trim() || isLoading}
                        className="w-full flex items-center justify-center px-4 py-2 bg-red-600 text-white text-sm font-bold hover:bg-red-700 disabled:opacity-50 shadow-lg"
                      >
                        <Youtube className="w-4 h-4 mr-2" />
                        Add Video
                      </button>
                    </div>
                  </div>
                )}

                <div className="space-y-3">
                  {media.videos.map((video) => (
                    <div key={video._id} className="relative group border-2 border-gray-300">
                      <div className="aspect-video bg-gray-900">
                        <iframe
                          src={video.url}
                          title={video.title}
                          className="w-full h-full"
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                      <div className="p-2 bg-gray-50 border-t-2 border-gray-300 flex items-center justify-between">
                        <span className="text-xs font-medium text-gray-700 truncate flex-1">
                          {video.title}
                        </span>
                        <div className="flex gap-2 ml-2">
                          <button
                            onClick={() => handleViewVideo(video)}
                            className="p-1 text-blue-600 hover:bg-blue-50"
                            title="View"
                          >
                            <EyeIcon className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => removeVideo(video)}
                            className="p-1 text-red-600 hover:bg-red-50"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Media Type Toggle */}
            <div className="bg-white border-2 border-gray-200 p-6 shadow-lg">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-purple-50">
                  <Globe className="w-4 h-4 text-purple-600" />
                </div>
                <h2 className="text-lg font-semibold text-gray-900">Bottom Media Display</h2>
              </div>
              <p className="text-sm text-gray-600 mb-4">Choose what to display in the bottom two slots of the About section.</p>
              <div className="flex gap-4">
                <button
                  onClick={() => setBottomMediaType('image')}
                  className={`flex-1 py-3 px-4 border-2 transition-all flex items-center justify-center gap-2 font-bold ${bottomMediaType === 'image'
                    ? 'border-[#134698] bg-[#134698] text-white'
                    : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                >
                  <ImageIcon className="w-5 h-5" />
                  DISPLAY IMAGES
                </button>
                <button
                  onClick={() => setBottomMediaType('video')}
                  className={`flex-1 py-3 px-4 border-2 transition-all flex items-center justify-center gap-2 font-bold ${bottomMediaType === 'video'
                    ? 'border-[#134698] bg-[#134698] text-white'
                    : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                >
                  <Video className="w-5 h-5" />
                  DISPLAY VIDEOS
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* View Modal */}
      {viewModal && viewData && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4 animate-fade-in" onClick={() => setViewModal(false)}>
          <div className="bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl animate-slide-up" onClick={(e) => e.stopPropagation()}>
            <div className="bg-[#1e3a8a] text-white px-6 py-4 flex items-center justify-between sticky top-0 z-10">
              <h3 className="text-xl font-bold">
                {viewType === 'section' && 'View Section Details'}
                {viewType === 'description' && 'View Description Box'}
                {viewType === 'image' && 'View Image'}
                {viewType === 'video' && 'View Video'}
              </h3>
              <button onClick={() => setViewModal(false)} className="text-white hover:text-gray-200">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Section View */}
              {viewType === 'section' && (
                <>
                  <div className="border-2 border-gray-200 p-4">
                    <p className="text-sm font-semibold text-gray-500 mb-1">SECTION TYPE</p>
                    <div className="flex items-center gap-2">
                      {getSectionIcon(viewData.type)}
                      <span className="text-lg font-bold text-gray-900 uppercase">{viewData.type}</span>
                    </div>
                  </div>

                  {viewData.type === 'highlight' && (
                    <div className="border-2 border-gray-200 p-4">
                      <p className="text-sm font-semibold text-gray-500 mb-1">TITLE</p>
                      <p className="text-xl font-bold text-gray-900">{viewData.title}</p>
                    </div>
                  )}

                  <div className="border-2 border-gray-200 p-4">
                    <p className="text-sm font-semibold text-gray-500 mb-2">CONTENT</p>
                    <div>
                      {viewData.type === 'heading' && (
                        <h2 className="text-2xl font-bold text-gray-900">{viewData.content}</h2>
                      )}
                      {viewData.type === 'subheading' && (
                        <h3 className="text-xl text-gray-700 font-medium">{viewData.content}</h3>
                      )}
                      {(viewData.type === 'description' || viewData.type === 'highlight') && (
                        <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{viewData.content}</p>
                      )}
                    </div>
                  </div>
                </>
              )}

              {/* Description Box View */}
              {viewType === 'description' && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="border-2 border-gray-200 p-4">
                      <p className="text-sm font-semibold text-gray-500 mb-1">TYPE</p>
                      <div className="flex items-center gap-2">
                        {getDescriptionBoxIcon(viewData.type)}
                        <span className="text-lg font-bold text-gray-900">{getDescriptionBoxTitle(viewData.type)}</span>
                      </div>
                    </div>

                    <div className="border-2 border-gray-200 p-4">
                      <p className="text-sm font-semibold text-gray-500 mb-1">TITLE</p>
                      <p className="text-xl font-bold text-gray-900">{viewData.title}</p>
                    </div>
                  </div>

                  <div className="border-2 border-gray-200 p-4">
                    <p className="text-sm font-semibold text-gray-500 mb-2">CONTENT</p>
                    <div
                      className="prose max-w-none text-gray-700 leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: viewData.content }}
                    />
                  </div>
                </>
              )}

              {/* Image View */}
              {viewType === 'image' && (
                <>
                  <div className="border-2 border-gray-300 p-4">
                    <h4 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <ImageIcon className="w-5 h-5" />
                      Image Preview
                    </h4>
                    <img
                      src={`http://localhost:5000${viewData.url}`}
                      alt={viewData.caption}
                      className="w-full h-auto object-contain border-2 border-gray-300"
                    />
                  </div>

                  <div className="border-2 border-gray-200 p-4">
                    <p className="text-sm font-semibold text-gray-500 mb-1">CAPTION</p>
                    <p className="text-lg text-gray-900">{viewData.caption}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="border-2 border-gray-200 p-4">
                      <p className="text-sm font-semibold text-gray-500 mb-1">FILE NAME</p>
                      <p className="text-sm text-gray-900">{viewData.fileName}</p>
                    </div>
                    <div className="border-2 border-gray-200 p-4">
                      <p className="text-sm font-semibold text-gray-500 mb-1">FILE SIZE</p>
                      <p className="text-sm text-gray-900">{(viewData.fileSize / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                  </div>
                </>
              )}

              {/* Video View */}
              {viewType === 'video' && (
                <>
                  <div className="border-2 border-gray-300 p-4 bg-gray-900">
                    <div className="aspect-video">
                      <iframe
                        src={viewData.url}
                        title={viewData.title}
                        className="w-full h-full"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="border-2 border-gray-200 p-4">
                      <p className="text-sm font-semibold text-gray-500 mb-1">TITLE</p>
                      <p className="text-xl font-bold text-gray-900">{viewData.title}</p>
                    </div>

                    <div className="border-2 border-gray-200 p-4">
                      <p className="text-sm font-semibold text-gray-500 mb-1">PLATFORM</p>
                      <span className="inline-flex items-center px-3 py-1 bg-red-100 text-red-800 text-sm font-bold">
                        {viewData.platform === 'youtube' ? 'YouTube' : 'Vimeo'}
                      </span>
                    </div>
                  </div>

                  <div className="border-2 border-gray-200 p-4">
                    <p className="text-sm font-semibold text-gray-500 mb-1">VIDEO URL</p>
                    <a
                      href={viewData.originalUrl || viewData.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline flex items-center gap-2"
                    >
                      {viewData.originalUrl || viewData.url}
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-up {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .prose {
          color: inherit;
        }
        .prose p {
          margin-top: 0.5em;
          margin-bottom: 0.5em;
        }
        .prose ul, .prose ol {
          margin-top: 0.5em;
          margin-bottom: 0.5em;
          padding-left: 1.5em;
        }
        .prose li {
          margin-top: 0.25em;
          margin-bottom: 0.25em;
        }
        .prose strong {
          font-weight: bold;
        }
        .prose em {
          font-style: italic;
        }
        .prose u {
          text-decoration: underline;
        }
        .prose a {
          color: #2563eb;
          text-decoration: underline;
        }
        .prose a:hover {
          color: #1d4ed8;
        }
        .prose img {
          max-width: 100%;
          height: auto;
          margin: 0.5em 0;
        }
        [contenteditable]:empty:before {
          content: attr(placeholder);
          color: #9ca3af;
          pointer-events: none;
          display: block;
        }
      `}</style>
    </div>
  );
};

export default About;