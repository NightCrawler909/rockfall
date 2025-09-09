import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const CalculatorForm = ({ onCalculate, isCalculating }) => {
  const [formData, setFormData] = useState({
    mineType: '',
    operationSize: '',
    workforce: '',
    currentIncidents: '',
    monitoringCosts: '',
    insurancePremium: '',
    downtime: '',
    complianceFines: ''
  });

  const [errors, setErrors] = useState({});

  const mineTypeOptions = [
    { value: 'underground', label: 'Underground Mining' },
    { value: 'surface', label: 'Surface Mining' },
    { value: 'quarry', label: 'Quarry Operations' },
    { value: 'coal', label: 'Coal Mining' },
    { value: 'metal', label: 'Metal Ore Mining' }
  ];

  const operationSizeOptions = [
    { value: 'small', label: 'Small (< 100 employees)' },
    { value: 'medium', label: 'Medium (100-500 employees)' },
    { value: 'large', label: 'Large (500-1000 employees)' },
    { value: 'enterprise', label: 'Enterprise (1000+ employees)' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.mineType) newErrors.mineType = 'Please select mine type';
    if (!formData?.operationSize) newErrors.operationSize = 'Please select operation size';
    if (!formData?.workforce || formData?.workforce <= 0) newErrors.workforce = 'Please enter valid workforce number';
    if (!formData?.currentIncidents || formData?.currentIncidents < 0) newErrors.currentIncidents = 'Please enter current incident rate';
    if (!formData?.monitoringCosts || formData?.monitoringCosts <= 0) newErrors.monitoringCosts = 'Please enter current monitoring costs';
    if (!formData?.insurancePremium || formData?.insurancePremium <= 0) newErrors.insurancePremium = 'Please enter insurance premium';
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validateForm()) {
      onCalculate(formData);
    }
  };

  const resetForm = () => {
    setFormData({
      mineType: '',
      operationSize: '',
      workforce: '',
      currentIncidents: '',
      monitoringCosts: '',
      insurancePremium: '',
      downtime: '',
      complianceFines: ''
    });
    setErrors({});
  };

  return (
    <div className="bg-white rounded-xl geological-shadow-lg p-6 lg:p-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 mining-gradient rounded-lg flex items-center justify-center">
            <Icon name="Calculator" size={20} color="white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-primary">Operation Parameters</h2>
            <p className="text-sm text-text-secondary">Enter your mining operation details</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={resetForm}>
          <Icon name="RotateCcw" size={16} className="mr-2" />
          Reset
        </Button>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Select
            label="Mine Type"
            description="Select your primary mining operation type"
            options={mineTypeOptions}
            value={formData?.mineType}
            onChange={(value) => handleInputChange('mineType', value)}
            error={errors?.mineType}
            required
            placeholder="Choose mine type"
          />

          <Select
            label="Operation Size"
            description="Select based on total workforce"
            options={operationSizeOptions}
            value={formData?.operationSize}
            onChange={(value) => handleInputChange('operationSize', value)}
            error={errors?.operationSize}
            required
            placeholder="Choose operation size"
          />

          <Input
            label="Total Workforce"
            type="number"
            description="Number of employees across all shifts"
            value={formData?.workforce}
            onChange={(e) => handleInputChange('workforce', e?.target?.value)}
            error={errors?.workforce}
            required
            placeholder="e.g., 250"
            min="1"
          />

          <Input
            label="Current Safety Incidents (Annual)"
            type="number"
            description="Total safety incidents per year"
            value={formData?.currentIncidents}
            onChange={(e) => handleInputChange('currentIncidents', e?.target?.value)}
            error={errors?.currentIncidents}
            required
            placeholder="e.g., 12"
            min="0"
          />

          <Input
            label="Current Monitoring Costs (Annual)"
            type="number"
            description="Existing safety monitoring expenses (USD)"
            value={formData?.monitoringCosts}
            onChange={(e) => handleInputChange('monitoringCosts', e?.target?.value)}
            error={errors?.monitoringCosts}
            required
            placeholder="e.g., 150000"
            min="1"
          />

          <Input
            label="Insurance Premium (Annual)"
            type="number"
            description="Current safety insurance costs (USD)"
            value={formData?.insurancePremium}
            onChange={(e) => handleInputChange('insurancePremium', e?.target?.value)}
            error={errors?.insurancePremium}
            required
            placeholder="e.g., 75000"
            min="1"
          />

          <Input
            label="Downtime Hours (Annual)"
            type="number"
            description="Hours lost due to safety incidents (optional)"
            value={formData?.downtime}
            onChange={(e) => handleInputChange('downtime', e?.target?.value)}
            placeholder="e.g., 480"
            min="0"
          />

          <Input
            label="Compliance Fines (Annual)"
            type="number"
            description="Safety-related penalties and fines (USD, optional)"
            value={formData?.complianceFines}
            onChange={(e) => handleInputChange('complianceFines', e?.target?.value)}
            placeholder="e.g., 25000"
            min="0"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <Button
            type="submit"
            variant="default"
            size="lg"
            loading={isCalculating}
            iconName="TrendingUp"
            iconPosition="left"
            className="flex-1"
          >
            Calculate ROI Impact
          </Button>
          
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={resetForm}
            iconName="RefreshCw"
            iconPosition="left"
          >
            Clear Form
          </Button>
        </div>

        <div className="bg-muted rounded-lg p-4 mt-6">
          <div className="flex items-start space-x-3">
            <Icon name="Info" size={16} className="text-accent mt-0.5" />
            <div className="text-sm text-text-secondary">
              <p className="font-medium text-primary mb-1">Calculation Methodology</p>
              <p>Our ROI calculator uses industry benchmarks, RockGuard AI's proven performance metrics, and your specific operational parameters to generate accurate projections. Results include accident reduction rates, cost savings, and implementation timelines.</p>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CalculatorForm;