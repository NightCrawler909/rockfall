import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ExportReport = ({ results, isVisible, onClose }) => {
  const [exportOptions, setExportOptions] = useState({
    format: 'pdf',
    includeCharts: true,
    includeComparison: true,
    includeSensitivity: false,
    recipientEmail: '',
    companyName: '',
    contactName: '',
    customNotes: ''
  });

  const [isExporting, setIsExporting] = useState(false);

  if (!isVisible || !results) return null;

  const formatOptions = [
    { value: 'pdf', label: 'PDF Report' },
    { value: 'excel', label: 'Excel Spreadsheet' },
    { value: 'powerpoint', label: 'PowerPoint Presentation' },
    { value: 'email', label: 'Email Summary' }
  ];

  const handleExport = async () => {
    setIsExporting(true);
    
    // Simulate export process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // In a real implementation, this would generate and download the report
    console.log('Exporting report with options:', exportOptions);
    
    setIsExporting(false);
    onClose();
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })?.format(amount);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl geological-shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 lg:p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 mining-gradient rounded-lg flex items-center justify-center">
                <Icon name="FileText" size={20} color="white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-primary">Export ROI Report</h2>
                <p className="text-sm text-text-secondary">Generate professional report for stakeholders</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-text-secondary hover:text-primary hover:bg-muted industrial-transition"
            >
              <Icon name="X" size={20} />
            </button>
          </div>

          {/* Report Preview */}
          <div className="bg-muted rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-primary mb-3">Report Summary</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-text-secondary">Total 5-Year Savings:</span>
                <span className="ml-2 font-semibold text-success">{formatCurrency(results?.totalSavings)}</span>
              </div>
              <div>
                <span className="text-text-secondary">Break-even Period:</span>
                <span className="ml-2 font-semibold text-accent">{results?.breakEvenMonths} months</span>
              </div>
              <div>
                <span className="text-text-secondary">ROI (3 Years):</span>
                <span className="ml-2 font-semibold text-primary">{results?.roi3Year?.toFixed(1)}%</span>
              </div>
              <div>
                <span className="text-text-secondary">Lives Protected:</span>
                <span className="ml-2 font-semibold text-secondary">{results?.livesProtected} annually</span>
              </div>
            </div>
          </div>

          {/* Export Options */}
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Select
                label="Export Format"
                description="Choose your preferred format"
                options={formatOptions}
                value={exportOptions?.format}
                onChange={(value) => setExportOptions(prev => ({ ...prev, format: value }))}
                required
              />

              <Input
                label="Company Name"
                type="text"
                description="For report header"
                value={exportOptions?.companyName}
                onChange={(e) => setExportOptions(prev => ({ ...prev, companyName: e?.target?.value }))}
                placeholder="Your Mining Company"
              />

              <Input
                label="Contact Name"
                type="text"
                description="Report prepared for"
                value={exportOptions?.contactName}
                onChange={(e) => setExportOptions(prev => ({ ...prev, contactName: e?.target?.value }))}
                placeholder="John Smith"
              />

              <Input
                label="Email Address"
                type="email"
                description="Send copy to email (optional)"
                value={exportOptions?.recipientEmail}
                onChange={(e) => setExportOptions(prev => ({ ...prev, recipientEmail: e?.target?.value }))}
                placeholder="john@miningcompany.com"
              />
            </div>

            {/* Content Options */}
            <div>
              <h4 className="font-semibold text-primary mb-4">Report Content</h4>
              <div className="space-y-3">
                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={exportOptions?.includeCharts}
                    onChange={(e) => setExportOptions(prev => ({ ...prev, includeCharts: e?.target?.checked }))}
                    className="w-4 h-4 text-accent border-border rounded focus:ring-accent"
                  />
                  <div>
                    <span className="text-sm font-medium text-primary">Include Charts & Graphs</span>
                    <p className="text-xs text-text-secondary">ROI timeline and comparison visualizations</p>
                  </div>
                </label>

                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={exportOptions?.includeComparison}
                    onChange={(e) => setExportOptions(prev => ({ ...prev, includeComparison: e?.target?.checked }))}
                    className="w-4 h-4 text-accent border-border rounded focus:ring-accent"
                  />
                  <div>
                    <span className="text-sm font-medium text-primary">Include Comparison Tables</span>
                    <p className="text-xs text-text-secondary">Current vs projected performance metrics</p>
                  </div>
                </label>

                <label className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={exportOptions?.includeSensitivity}
                    onChange={(e) => setExportOptions(prev => ({ ...prev, includeSensitivity: e?.target?.checked }))}
                    className="w-4 h-4 text-accent border-border rounded focus:ring-accent"
                  />
                  <div>
                    <span className="text-sm font-medium text-primary">Include Sensitivity Analysis</span>
                    <p className="text-xs text-text-secondary">Risk factors and scenario planning</p>
                  </div>
                </label>
              </div>
            </div>

            {/* Custom Notes */}
            <div>
              <label className="block text-sm font-medium text-primary mb-2">
                Custom Notes (Optional)
              </label>
              <textarea
                value={exportOptions?.customNotes}
                onChange={(e) => setExportOptions(prev => ({ ...prev, customNotes: e?.target?.value }))}
                placeholder="Add any specific notes or requirements for your stakeholders..."
                rows={3}
                className="w-full px-3 py-2 border border-border rounded-lg text-sm text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent industrial-transition"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                variant="default"
                size="lg"
                loading={isExporting}
                iconName="Download"
                iconPosition="left"
                onClick={handleExport}
                className="flex-1"
              >
                {isExporting ? 'Generating Report...' : 'Generate & Download'}
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                onClick={onClose}
                iconName="X"
                iconPosition="left"
              >
                Cancel
              </Button>
            </div>

            {/* Additional Options */}
            <div className="bg-accent/5 rounded-lg p-4 border border-accent/20">
              <div className="flex items-start space-x-3">
                <Icon name="Lightbulb" size={16} className="text-accent mt-0.5" />
                <div>
                  <h4 className="font-medium text-primary mb-2">Need a Custom Presentation?</h4>
                  <p className="text-sm text-text-secondary mb-3">
                    Our team can create a tailored presentation for your board meeting or stakeholder review.
                  </p>
                  <Button variant="outline" size="sm" iconName="Calendar" iconPosition="left">
                    Schedule Consultation
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportReport;