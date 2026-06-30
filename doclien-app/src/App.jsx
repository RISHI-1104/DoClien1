import React from 'react';
import MobileBlocker from './components/layout/MobileBlocker';
import Button from './components/shared/Button';
import Card from './components/shared/Card';
import Input from './components/forms/Input';

function App() {
  return (
    <MobileBlocker>
      <div className="min-h-screen p-12">
        <h1 className="text-4xl font-bold mb-8 text-brand-navy">DOCLIEN Design System Test</h1>
        
        <div className="grid grid-cols-2 gap-8">
          
          {/* Neumorphic Section */}
          <div className="flex flex-col gap-6">
            <h2 className="text-2xl font-semibold mb-4 text-brand-purple">Neumorphism</h2>
            
            <Card>
              <h3 className="font-semibold mb-4 text-lg">Neumorphic Card</h3>
              <p className="text-brand-charcoal opacity-80 mb-6">
                This is a standard neumorphic container. It uses the light shadow to stand out.
              </p>
              
              <div className="flex gap-4 mb-6">
                <Button variant="primary">Primary Action</Button>
                <Button variant="secondary">Secondary</Button>
              </div>

              <Input 
                label="Email Address" 
                placeholder="admin@doclien.com" 
                type="email" 
              />
            </Card>
          </div>

          {/* Glassmorphism Section */}
          <div className="flex flex-col gap-6 relative">
            {/* Background elements to show off the glass blur */}
            <div className="absolute top-10 left-10 w-32 h-32 bg-brand-purple rounded-full blur-2xl opacity-50"></div>
            <div className="absolute bottom-10 right-10 w-48 h-48 bg-brand-yellow rounded-full blur-2xl opacity-40"></div>

            <h2 className="text-2xl font-semibold mb-4 text-brand-purple relative z-10">Glassmorphism</h2>
            
            <Card variant="glass" className="relative z-10 border border-white/20">
              <h3 className="font-semibold mb-4 text-lg text-white">Liquid Glass Card</h3>
              <p className="text-white opacity-80 mb-6">
                This card uses backdrop blur to create depth and layering.
              </p>
              
              <div className="flex gap-4">
                <Button variant="glass" className="text-white border border-white/30">
                  Glass Button
                </Button>
              </div>
            </Card>
          </div>

        </div>
      </div>
    </MobileBlocker>
  );
}

export default App;
