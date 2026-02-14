import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import api from "../lib/api";
import { Eye, EyeOff, LogIn, Lock, User, Home, Palette, Ruler, Shield } from "lucide-react";

function AdminLogin() {

  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const [rememberMe, setRememberMe] = useState(false);

  // ✅ Check if user is already logged in
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("adminToken") || sessionStorage.getItem("adminToken");

      if (!token) {
        setIsChecking(false);
        return;
      }

      // Verify token with backend
      try {
        const response = await api.get("/api/auth/verify");
        if (response.data.success) {
          navigate("/dashboard", { replace: true });
        } else {
          // Invalid token, clear it
          localStorage.removeItem("adminToken");
          localStorage.removeItem("adminInfo");
          sessionStorage.removeItem("adminToken");
          sessionStorage.removeItem("adminInfo");
          setIsChecking(false);
        }
      } catch (error) {
        // Token verification failed, clear it
        localStorage.removeItem("adminToken");
        localStorage.removeItem("adminInfo");
        sessionStorage.removeItem("adminToken");
        sessionStorage.removeItem("adminInfo");
        setIsChecking(false);
      }
    };

    checkAuth();
  }, [navigate]);



  // ✅ SweetAlert Configuration
  const showAlert = (icon, title, text) => {
    Swal.fire({
      icon: icon,
      title: title,
      text: text,
      confirmButtonColor: '#134698',
      background: '#f8f9fa',
      customClass: {
        title: 'text-xl font-bold',
        popup: 'rounded-sm',
        confirmButton: 'py-2 px-5 text-base font-semibold'
      }
    });
  };

  // ✅ LOGIN FUNCTION
  const handleLogin = async (e) => {
    e.preventDefault();

    // Validation
    if (!credentials.username || !credentials.password) {
      showAlert('warning', 'Missing Fields', 'Please fill in all fields!');
      return;
    }

    setIsLoading(true);

    try {
      const response = await api.post("/api/auth/login", {  // ✅ CHANGED HERE
        username: credentials.username,
        password: credentials.password,
      });

      if (response.data.success && response.data.token) {

        // 🔐 TOKEN SAVE (AUTH BASE)
        const storage = rememberMe ? localStorage : sessionStorage;

        storage.setItem("adminToken", response.data.token);

        // remember me indicator
        if (rememberMe) {
          localStorage.setItem("rememberMe", "true");
        } else {
          localStorage.removeItem("rememberMe");
        }

        // admin info
        if (response.data.admin) {
          storage.setItem(
            "adminInfo",
            JSON.stringify(response.data.admin)
          );
        }

        await Swal.fire({
          icon: "success",
          title: "Login Successful!",
          text: "Welcome to Design House Admin Panel",
          timer: 1200,
          showConfirmButton: false,
        });

        navigate("/dashboard", { replace: true });
      }








      else {
        showAlert('error', 'Login Failed', 'Invalid server response!');
      }

    } catch (error) {
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Invalid credentials! Try again.";

      showAlert('error', 'Login Error', errorMessage);

      // Clear tokens on failure
      localStorage.removeItem("adminToken");
      localStorage.removeItem("adminInfo");

    } finally {
      setIsLoading(false);
    }
  };

  // ✅ Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleLogin(e);
    }
  };

  // ✅ Show loading while checking auth
  if (isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-[#134698] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-600 font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-80 h-80 bg-[#134698]/5 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-[#DE802B]/5 rounded-full blur-3xl opacity-30"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl grid lg:grid-cols-2 gap-10 items-center">

        {/* LEFT SIDE - Brand & Features */}
        <div className="hidden lg:block space-y-8">
          <div className="flex items-center space-x-5 mb-8">
            <img
              src="/images/logo.png"
              alt="Design House Logo"
              className="w-28 h-28 object-contain"
            />
            <div>
              <h1 className="text-4xl font-bold">
                <span className="text-[#134698]">Design</span>
                <span className="text-gray-900">House</span>
              </h1>
              <p className="text-gray-600 text-lg font-medium">
                India Pvt. Ltd.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-gray-800">Admin Dashboard</h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Manage your interior design projects with real-time tracking, client management,
              and creative portfolio all in one place.
            </p>

            <div className="space-y-4 pt-6">
              <FeatureCard
                icon={<Palette className="text-[#134698]" size={24} />}
                title="Project Management"
                desc="Track all interior design projects from concept to completion"
              />
              <FeatureCard
                icon={<Home className="text-[#DE802B]" size={24} />}
                title="Client Portfolio"
                desc="Manage client relationships and showcase completed projects"
              />
              <FeatureCard
                icon={<Ruler className="text-[#134698]" size={24} />}
                title="Design Library"
                desc="Access catalog of materials, furniture, and design elements"
              />
              <FeatureCard
                icon={<Shield className="text-[#DE802B]" size={24} />}
                title="Secure Access"
                desc="Protected with industry-standard encryption and authentication"
              />
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - LOGIN FORM */}
        <div className="bg-white border-2 border-gray-200 p-8 shadow-lg">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-3">
              Welcome Back!
            </h2>
            <p className="text-gray-600 text-lg">
              Sign in to access your interior design dashboard
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">

            {/* USERNAME */}
            <div>
              <label className="block text-base font-semibold text-gray-700 mb-2">
                Username
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className="text-gray-400" size={20} />
                </div>
                <input
                  type="text"
                  value={credentials.username}
                  onChange={(e) =>
                    setCredentials({ ...credentials, username: e.target.value })
                  }
                  onKeyPress={handleKeyPress}
                  placeholder="Enter your username"
                  className="w-full pl-12 pr-4 py-3.5 bg-white border-2 border-gray-300 focus:outline-none focus:border-[#134698] transition-colors text-base"
                />
              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label className="block text-base font-semibold text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="text-gray-400" size={20} />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  value={credentials.password}
                  onChange={(e) =>
                    setCredentials({ ...credentials, password: e.target.value })
                  }
                  onKeyPress={handleKeyPress}
                  placeholder="Enter your password"
                  className="w-full pl-12 pr-12 py-3.5 bg-white border-2 border-gray-300 focus:outline-none focus:border-[#134698] transition-colors text-base"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-[#134698] transition-colors"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* REMEMBER ME */}
            <div className="flex items-center pt-2">
              <input
                type="checkbox"
                id="remember"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-5 h-5 text-[#134698] border-gray-300 rounded focus:ring-[#134698] cursor-pointer"
              />
              <label
                htmlFor="remember"
                className="ml-3 text-base text-gray-600 cursor-pointer select-none"
              >
                Keep me logged in
              </label>
            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#134698] hover:bg-[#113a7a] text-white font-bold py-4 px-6 transition-all duration-300 flex items-center justify-center gap-3 uppercase tracking-wider text-base shadow-lg hover:shadow-xl mt-4"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <LogIn size={20} />
                  <span>SIGN IN TO DASHBOARD</span>
                </>
              )}
            </button>

            {/* DEMO CREDENTIALS */}
            <div className="mt-6 p-5 bg-gray-50 border border-gray-200">
              <p className="text-sm text-center text-gray-700 font-bold mb-3">
                🔐 Demo Credentials
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-base">
                <div className="bg-white px-4 py-2.5 border border-gray-300">
                  <span className="text-gray-600">Username: </span>
                  <span className="font-bold text-[#134698]">admin</span>
                </div>
                <div className="bg-white px-4 py-2.5 border border-gray-300">
                  <span className="text-gray-600">Password: </span>
                  <span className="font-bold text-[#134698]">admin123</span>
                </div>
              </div>
              <p className="text-center text-sm text-gray-500 mt-3">
                Use these credentials for testing the admin panel
              </p>
            </div>
          </form>

          <p className="text-center text-sm text-gray-500 mt-8 pt-6 border-t border-gray-200">
            © {new Date().getFullYear()} Design House India Pvt. Ltd.
          </p>
        </div>
      </div>
    </div>
  );
}

// ✅ FEATURE CARD
const FeatureCard = ({ icon, title, desc }) => (
  <div className="flex items-center space-x-4 bg-white p-5 border-2 border-gray-200 hover:border-[#134698] transition-all duration-300">
    <div className="w-14 h-14 bg-[#134698]/10 rounded-sm flex items-center justify-center">
      {icon}
    </div>
    <div>
      <p className="font-bold text-gray-800 text-lg">{title}</p>
      <p className="text-gray-600">{desc}</p>
    </div>
  </div>
);

export default AdminLogin;