import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RoleSelector = ({ selectedRole, onRoleSelect, onContinue }) => {
  const roles = [
    {
      id: 'safety-manager',
      title: 'Safety Manager',
      description: 'Monitor workforce safety, track incidents, and manage emergency protocols',
      icon: 'Shield',
      color: 'bg-success',
      features: ['Real-time safety alerts', 'Incident tracking', 'Emergency protocols', 'Compliance reporting']
    },
    {
      id: 'operations-director',
      title: 'Operations Director',
      description: 'Oversee mining operations, optimize productivity, and manage resources',
      icon: 'Settings',
      color: 'bg-primary',
      features: ['Production metrics', 'Resource allocation', 'Equipment status', 'Performance analytics']
    },
    {
      id: 'technical-specialist',
      title: 'Technical Specialist',
      description: 'Analyze geological data, monitor sensors, and validate AI predictions',
      icon: 'Cpu',
      color: 'bg-accent',
      features: ['Geological analysis', 'Sensor diagnostics', 'AI model insights', 'Technical reports']
    }
  ];

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-6xl">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <div className="w-16 h-16 mining-gradient rounded-xl flex items-center justify-center">
              <Icon name="Monitor" size={32} color="white" strokeWidth={2} />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-primary mb-4">
            Interactive Dashboard Demo
          </h1>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Experience RockGuard AI's monitoring interface through role-based access. 
            Choose your role to see a customized dashboard view with relevant data and controls.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {roles?.map((role) => (
            <div
              key={role?.id}
              className={`relative bg-card border-2 rounded-xl p-8 cursor-pointer industrial-transition ${
                selectedRole === role?.id
                  ? 'border-secondary geological-shadow-lg scale-105'
                  : 'border-border hover:border-accent hover:geological-shadow'
              }`}
              onClick={() => onRoleSelect(role?.id)}
            >
              <div className="text-center mb-6">
                <div className={`w-16 h-16 ${role?.color} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                  <Icon name={role?.icon} size={28} color="white" strokeWidth={2} />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-2">{role?.title}</h3>
                <p className="text-text-secondary">{role?.description}</p>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-primary text-sm uppercase tracking-wide">
                  Key Features
                </h4>
                {role?.features?.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-secondary rounded-full flex-shrink-0" />
                    <span className="text-sm text-text-secondary">{feature}</span>
                  </div>
                ))}
              </div>

              {selectedRole === role?.id && (
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                  <Icon name="Check" size={16} color="white" strokeWidth={3} />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button
            variant="default"
            size="lg"
            onClick={onContinue}
            disabled={!selectedRole}
            className="bg-secondary hover:bg-secondary/90 px-8"
          >
            <Icon name="ArrowRight" size={20} className="mr-2" />
            Enter Dashboard
          </Button>
          <p className="text-sm text-text-secondary mt-4">
            Demo uses realistic mining data and scenarios for authentic experience
          </p>
        </div>
      </div>
    </div>
  );
};

export default RoleSelector;