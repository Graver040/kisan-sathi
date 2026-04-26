import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Leaf, Phone, User, MapPin, ArrowRight, Loader2 } from 'lucide-react';
import { useFarmer } from '@/contexts/FarmerContext';
import { INDIAN_STATES } from '@/data/cropData';
import heroImage from '@/assets/hero-farm.jpg';
import { toast } from 'sonner';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { setFarmer } = useFarmer();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    state: '',
    district: '',
    pincode: '',
    village: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = 'Enter valid 10-digit mobile number';
    }
    
    if (!formData.state) {
      newErrors.state = 'Please select your state';
    }
    if (!formData.district.trim()) {
      newErrors.district = 'District is required';
    }
    if (!formData.pincode.trim()) {
      newErrors.pincode = 'Pincode is required';
    } else if (!/^\d{6}$/.test(formData.pincode)) {
      newErrors.pincode = 'Enter valid 6-digit pincode';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:5002/api/farmers/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setFarmer({
          id: data._id,
          name: data.name,
          phone: data.phone,
          state: data.state,
          district: data.district,
          pincode: data.pincode,
          village: data.village,
        });
        
        toast.success('Registration successful!');
        navigate('/crop-setup');
      } else {
        toast.error(data.message || 'Registration failed');
      }
    } catch (error) {
      console.error('Registration error:', error);
      toast.error('Could not connect to server. Make sure backend is running.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left side - Hero image */}
      <div className="hidden lg:flex lg:w-1/2 relative">
        <img
          src={heroImage}
          alt="Indian farmland"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 gradient-hero opacity-80" />
        <div className="relative z-10 flex flex-col justify-end p-12 text-primary-foreground">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center">
              <Leaf className="w-8 h-8 text-accent-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">KisanSaathi</h1>
              <p className="text-lg opacity-90">किसान साथी</p>
            </div>
          </div>
          <h2 className="text-4xl font-bold mb-4">
            Your Trusted Companion for<br />Healthy Crops
          </h2>
          <p className="text-xl opacity-90 max-w-md">
            Get personalized recommendations for water, fertilizers, pest control, 
            and more - all based on your specific crop and location.
          </p>
          
          <div className="mt-8 grid grid-cols-3 gap-4">
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-4">
              <p className="text-2xl font-bold">10L+</p>
              <p className="text-sm opacity-80">Farmers Helped</p>
            </div>
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-4">
              <p className="text-2xl font-bold">50+</p>
              <p className="text-sm opacity-80">Crop Types</p>
            </div>
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-4">
              <p className="text-2xl font-bold">28</p>
              <p className="text-sm opacity-80">States Covered</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12 bg-background">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
            <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center">
              <Leaf className="w-7 h-7 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">KisanSaathi</h1>
              <p className="text-sm text-muted-foreground">किसान साथी</p>
            </div>
          </div>

          <div className="card-elevated">
            <h2 className="text-2xl font-bold text-foreground mb-2">
              Create Account
            </h2>
            <p className="text-muted-foreground mb-6">
              Register to get personalized crop recommendations
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  <User className="w-4 h-4 inline mr-2" />
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input-farm"
                  disabled={isLoading}
                />
                {errors.name && <p className="text-destructive text-sm mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  <Phone className="w-4 h-4 inline mr-2" />
                  Mobile Number
                </label>
                <div className="flex">
                  <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-input bg-muted text-muted-foreground text-sm">
                    +91
                  </span>
                  <input
                    type="tel"
                    placeholder="Enter 10-digit number"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                    className="input-farm rounded-l-none"
                    disabled={isLoading}
                  />
                </div>
                {errors.phone && <p className="text-destructive text-sm mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  <MapPin className="w-4 h-4 inline mr-2" />
                  State
                </label>
                <select
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  className="input-farm"
                  disabled={isLoading}
                >
                  <option value="">Select your state</option>
                  {INDIAN_STATES.map(state => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
                {errors.state && <p className="text-destructive text-sm mt-1">{errors.state}</p>}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    District
                  </label>
                  <input
                    type="text"
                    placeholder="District"
                    value={formData.district}
                    onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                    className="input-farm"
                    disabled={isLoading}
                  />
                  {errors.district && <p className="text-destructive text-sm mt-1">{errors.district}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">
                    Pincode
                  </label>
                  <input
                    type="text"
                    placeholder="6-digit"
                    value={formData.pincode}
                    onChange={(e) => setFormData({ ...formData, pincode: e.target.value.replace(/\D/g, '').slice(0, 6) })}
                    className="input-farm"
                    disabled={isLoading}
                  />
                  {errors.pincode && <p className="text-destructive text-sm mt-1">{errors.pincode}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  Village (Optional)
                </label>
                <input
                  type="text"
                  placeholder="Enter village name"
                  value={formData.village}
                  onChange={(e) => setFormData({ ...formData, village: e.target.value })}
                  className="input-farm"
                  disabled={isLoading}
                />
              </div>

              <button 
                type="submit" 
                className="btn-primary w-full flex items-center justify-center gap-2"
                disabled={isLoading}
              >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Register & Continue'}
                {!isLoading && <ArrowRight className="w-5 h-5" />}
              </button>
            </form>

            <div className="mt-6 text-center">
              <Link
                to="/"
                className="text-primary font-medium hover:underline"
              >
                Already have an account? Login
              </Link>
            </div>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-6">
            By continuing, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
}
