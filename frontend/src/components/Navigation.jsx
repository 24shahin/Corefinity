import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setMegaMenuOpen(null);
  }, [location]);

  const toggleMenu = () => setIsOpen(!isOpen);

  const megaMenuData = {
    solutions: {
      title: 'Solutions',
      sections: [
        {
          heading: 'Platforms',
          items: [
            { name: 'Magento Hosting', link: '/magento-hosting', description: 'Enterprise e-commerce hosting' },
            { name: 'Laravel Hosting', link: '/laravel-hosting', description: 'Modern PHP framework hosting' },
            { name: 'WooCommerce Hosting', link: '/woocommerce-hosting', description: 'WordPress e-commerce optimized' },
            { name: 'WordPress Hosting', link: '/wordpress-hosting', description: 'Managed WordPress platform' }
          ]
        },
        {
          heading: 'Services',
          items: [
            { name: 'Cloud Hosting', link: '/cloud-hosting', description: 'Scalable cloud infrastructure' },
            { name: 'Dedicated Servers', link: '/dedicated-servers', description: 'High-performance servers' },
            { name: 'Migration Services', link: '/migration', description: 'Seamless site migration' }
          ]
        }
      ]
    },
    resources: {
      title: 'Resources',
      sections: [
        {
          heading: 'Support',
          items: [
            { name: 'Knowledge Base', link: '/knowledge-base', description: 'Help articles & guides' },
            { name: 'Documentation', link: '/docs', description: 'Technical documentation' },
            { name: 'Support Center', link: '/support', description: '24/7 expert support' }
          ]
        },
        {
          heading: 'Learn',
          items: [
            { name: 'Blog', link: '/blog', description: 'Latest news & updates' },
            { name: 'Case Studies', link: '/case-studies', description: 'Customer success stories' },
            { name: 'Webinars', link: '/webinars', description: 'Educational sessions' }
          ]
        }
      ]
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-md' : 'bg-white'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-blue-600">Corefinity</div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {/* Solutions Mega Menu */}
            <div 
              className="relative"
              onMouseEnter={() => setMegaMenuOpen('solutions')}
              onMouseLeave={() => setMegaMenuOpen(null)}
            >
              <button className="px-4 py-2 text-gray-700 hover:text-blue-600 font-medium flex items-center space-x-1 transition-colors">
                <span>Solutions</span>
                <ChevronDown className="h-4 w-4" />
              </button>
              {megaMenuOpen === 'solutions' && (
                <div className="absolute top-full left-0 w-screen max-w-2xl mt-2 bg-white shadow-xl rounded-lg border border-gray-100">
                  <div className="grid grid-cols-2 gap-8 p-8">
                    {megaMenuData.solutions.sections.map((section, idx) => (
                      <div key={idx}>
                        <h3 className="font-semibold text-gray-900 mb-4">{section.heading}</h3>
                        <ul className="space-y-3">
                          {section.items.map((item, itemIdx) => (
                            <li key={itemIdx}>
                              <Link 
                                to={item.link}
                                className="block p-2 rounded-md hover:bg-blue-50 transition-colors group"
                              >
                                <div className="font-medium text-gray-900 group-hover:text-blue-600">{item.name}</div>
                                <div className="text-sm text-gray-500">{item.description}</div>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Resources Mega Menu */}
            <div 
              className="relative"
              onMouseEnter={() => setMegaMenuOpen('resources')}
              onMouseLeave={() => setMegaMenuOpen(null)}
            >
              <button className="px-4 py-2 text-gray-700 hover:text-blue-600 font-medium flex items-center space-x-1 transition-colors">
                <span>Resources</span>
                <ChevronDown className="h-4 w-4" />
              </button>
              {megaMenuOpen === 'resources' && (
                <div className="absolute top-full left-0 w-screen max-w-2xl mt-2 bg-white shadow-xl rounded-lg border border-gray-100">
                  <div className="grid grid-cols-2 gap-8 p-8">
                    {megaMenuData.resources.sections.map((section, idx) => (
                      <div key={idx}>
                        <h3 className="font-semibold text-gray-900 mb-4">{section.heading}</h3>
                        <ul className="space-y-3">
                          {section.items.map((item, itemIdx) => (
                            <li key={itemIdx}>
                              <Link 
                                to={item.link}
                                className="block p-2 rounded-md hover:bg-blue-50 transition-colors group"
                              >
                                <div className="font-medium text-gray-900 group-hover:text-blue-600">{item.name}</div>
                                <div className="text-sm text-gray-500">{item.description}</div>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link to="/agency" className="px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Agency
            </Link>
            <Link to="/pricing" className="px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Pricing
            </Link>
            <Link to="/about" className="px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition-colors">
              About
            </Link>
            <Link to="/contact" className="px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition-colors">
              Contact
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <Button variant="outline" asChild>
              <Link to="/login">Login</Link>
            </Button>
            <Button asChild className="bg-blue-600 hover:bg-blue-700">
              <Link to="/contact">Get Started</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden p-2 text-gray-700 hover:text-blue-600"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100">
          <div className="px-4 py-6 space-y-4">
            <div>
              <button 
                onClick={() => setMegaMenuOpen(megaMenuOpen === 'solutions' ? null : 'solutions')}
                className="flex items-center justify-between w-full text-left font-medium text-gray-900 py-2"
              >
                Solutions
                <ChevronDown className={`h-4 w-4 transition-transform ${megaMenuOpen === 'solutions' ? 'rotate-180' : ''}`} />
              </button>
              {megaMenuOpen === 'solutions' && (
                <div className="mt-2 pl-4 space-y-2">
                  {megaMenuData.solutions.sections.map((section, idx) => (
                    <div key={idx} className="space-y-2">
                      <div className="font-medium text-sm text-gray-500 mt-3">{section.heading}</div>
                      {section.items.map((item, itemIdx) => (
                        <Link key={itemIdx} to={item.link} className="block py-2 text-gray-700 hover:text-blue-600">
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            <div>
              <button 
                onClick={() => setMegaMenuOpen(megaMenuOpen === 'resources' ? null : 'resources')}
                className="flex items-center justify-between w-full text-left font-medium text-gray-900 py-2"
              >
                Resources
                <ChevronDown className={`h-4 w-4 transition-transform ${megaMenuOpen === 'resources' ? 'rotate-180' : ''}`} />
              </button>
              {megaMenuOpen === 'resources' && (
                <div className="mt-2 pl-4 space-y-2">
                  {megaMenuData.resources.sections.map((section, idx) => (
                    <div key={idx} className="space-y-2">
                      <div className="font-medium text-sm text-gray-500 mt-3">{section.heading}</div>
                      {section.items.map((item, itemIdx) => (
                        <Link key={itemIdx} to={item.link} className="block py-2 text-gray-700 hover:text-blue-600">
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <Link to="/agency" className="block py-2 font-medium text-gray-900">Agency</Link>
            <Link to="/pricing" className="block py-2 font-medium text-gray-900">Pricing</Link>
            <Link to="/about" className="block py-2 font-medium text-gray-900">About</Link>
            <Link to="/contact" className="block py-2 font-medium text-gray-900">Contact</Link>
            
            <div className="pt-4 space-y-3 border-t border-gray-100">
              <Button variant="outline" className="w-full" asChild>
                <Link to="/login">Login</Link>
              </Button>
              <Button className="w-full bg-blue-600 hover:bg-blue-700" asChild>
                <Link to="/contact">Get Started</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;