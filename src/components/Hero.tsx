import React, { useState, useRef, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Send, CheckCircle } from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  phone?: string;
  hasAgent: boolean;
  agentName?: string;
  isHomeowner: boolean;
  needToSell?: boolean;
  wantValuation?: boolean;
  address1?: string;
  address2?: string;
  city?: string;
  state?: string;
  zip?: string;
  timeline: string;
  hearAbout: string;
  comments?: string;
}

const N8N_WEBHOOK_URL = import.meta.env.VITE_N8N_WEBHOOK_URL;

const Hero: React.FC = () => {
  const videoRef = useRef(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, watch, formState: { errors } } = useForm<FormData>({
    defaultValues: {
      timeline: 'Just Looking',
      hearAbout: 'Other'
    }
  });

  const watchHasAgent = watch('hasAgent');
  const watchIsHomeowner = watch('isHomeowner');
  const watchWantValuation = watch('wantValuation');

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.6;
    }
  }, []);

const onSubmit = async (data: FormData) => {
  if (!N8N_WEBHOOK_URL) {
    alert("N8N Webhook URL is not configured. Please check your .env file.");
    setIsLoading(false);
    return;
  }

  setIsLoading(true);
  try {
    const payload = {
      name: data.name,
      email: data.email,
      phone: data.phone || "",
      hasAgent: data.hasAgent === "true" || data.hasAgent === true,
      agentName: data.agentName || "",
      isHomeowner: data.isHomeowner === "true" || data.isHomeowner === true,
      needToSell: data.needToSell === "true" || data.needToSell === true,
      wantValuation: data.wantValuation === "true" || data.wantValuation === true,
      address1: data.address1 || "",
      address2: data.address2 || "",
      city: data.city || "",
      state: data.state || "",
      zip: data.zip || "",
      timeline: data.timeline,
      hearAbout: data.hearAbout,
      comments: data.comments || "",
      submittedAt: new Date().toISOString(),
      source: window.location.href,
    };

    const response = await fetch(N8N_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const text = await response.text().catch(() => "");
      throw new Error(`Webhook HTTP ${response.status}${text ? " - " + text : ""}`);
    }

    const result = await response.json().catch(() => ({ success: true }));

    if (result && result.success) {
      setIsSubmitted(true);
      setTimeout(() => { window.location.reload(); }, 3000);
    } else {
      alert(`Submission failed: ${result?.message || "Unknown error"}`);
    }
  } catch (error) {
    console.error("Submission error:", error);
    alert("Network error: Unable to submit. Please try again.");
  } finally {
    setIsLoading(false);
  }
};

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Video Background */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="https://7-dadak-dr-dracut.online/assets/videos/2-video-drone-video-dadak-dr-0918mp4.mp4" type="video/mp4" />
      </video>
      
      {/* Video Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>

      {/* Content Overlay */}
      <div className="relative z-10 h-full flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {/* Scrolling Welcome Banner */}
          <div style={{
            width: "100%",
            overflow: "hidden",
            marginBottom: "1rem"
          }}>
            <div style={{
              display: "inline-block",
              whiteSpace: "nowrap",
              animation: "scroll-left 12s linear infinite",
              fontSize: "1.5rem",
              fontWeight: "bold",
              color: "#FFD700",
              textShadow: "1px 1px 6px rgba(0,0,0,0.75)",
              background: "rgba(0,0,0,0.6)",
              borderRadius: "1rem",
              padding: "0.4rem 2rem"
            }}>
              Welcome to OPEN HOUSE
            </div>
            <style>{`
              @keyframes scroll-left {
                0% { transform: translateX(100%);}
                100% { transform: translateX(-100%);}
              }
            `}</style>
          </div>

          {/* Property Header */}
          <div className="text-center mb-6">
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
              7 Dadak Dr, Dracut, MA
            </h1>
            <p className="text-lg text-white opacity-90">
              4 Beds, 2.5 Baths, 2,280 Sq ft
            </p>
          </div>

          {/* Registration Form */}
          <div className="flex flex-col bg-white bg-opacity-70 rounded-xl p-4 mx-auto w-full max-w-lg overflow-y-auto max-h-screen shadow-2xl backdrop-blur-sm">
            {isSubmitted ? (
              <div className="text-center py-6">
                <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">Registration Successful!</h3>
                <p className="text-gray-600">Refreshing for our next guest....</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-2 flex-1">
                {/* Name */}
                <div>
                  <input
                    type="text"
                    {...register('name', { required: 'Name is required' })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Full Name *"
                  />
                  {errors.name && <p className="text-red-500 text-xs mt-0.5">{errors.name.message}</p>}
                </div>

                {/* Email */}
                <div>
                  <input
                    type="email"
                    {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' } })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Email Address *"
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-0.5">{errors.email.message}</p>}
                </div>

                {/* Phone */}
                <div>
                  <input
                    type="tel"
                    {...register('phone')}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Phone Number"
                  />
                </div>

                {/* Working with Agent */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Are you working with an agent?
                  </label>
                  <div className="flex space-x-4">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        value="true"
                        {...register('hasAgent', { required: 'Please select an option' })}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">Yes</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        value="false"
                        {...register('hasAgent', { required: 'Please select an option' })}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">No</span>
                    </label>
                  </div>
                  {errors.hasAgent && <p className="text-red-500 text-xs mt-0.5">{errors.hasAgent.message}</p>}
                </div>

                {/* Agent Name (conditional) */}
                {watchHasAgent === 'true' && (
                  <div>
                    <input
                      type="text"
                      {...register('agentName')}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="Agent's Name"
                    />
                  </div>
                )}

                {/* Current Homeowner */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Are you a current homeowner?
                  </label>
                  <div className="flex space-x-4">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        value="true"
                        {...register('isHomeowner', { required: 'Please select an option' })}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">Yes</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        value="false"
                        {...register('isHomeowner', { required: 'Please select an option' })}
                        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">No</span>
                    </label>
                  </div>
                  {errors.isHomeowner && <p className="text-red-500 text-xs mt-0.5">{errors.isHomeowner.message}</p>}
                </div>

                {/* Homeowner conditional questions */}
                {watchIsHomeowner === 'true' && (
                  <div className="space-y-2">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Do you need to sell before buying?
                      </label>
                      <div className="flex space-x-4">
                        <label className="flex items-center">
                          <input
                            type="radio"
                            value="true"
                            {...register('needToSell')}
                            className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                          />
                          <span className="ml-2 text-sm text-gray-700">Yes</span>
                        </label>
                        <label className="flex items-center">
                          <input
                            type="radio"
                            value="false"
                            {...register('needToSell')}
                            className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                          />
                          <span className="ml-2 text-sm text-gray-700">No</span>
                        </label>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Would you like a free valuation?
                      </label>
                      <div className="flex space-x-4">
                        <label className="flex items-center">
                          <input
                            type="radio"
                            value="true"
                            {...register('wantValuation')}
                            className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                          />
                          <span className="ml-2 text-sm text-gray-700">Yes</span>
                        </label>
                        <label className="flex items-center">
                          <input
                            type="radio"
                            value="false"
                            {...register('wantValuation')}
                            className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                          />
                          <span className="ml-2 text-sm text-gray-700">No</span>
                        </label>
                      </div>
                    </div>

                    {/* Address fields for valuation */}
                    {watchWantValuation === 'true' && (
                      <div className="space-y-2 p-3 bg-gray-50 bg-opacity-80 rounded-lg">
                        <p className="text-sm font-medium text-gray-700 mb-1">Property Address for Valuation:</p>
                        
                        {/* Address 1 - Full width */}
                        <div>
                          <input
                            {...register('address1', { required: 'Address is required' })}
                            type="text"
                            placeholder="Street Address 1 *"
                            className="w-full px-2 py-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                          />
                          {errors.address1 && <p className="text-red-500 text-xs mt-0.5">{errors.address1.message}</p>}
                        </div>
                        
                        {/* Address 2 - Full width */}
                        <div>
                          <input
                            {...register('address2')}
                            type="text"
                            placeholder="Street Address 2 (optional)"
                            className="w-full px-2 py-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                          />
                        </div>
                        
                        {/* City, State, Zip - Flex row */}
                        <div className="flex gap-2">
                          <div className="flex-1">
                            <input
                              {...register('city', { required: 'City is required' })}
                              type="text"
                              placeholder="City *"
                              className="w-full px-2 py-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                            />
                            {errors.city && <p className="text-red-500 text-xs mt-0.5">{errors.city.message}</p>}
                          </div>
                          <div className="w-20">
                            <input
                              {...register('state', { required: 'State is required' })}
                              type="text"
                              placeholder="State *"
                              className="w-full px-2 py-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                            />
                            {errors.state && <p className="text-red-500 text-xs mt-0.5">{errors.state.message}</p>}
                          </div>
                          <div className="w-24">
                            <input
                              {...register('zip', { required: 'ZIP required' })}
                              type="text"
                              placeholder="ZIP *"
                              className="w-full px-2 py-1.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                            />
                            {errors.zip && <p className="text-red-500 text-xs mt-0.5">{errors.zip.message}</p>}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Timeline */}
                <div>
                  <select
                    {...register('timeline')}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  >
                    <option value="" disabled selected>Home search timeline</option>
                    <option value="ASAP">ASAP</option>
                    <option value="1-3mo">1-3 months</option>
                    <option value="3-6mo">3-6 months</option>
                    <option value="6+mo">6+ months</option>
                    <option value="Just Looking">Just Looking</option>
                  </select>
                </div>

                {/* How did you hear */}
                <div>
                  <select
                    {...register('hearAbout')}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  >
                    <option value="" disabled selected>How did you hear about this open house?</option>
                    <option value="Agent">Agent</option>
                    <option value="MLS">MLS</option>
                    <option value="Friend">Friend</option>
                    <option value="Social">Social Media</option>
                    <option value="Sign">Sign</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Comments */}
                <div>
                  <textarea
                    {...register('comments')}
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                    placeholder="Comments/questions (optional)"
                  />
                </div>

                {/* Submit Button - Always at bottom */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-blue-600 text-white py-2.5 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-semibold flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Submit Registration</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;