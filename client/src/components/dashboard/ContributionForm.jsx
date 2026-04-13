import { useState } from 'react';
import API from '../../api/axios';
import { PLASTIC_TYPES } from '../../utils/constants';
import { FiPackage, FiMapPin, FiCalendar, FiFileText } from 'react-icons/fi';
import toast from 'react-hot-toast';

const ContributionForm = ({ onSuccess, onClose }) => {
  const [formData, setFormData] = useState({
    weightKg: '',
    plasticType: 'PET',
    date: new Date().toISOString().split('T')[0],
    location: '',
    description: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await API.post('/contributions', {
        ...formData,
        weightKg: parseFloat(formData.weightKg)
      });
      toast.success('Contribution submitted for review!');
      if (onSuccess) onSuccess();
      if (onClose) onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit contribution');
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/25 transition-all";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Weight */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-1.5">
          <FiPackage className="w-4 h-4" />
          Weight (kg) *
        </label>
        <input
          type="number"
          name="weightKg"
          value={formData.weightKg}
          onChange={handleChange}
          placeholder="e.g. 2.5"
          step="0.01"
          min="0.01"
          required
          className={inputClass}
        />
      </div>

      {/* Plastic Type */}
      <div>
        <label className="text-sm font-medium text-slate-300 mb-1.5 block">Plastic Type *</label>
        <select
          name="plasticType"
          value={formData.plasticType}
          onChange={handleChange}
          required
          className={inputClass}
        >
          {PLASTIC_TYPES.map(type => (
            <option key={type.value} value={type.value} className="bg-slate-800">
              {type.label} — {type.description}
            </option>
          ))}
        </select>
      </div>

      {/* Date */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-1.5">
          <FiCalendar className="w-4 h-4" />
          Date *
        </label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          max={new Date().toISOString().split('T')[0]}
          required
          className={inputClass}
        />
      </div>

      {/* Location */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-1.5">
          <FiMapPin className="w-4 h-4" />
          Location
        </label>
        <input
          type="text"
          name="location"
          value={formData.location}
          onChange={handleChange}
          placeholder="e.g. Mumbai, Maharashtra"
          className={inputClass}
        />
      </div>

      {/* Description */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-slate-300 mb-1.5">
          <FiFileText className="w-4 h-4" />
          Description
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Brief description of the collection..."
          rows={3}
          className={inputClass + " resize-none"}
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 rounded-lg gradient-primary text-white font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Submitting...' : 'Submit Contribution'}
      </button>
    </form>
  );
};

export default ContributionForm;
