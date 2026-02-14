import { useState, useEffect, useRef } from "react";
import { List } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import api from "../../lib/api";
import PageHeader from "../../components/PageHeader";


const AddBlogs = () => {
  const navigate = useNavigate();
  const editorRef = useRef(null);

  const [blogData, setBlogData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    category: "",
    author: "Design House Team",
    readTime: "5 min read",
    tags: [],
    status: "draft",
    featured: false,
    metaTitle: "",
    metaDescription: "",
  });

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [editId, setEditId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [tagInput, setTagInput] = useState("");

  // ================= INPUT HANDLER =================
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setBlogData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Auto-generate slug from title
    if (name === "title" && !editId) {
      const slug = value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      setBlogData((prev) => ({ ...prev, slug }));
    }
  };

  // ================= IMAGE HANDLER =================
  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  // ================= TAG HANDLER =================
  const handleAddTag = () => {
    if (tagInput.trim() && !blogData.tags.includes(tagInput.trim())) {
      setBlogData((prev) => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()],
      }));
      setTagInput("");
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setBlogData((prev) => ({
      ...prev,
      tags: prev.tags.filter((tag) => tag !== tagToRemove),
    }));
  };

  // ================= TEXT EDITOR COMMANDS =================
  const execCommand = (command, value = null) => {
    document.execCommand(command, false, value);
    editorRef.current?.focus();
  };

  const handleEditorInput = () => {
    setBlogData((prev) => ({
      ...prev,
      content: editorRef.current?.innerHTML || "",
    }));
  };

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!blogData.title.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Missing Field",
        text: "Please enter a blog title",
        confirmButtonColor: "#134698",
      });
      return;
    }

    if (!blogData.excerpt.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Missing Field",
        text: "Please enter a blog excerpt",
        confirmButtonColor: "#134698",
      });
      return;
    }

    if (!blogData.content.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Missing Field",
        text: "Please enter blog content",
        confirmButtonColor: "#134698",
      });
      return;
    }

    if (!blogData.category.trim()) {
      Swal.fire({
        icon: "warning",
        title: "Missing Field",
        text: "Please select a category",
        confirmButtonColor: "#134698",
      });
      return;
    }

    if (!imageFile && !editId) {
      Swal.fire({
        icon: "warning",
        title: "Missing Field",
        text: "Please upload a blog image",
        confirmButtonColor: "#134698",
      });
      return;
    }

    try {
      setIsLoading(true);

      const formData = new FormData();
      formData.append("title", blogData.title);
      formData.append("slug", blogData.slug);
      formData.append("excerpt", blogData.excerpt);
      formData.append("content", blogData.content);
      formData.append("category", blogData.category);
      formData.append("author", blogData.author);
      formData.append("readTime", blogData.readTime);
      formData.append("tags", JSON.stringify(blogData.tags));
      formData.append("status", blogData.status);
      formData.append("featured", blogData.featured);
      formData.append("metaTitle", blogData.metaTitle);
      formData.append("metaDescription", blogData.metaDescription);

      if (imageFile) {
        formData.append("image", imageFile);
      }

      let response;
      if (editId) {
        response = await api.patch(`/api/blogs/${editId}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        response = await api.post("/api/blogs", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      if (response.data.success) {
        await Swal.fire({
          icon: "success",
          title: "Success!",
          text: editId ? "Blog updated successfully" : "Blog created successfully",
          confirmButtonColor: "#134698",
          timer: 2000,
        });

        // Reset form
        setBlogData({
          title: "",
          slug: "",
          excerpt: "",
          content: "",
          category: "",
          author: "Design House Team",
          readTime: "5 min read",
          tags: [],
          status: "draft",
          featured: false,
          metaTitle: "",
          metaDescription: "",
        });

        setImageFile(null);
        setImagePreview(null);
        if (editorRef.current) {
          editorRef.current.innerHTML = "";
        }
        setEditId(null);

        navigate("/blogs-list");
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.response?.data?.message || "Failed to save blog",
        confirmButtonColor: "#134698",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // ================= EDIT MODE =================
  useEffect(() => {
    const editBlog = JSON.parse(localStorage.getItem("editBlog"));

    if (editBlog) {
      setBlogData({
        title: editBlog.title || "",
        slug: editBlog.slug || "",
        excerpt: editBlog.excerpt || "",
        content: editBlog.content || "",
        category: editBlog.category || "",
        author: editBlog.author || "Design House Team",
        readTime: editBlog.readTime || "5 min read",
        tags: editBlog.tags || [],
        status: editBlog.status || "draft",
        featured: editBlog.featured || false,
        metaTitle: editBlog.metaTitle || "",
        metaDescription: editBlog.metaDescription || "",
      });

      setEditId(editBlog._id);
      setImagePreview(editBlog.image);

      if (editorRef.current && editBlog.content) {
        editorRef.current.innerHTML = editBlog.content;
      }

      localStorage.removeItem("editBlog");
    }
  }, []);

  return (
    <div className="bg-white shadow-md p-6 mt-6 min-h-screen">
      <div className="w-full text-center">
        {/* HEADER */}
        <PageHeader
          title={editId ? "UPDATE BLOG" : "ADD BLOG"}
          description="Manage your blog details"
          buttonText="Blogs List"
          buttonIcon={List}
          buttonPath="/blogs-list"
        />

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-sm shadow-sm border-2 border-gray-200 p-6 md:p-8 space-y-6"
        >
          {/* ROW 1: TITLE, SLUG, CATEGORY */}
          <div className="grid md:grid-cols-3 gap-5">
            {/* BLOG TITLE */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Blog Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="title"
                value={blogData.title}
                onChange={handleInputChange}
                placeholder="Enter blog title"
                className="w-full px-4 py-3 border-2 border-gray-300 focus:outline-none focus:border-[#134698] transition-colors shadow-lg"
                required
              />
            </div>

            {/* SLUG */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Slug <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="slug"
                value={blogData.slug}
                onChange={handleInputChange}
                placeholder="blog-title-slug"
                className="w-full px-4 py-3 border-2 border-gray-300 focus:outline-none focus:border-[#134698] transition-colors shadow-lg"
                required
              />
            </div>

            {/* CATEGORY */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="category"
                value={blogData.category}
                onChange={handleInputChange}
                placeholder="e.g., Retail Design"
                className="w-full px-4 py-3 border-2 border-gray-300 focus:outline-none focus:border-[#134698] transition-colors shadow-lg"
                required
              />
            </div>
          </div>

          {/* ROW 2: EXCERPT */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Blog Excerpt <span className="text-red-500">*</span>
            </label>
            <textarea
              name="excerpt"
              value={blogData.excerpt}
              onChange={handleInputChange}
              placeholder="Short description (max 500 characters)"
              rows="3"
              maxLength="500"
              className="w-full px-4 py-3 border-2 border-gray-300 focus:outline-none focus:border-[#134698] transition-colors shadow-lg resize-none"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              {blogData.excerpt.length}/500 characters
            </p>
          </div>

          {/* ROW 3: AUTHOR, READ TIME, TAGS */}
          <div className="grid md:grid-cols-3 gap-5">
            {/* AUTHOR */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Author
              </label>
              <input
                type="text"
                name="author"
                value={blogData.author}
                onChange={handleInputChange}
                placeholder="Author name"
                className="w-full px-4 py-3 border-2 border-gray-300 focus:outline-none focus:border-[#134698] transition-colors shadow-lg"
              />
            </div>

            {/* READ TIME */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Read Time
              </label>
              <input
                type="text"
                name="readTime"
                value={blogData.readTime}
                onChange={handleInputChange}
                placeholder="e.g., 5 min read"
                className="w-full px-4 py-3 border-2 border-gray-300 focus:outline-none focus:border-[#134698] transition-colors shadow-lg"
              />
            </div>

            {/* TAGS INPUT */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tags
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddTag();
                    }
                  }}
                  placeholder="Add tag and press Enter"
                  className="flex-1 px-4 py-3 border-2 border-gray-300 focus:outline-none focus:border-[#134698] transition-colors shadow-lg"
                />
                <button
                  type="button"
                  onClick={handleAddTag}
                  className="px-4 py-3 bg-[#134698] text-white font-semibold shadow-lg hover:bg-[#0f3470] transition-colors"
                >
                  Add
                </button>
              </div>
            </div>
          </div>

          {/* TAGS DISPLAY */}
          {blogData.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {blogData.tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                >
                  #{tag}
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="text-blue-700 hover:text-blue-900"
                  >
                    ✕
                  </button>
                </span>
              ))}
            </div>
          )}

          {/* ROW 4: IMAGE AND STATUS */}
          <div className="grid md:grid-cols-2 gap-5">
            {/* IMAGE */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Blog Image <span className="text-red-500">*</span>
              </label>

              <div className="h-[150px] flex items-center justify-center border-2 border-dashed border-gray-300 bg-gray-50 shadow-lg">
                {imagePreview ? (
                  <div className="relative w-full h-full">
                    <img
                      src={imagePreview}
                      alt="preview"
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setImageFile(null);
                        setImagePreview(null);
                      }}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 text-xs flex items-center justify-center shadow-lg hover:bg-red-600"
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  <label className="cursor-pointer text-blue-600 font-medium text-sm">
                    Upload Image
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
            </div>

            {/* STATUS AND FEATURED */}
            <div className="space-y-5">
              {/* STATUS */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <select
                  name="status"
                  value={blogData.status}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border-2 border-gray-300 focus:outline-none focus:border-[#134698] bg-white transition-colors shadow-lg"
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="archived">Archived</option>
                </select>
              </div>

              {/* FEATURED */}
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  name="featured"
                  id="featured"
                  checked={blogData.featured}
                  onChange={handleInputChange}
                  className="w-5 h-5 text-[#134698] border-2 border-gray-300 focus:ring-[#134698]"
                />
                <label
                  htmlFor="featured"
                  className="text-sm font-medium text-gray-700 cursor-pointer"
                >
                  Mark as Featured Blog
                </label>
              </div>
            </div>
          </div>

          {/* ROW 5: META FIELDS */}
          <div className="grid md:grid-cols-2 gap-5">
            {/* META TITLE */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Meta Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="metaTitle"
                value={blogData.metaTitle}
                onChange={handleInputChange}
                placeholder="Enter meta title for SEO"
                className="w-full px-4 py-3 border-2 border-gray-300 focus:outline-none focus:border-[#134698] transition-colors shadow-lg"
                required
              />
            </div>

            {/* META DESCRIPTION */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Meta Description <span className="text-red-500">*</span>
              </label>
              <textarea
                name="metaDescription"
                value={blogData.metaDescription}
                onChange={handleInputChange}
                placeholder="Enter meta description (150-160 characters recommended)"
                rows="3"
                maxLength="160"
                className="w-full px-4 py-3 border-2 border-gray-300 focus:outline-none focus:border-[#134698] transition-colors shadow-lg resize-none"
                required
              />
              <p className="text-xs text-gray-500 mt-1">
                {blogData.metaDescription.length}/160 characters
              </p>
            </div>
          </div>

          {/* TEXT EDITOR */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Blog Content <span className="text-red-500">*</span>
            </label>

            {/* EDITOR TOOLBAR */}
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

            {/* EDITOR CONTENT AREA */}
            <div
              ref={editorRef}
              contentEditable
              onInput={handleEditorInput}
              className="min-h-[300px] p-4 border-2 border-t-0 border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#134698] shadow-lg"
              style={{ whiteSpace: "pre-wrap" }}
            ></div>
          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-[#1e3a8a] text-white font-bold py-4 hover:bg-[#152e6b] transition-all shadow-lg hover:shadow-xl uppercase tracking-wider disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span>{editId ? "Updating..." : "Creating..."}</span>
              </>
            ) : (
              <span>{editId ? "Update Blog" : "Add Blog"}</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddBlogs;