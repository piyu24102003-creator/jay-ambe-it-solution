import { config } from './config.js';

export const initEmailJS = () => {
  if (window.emailjs && config.EMAILJS_PUBLIC_KEY) {
    window.emailjs.init(config.EMAILJS_PUBLIC_KEY);
    console.info('EmailJS successfully initialized.');
  } else {
    console.warn('EmailJS SDK not found or EMAILJS_PUBLIC_KEY missing.');
  }
};

export const sendEnquiry = async (formData) => {
  if (!config.EMAILJS_PUBLIC_KEY || !config.EMAILJS_SERVICE_ID || !config.EMAILJS_TEMPLATE_ID ||
      config.EMAILJS_PUBLIC_KEY === "YOUR_EMAILJS_PUBLIC_KEY" || 
      config.EMAILJS_SERVICE_ID === "YOUR_EMAILJS_SERVICE_ID" || 
      config.EMAILJS_TEMPLATE_ID === "YOUR_EMAILJS_TEMPLATE_ID") {
    const errorMsg = 'EmailJS configuration is missing! Please configure VITE_EMAILJS_PUBLIC_KEY, VITE_EMAILJS_SERVICE_ID, and VITE_EMAILJS_TEMPLATE_ID in code/.env or config.js.';
    alert(errorMsg);
    throw new Error(errorMsg);
  }
  if (!window.emailjs) {
    throw new Error('EmailJS SDK is not loaded. Please check your network connection.');
  }

  // Send notification to company
  const response = await window.emailjs.send(
    config.EMAILJS_SERVICE_ID,
    config.EMAILJS_TEMPLATE_ID,
    {
      name: formData.name,
      mobile: formData.mobile,
      email: formData.email,
      service: formData.service,
      message: formData.message,
      time: new Date().toLocaleString()
    }
  );

  // Send auto-reply to visitor if configured
  if (config.EMAILJS_AUTOREPLY_TEMPLATE_ID) {
    try {
      await window.emailjs.send(
        config.EMAILJS_SERVICE_ID,
        config.EMAILJS_AUTOREPLY_TEMPLATE_ID,
        {
          from_name: formData.name,
          service: formData.service,
          reply_to: formData.email
        }
      );
      console.info('Auto-reply confirmation email sent to visitor.');
    } catch (autoReplyErr) {
      console.warn('Auto-reply confirmation failed to send:', autoReplyErr);
    }
  }

  return response;
};
