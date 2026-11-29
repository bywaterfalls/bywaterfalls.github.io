'use client';

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Check, Loader2, Send } from 'lucide-react';
import {
  BUSINESS_DOMAINS,
  INDUSTRY_OPTIONS,
  SITE_CONFIG,
  SOLUTION_FORMAT_OPTIONS,
  TIMELINE_OPTIONS,
} from '@/data/siteData';
import { useDomainContext } from './DomainContext';
import Reveal from './Reveal';
import RippleButton from './RippleButton';

interface FormValues {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  industry: string;
  problemDomain: string;
  timeline: string;
  dataAvailability: string;
  solutionFormat: string;
  description: string;
}

type FormErrors = Partial<Record<keyof FormValues, boolean>>;

const INITIAL_VALUES: FormValues = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  industry: '',
  problemDomain: '',
  timeline: '',
  dataAvailability: '',
  solutionFormat: '',
  description: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ProjectForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const {
    selectedProjectDomain,
    setSelectedProjectDomain,
    selectedSolutionFormat,
    setSelectedSolutionFormat,
  } = useDomainContext();

  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [botcheck, setBotcheck] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (selectedProjectDomain) {
      setValues((prev) => ({ ...prev, problemDomain: selectedProjectDomain }));
      setErrors((prev) => ({ ...prev, problemDomain: false }));
      setIsSubmitted(false);
    }
  }, [selectedProjectDomain]);

  useEffect(() => {
    if (selectedSolutionFormat) {
      setValues((prev) => ({ ...prev, solutionFormat: selectedSolutionFormat }));
      setErrors((prev) => ({ ...prev, solutionFormat: false }));
      setIsSubmitted(false);
    }
  }, [selectedSolutionFormat]);

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: false }));
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setSelectedFile(file);
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.fullName.trim()) nextErrors.fullName = true;
    if (!values.companyName.trim()) nextErrors.companyName = true;
    if (!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) {
      nextErrors.email = true;
    }
    if (!values.industry) nextErrors.industry = true;
    if (!values.problemDomain) nextErrors.problemDomain = true;
    if (!values.solutionFormat) nextErrors.solutionFormat = true;
    if (!values.dataAvailability) nextErrors.dataAvailability = true;
    if (!values.description.trim()) nextErrors.description = true;
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError('');

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setTimeout(() => {
        const firstErrorEl = formRef.current?.querySelector('.error');
        firstErrorEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 0);
      return;
    }

    setIsSubmitting(true);

    try {
      if (!SITE_CONFIG.web3formsAccessKey) {
        throw new Error(
          'Form submission is not configured yet. Please set NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY.'
        );
      }

      const formData = new FormData();
      formData.append('access_key', SITE_CONFIG.web3formsAccessKey);
      formData.append('subject', `New Project Inquiry (${values.problemDomain}) — Waterfalls`);
      formData.append('from_name', 'Waterfalls Website');
      if (botcheck) formData.append('botcheck', 'on');

      formData.append('fullName', values.fullName.trim());
      formData.append('companyName', values.companyName.trim());
      formData.append('email', values.email.trim());
      formData.append('phone', values.phone.trim());
      formData.append('industry', values.industry);
      formData.append('problemDomain', values.problemDomain);
      formData.append('solutionFormat', values.solutionFormat);
      formData.append('timeline', values.timeline);
      formData.append('dataAvailability', values.dataAvailability);
      formData.append('description', values.description.trim());

      if (selectedFile) {
        formData.append('fileUpload', selectedFile);
      }

      const response = await fetch(SITE_CONFIG.web3formsEndpoint, {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Submission failed. Please try again.');
      }

      setIsSubmitted(true);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Something went wrong. Please try again later.';
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setSelectedProjectDomain('');
    setSelectedSolutionFormat('');
    setSelectedFile(null);
    setErrors({});
    setSubmitError('');
    setIsSubmitted(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const inputBaseClass =
    'form-input w-full px-3.5 py-2 text-sm rounded-xl border border-gray-200 focus:border-accent focus:ring-0 bg-white';

  return (
    <section
      id="contact"
      className="relative py-12 sm:py-14 bg-gradient-to-br from-primary via-primary-light to-primary overflow-hidden"
    >
      {/* Water Caustic overlay */}
      <div className="water-caustic-dark absolute inset-0 opacity-30" aria-hidden="true" />
      {/* Decorative Circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/5 rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Compact Section Header */}
        <Reveal className="text-center max-w-2xl mx-auto mb-7">
          <span className="inline-block text-accent font-bold text-xs tracking-widest uppercase mb-1.5">
            Get Started
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-2">
            Let&apos;s Build Your <span className="text-accent">Solution</span>
          </h2>
          <p className="text-blue-200 text-sm sm:text-base">
            Share your domain and project details below — we&apos;ll craft a custom ML &amp; DL solution.
          </p>
        </Reveal>

        <div className="max-w-5xl mx-auto">
          <Reveal className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl p-5 sm:p-7">
            {!isSubmitted ? (
              <form
                ref={formRef}
                id="project-form"
                onSubmit={handleSubmit}
                className="space-y-4"
                noValidate
              >
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={botcheck}
                  onChange={(e) => setBotcheck(e.target.checked)}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />

                {/* Row 1: Contact Details (4 columns on desktop) */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-semibold text-gray-700 mb-1"
                    >
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      required
                      value={values.fullName}
                      onChange={(e) => handleFieldChange('fullName', e.target.value)}
                      placeholder="John Doe"
                      className={`${inputBaseClass} ${errors.fullName ? 'error' : ''}`}
                    />
                    {errors.fullName && (
                      <p className="error-msg text-red-500 text-[11px] mt-1">
                        Please enter your full name.
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="companyName"
                      className="block text-xs font-semibold text-gray-700 mb-1"
                    >
                      Company Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="companyName"
                      name="companyName"
                      required
                      value={values.companyName}
                      onChange={(e) => handleFieldChange('companyName', e.target.value)}
                      placeholder="Acme Inc."
                      className={`${inputBaseClass} ${errors.companyName ? 'error' : ''}`}
                    />
                    {errors.companyName && (
                      <p className="error-msg text-red-500 text-[11px] mt-1">
                        Please enter your company name.
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold text-gray-700 mb-1"
                    >
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={values.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      placeholder="john@acme.com"
                      className={`${inputBaseClass} ${errors.email ? 'error' : ''}`}
                    />
                    {errors.email && (
                      <p className="error-msg text-red-500 text-[11px] mt-1">
                        Please enter a valid email.
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-semibold text-gray-700 mb-1"
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={values.phone}
                      onChange={(e) => handleFieldChange('phone', e.target.value)}
                      placeholder="+91 98765 43210"
                      className={inputBaseClass}
                    />
                  </div>
                </div>

                {/* Row 2: Domain & Scope Selectors (4 columns on desktop) */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  <div>
                    <label
                      htmlFor="industry"
                      className="block text-xs font-semibold text-gray-700 mb-1"
                    >
                      Industry <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="industry"
                      name="industry"
                      required
                      value={values.industry}
                      onChange={(e) => handleFieldChange('industry', e.target.value)}
                      className={`${inputBaseClass} appearance-none ${
                        errors.industry ? 'error' : ''
                      }`}
                    >
                      <option value="" disabled>
                        Select industry
                      </option>
                      {INDUSTRY_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    {errors.industry && (
                      <p className="error-msg text-red-500 text-[11px] mt-1">
                        Please select an industry.
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="problemDomain"
                      className="block text-xs font-semibold text-gray-700 mb-1"
                    >
                      Problem Domain <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="problemDomain"
                      name="problemDomain"
                      required
                      value={values.problemDomain}
                      onChange={(e) => handleFieldChange('problemDomain', e.target.value)}
                      className={`${inputBaseClass} appearance-none ${
                        errors.problemDomain ? 'error' : ''
                      }`}
                    >
                      <option value="" disabled>
                        Select domain
                      </option>
                      {BUSINESS_DOMAINS.map((domain) => (
                        <option key={domain.id} value={domain.title}>
                          {domain.number}. {domain.title}
                        </option>
                      ))}
                      <option value="Multiple / Custom Domain">
                        Multiple / Custom Domain
                      </option>
                    </select>
                    {errors.problemDomain && (
                      <p className="error-msg text-red-500 text-[11px] mt-1">
                        Please select a domain.
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="timeline"
                      className="block text-xs font-semibold text-gray-700 mb-1"
                    >
                      Preferred Timeline
                    </label>
                    <select
                      id="timeline"
                      name="timeline"
                      value={values.timeline}
                      onChange={(e) => handleFieldChange('timeline', e.target.value)}
                      className={`${inputBaseClass} appearance-none`}
                    >
                      <option value="" disabled>
                        Select timeline
                      </option>
                      {TIMELINE_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="solutionFormat"
                      className="block text-xs font-semibold text-gray-700 mb-1"
                    >
                      Delivery &amp; Cost <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="solutionFormat"
                      name="solutionFormat"
                      required
                      value={values.solutionFormat}
                      onChange={(e) => handleFieldChange('solutionFormat', e.target.value)}
                      className={`${inputBaseClass} appearance-none ${
                        errors.solutionFormat ? 'error' : ''
                      }`}
                    >
                      <option value="" disabled>
                        Select format
                      </option>
                      {SOLUTION_FORMAT_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    {errors.solutionFormat && (
                      <p className="error-msg text-red-500 text-[11px] mt-1">
                        Please select a format.
                      </p>
                    )}
                  </div>
                </div>

                {/* Row 3: Description + Data Availability & File Upload */}
                <div className="grid md:grid-cols-12 gap-4 items-start">
                  <div className="md:col-span-7">
                    <label
                      htmlFor="description"
                      className="block text-xs font-semibold text-gray-700 mb-1"
                    >
                      Project Description <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      rows={3}
                      required
                      value={values.description}
                      onChange={(e) => handleFieldChange('description', e.target.value)}
                      placeholder="Describe your domain bottleneck, data sources, and ML/DL goals..."
                      className={`${inputBaseClass} resize-none ${
                        errors.description ? 'error' : ''
                      }`}
                    />
                    {errors.description && (
                      <p className="error-msg text-red-500 text-[11px] mt-1">
                        Please describe your project.
                      </p>
                    )}
                  </div>

                  <div className="md:col-span-5 space-y-3">
                    <div>
                      <span className="block text-xs font-semibold text-gray-700 mb-1.5">
                        Data Availability <span className="text-red-500">*</span>
                      </span>
                      <div
                        className={`grid grid-cols-3 gap-2 ${
                          errors.dataAvailability ? 'error' : ''
                        }`}
                      >
                        {[
                          { value: 'yes', label: 'Yes' },
                          { value: 'no', label: 'No' },
                          { value: 'partial', label: 'Partially' },
                        ].map((item) => {
                          const selected = values.dataAvailability === item.value;
                          return (
                            <label
                              key={item.value}
                              className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                                selected
                                  ? 'bg-accent/10 border-accent text-primary'
                                  : 'border-gray-200 text-gray-600 hover:border-accent/50'
                              }`}
                            >
                              <input
                                type="radio"
                                name="dataAvailability"
                                value={item.value}
                                checked={selected}
                                onChange={(e) =>
                                  handleFieldChange('dataAvailability', e.target.value)
                                }
                                className="sr-only"
                              />
                              <span>{item.label}</span>
                            </label>
                          );
                        })}
                      </div>
                      {errors.dataAvailability && (
                        <p className="error-msg text-red-500 text-[11px] mt-1">
                          Please select data availability.
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="fileUpload"
                        className="block text-xs font-semibold text-gray-700 mb-1"
                      >
                        Attach File{' '}
                        <span className="text-gray-400 font-normal">(.csv, .xlsx, .pdf)</span>
                      </label>
                      <input
                        ref={fileInputRef}
                        type="file"
                        id="fileUpload"
                        name="fileUpload"
                        accept=".csv,.xlsx,.xls,.pdf"
                        onChange={handleFileChange}
                        className="block w-full text-xs text-gray-500 file:mr-3 file:py-1.5 file:px-3.5 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-accent/10 file:text-accent hover:file:bg-accent/20 file:cursor-pointer cursor-pointer border border-gray-200 rounded-xl p-1"
                      />
                    </div>
                  </div>
                </div>

                {/* Submission Error */}
                {submitError && (
                  <div
                    id="form-error"
                    className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-600 text-xs sm:text-sm"
                  >
                    {submitError}
                  </div>
                )}

                {/* Submit Row */}
                <div className="pt-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <p className="text-xs text-gray-400">
                    Fields marked <span className="text-red-500">*</span> are required. We respond within 24 hours.
                  </p>
                  <RippleButton
                    type="submit"
                    id="submit-btn"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-accent to-cyan-400 text-white font-bold text-sm sm:text-base rounded-xl hover:shadow-lg hover:shadow-accent/30 transition-all duration-300 flex items-center justify-center gap-2 group disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Project Inquiry</span>
                        <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                  </RippleButton>
                </div>
              </form>
            ) : (
              <div id="form-success" className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 success-pulse">
                  <Check className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">Thank You!</h3>
                <p className="text-gray-600 text-base mb-6">
                  Your project inquiry has been submitted successfully.
                  <br />
                  Our team will reach out within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-2 rounded-xl border border-accent text-accent text-sm font-semibold hover:bg-accent hover:text-white transition-colors"
                >
                  Submit Another Inquiry
                </button>
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
