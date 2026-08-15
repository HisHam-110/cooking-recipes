import React, { useState } from 'react';
import { recipes } from '../data/recipes';
import RecipeCard from '../components/RecipeCard';
import Newsletter from '../components/Newsletter';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    enquiryType: 'Advertising',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        enquiryType: 'Advertising',
        message: ''
      });
      setTimeout(() => setSubmitted(false), 6000);
    }
  };

  const recommendedRecipes = recipes.slice(0, 4);

  return (
    <div className="contact-page">
      <div className="container">
        {/* Contact Header */}
        <section className="contact-hero">
          <h1 className="section-title">Contact us</h1>
          <p className="section-subtitle" style={{ margin: '16px auto 0' }}>
            We'd love to hear from you! Whether you have a recipe suggestion, advertising inquiry, or general question, get in touch below.
          </p>
        </section>

        {/* Contact Form and Visual Grid */}
        <section className="contact-section-grid">
          <div className="contact-visual-card">
            <img 
              src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&auto=format&fit=crop&q=80" 
              alt="Foodieland Chef" 
              className="contact-visual-img" 
            />
          </div>

          <div className="contact-form-card">
            {submitted && (
              <div className="form-success-banner">
                ✨ Thank you for reaching out! Your message has been sent successfully. We will reply within 24 hours.
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-grid-2">
                <div className="form-group">
                  <label className="form-label">NAME</label>
                  <input 
                    type="text" 
                    name="name"
                    placeholder="Enter your name..." 
                    className="form-input"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">EMAIL ADDRESS</label>
                  <input 
                    type="email" 
                    name="email"
                    placeholder="Enter your email address..." 
                    className="form-input"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="form-grid-2" style={{ marginTop: '24px' }}>
                <div className="form-group">
                  <label className="form-label">SUBJECT</label>
                  <input 
                    type="text" 
                    name="subject"
                    placeholder="Enter subject..." 
                    className="form-input"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">ENQUIRY TYPE</label>
                  <select 
                    name="enquiryType"
                    className="form-select"
                    value={formData.enquiryType}
                    onChange={handleChange}
                  >
                    <option value="Advertising">Advertising</option>
                    <option value="Recipe Submission">Recipe Submission</option>
                    <option value="Partnership">Partnership</option>
                    <option value="Feedback">Feedback</option>
                    <option value="General Support">General Support</option>
                  </select>
                </div>
              </div>

              <div className="form-group" style={{ marginTop: '24px' }}>
                <label className="form-label">MESSAGES</label>
                <textarea 
                  name="message"
                  placeholder="Enter your message..." 
                  className="form-textarea"
                  value={formData.message}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="btn-primary" 
                style={{ marginTop: '30px', width: '180px' }}
              >
                Submit
              </button>
            </form>
          </div>
        </section>
      </div>

      {/* Newsletter */}
      <Newsletter />

      {/* Check out the delicious recipe */}
      <section className="section-spacing">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 className="section-title">Check out the delicious recipe</h2>
          </div>

          <div className="recipes-grid-4">
            {recommendedRecipes.map((rec) => (
              <RecipeCard key={rec.id} recipe={rec} variant="compact" />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
