import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { ShoppingCart, CheckCircle2, Zap, Shield, TrendingUp, ArrowRight } from 'lucide-react';
import { solutions, caseStudies, pricingTiers } from '../mock';

const MagentoHostingPage = () => {
  const magentoSolution = solutions.find(s => s.id === 'magento');
  const magentoCase = caseStudies.find(c => c.client === 'Leicester City FC');

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center">
                  <ShoppingCart className="h-8 w-8 text-white" />
                </div>
                <Badge className="bg-blue-100 text-blue-700 text-base px-4 py-1">
                  Magento Certified
                </Badge>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                {magentoSolution.name}
              </h1>
              <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
                {magentoSolution.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="text-lg px-8 py-6 bg-blue-600 hover:bg-blue-700" asChild>
                  <Link to="/contact">Get Started</Link>
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8 py-6" asChild>
                  <Link to="/contact">Request Quote</Link>
                </Button>
              </div>
            </div>
            <div className="flex-1">
              <div className="grid grid-cols-2 gap-6">
                <Card className="border-none shadow-lg bg-white">
                  <CardHeader>
                    <Zap className="h-8 w-8 text-blue-600 mb-2" />
                    <CardTitle className="text-3xl">{magentoSolution.performance.speed}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">Average Speed Improvement</p>
                  </CardContent>
                </Card>
                <Card className="border-none shadow-lg bg-white">
                  <CardHeader>
                    <Shield className="h-8 w-8 text-green-600 mb-2" />
                    <CardTitle className="text-3xl">{magentoSolution.performance.uptime}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">Uptime Guarantee</p>
                  </CardContent>
                </Card>
                <Card className="border-none shadow-lg bg-white col-span-2">
                  <CardHeader>
                    <TrendingUp className="h-8 w-8 text-purple-600 mb-2" />
                    <CardTitle className="text-2xl">{magentoSolution.performance.support}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">From Magento Certified Engineers</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Magento-Optimized Infrastructure
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our platform is specifically tuned for Magento's unique requirements.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {magentoSolution.features.map((feature, index) => (
              <Card key={index} className="border-2 border-gray-100 hover:border-blue-500 transition-all shadow-md">
                <CardHeader>
                  <CheckCircle2 className="h-8 w-8 text-blue-600 mb-3" />
                  <CardTitle className="text-xl">{feature}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Enterprise-grade {feature.toLowerCase()} designed specifically for Magento stores.
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Flexible Pricing Plans
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the perfect plan for your Magento store's needs.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingTiers.map((tier, index) => (
              <Card key={index} className={`border-2 transition-all shadow-lg ${
                tier.popular ? 'border-blue-500 shadow-xl scale-105' : 'border-gray-100'
              }`}>
                <CardHeader>
                  {tier.popular && (
                    <Badge className="mb-4 bg-blue-600 text-white w-fit">Most Popular</Badge>
                  )}
                  <CardTitle className="text-2xl">{tier.name}</CardTitle>
                  <CardDescription className="text-base">{tier.description}</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-gray-900">
                      {tier.price === 'Custom' ? tier.price : `$${tier.price}`}
                    </span>
                    {tier.period && <span className="text-gray-600">/{tier.period}</span>}
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {tier.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className={`w-full ${
                      tier.popular ? 'bg-blue-600 hover:bg-blue-700' : ''
                    }`}
                    variant={tier.popular ? 'default' : 'outline'}
                    asChild
                  >
                    <Link to="/contact">Get Started</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study */}
      {magentoCase && (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Success Story: {magentoCase.client}
              </h2>
              <Badge className="text-base px-4 py-1">{magentoCase.industry}</Badge>
            </div>
            <Card className="border-none shadow-xl bg-gradient-to-br from-blue-50 to-white">
              <CardHeader>
                <CardTitle className="text-2xl">The Challenge</CardTitle>
                <CardDescription className="text-lg text-gray-700 mt-2">
                  {magentoCase.challenge}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Our Solution</h3>
                  <p className="text-gray-700">{magentoCase.solution}</p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">The Results</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {magentoCase.results.map((result, idx) => (
                      <Card key={idx} className="border-2 border-blue-100 bg-white">
                        <CardContent className="pt-6">
                          <CheckCircle2 className="h-8 w-8 text-green-600 mb-2" />
                          <p className="text-gray-900 font-medium">{result}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Supercharge Your Magento Store?
          </h2>
          <p className="text-xl text-blue-100 mb-10">
            Get started with Corefinity's Magento hosting and experience the difference.
            Free migration included.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8 py-6 bg-white text-blue-600 hover:bg-gray-100" asChild>
              <Link to="/contact">Start Free Migration</Link>
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 text-white border-white hover:bg-blue-700" asChild>
              <Link to="/contact">Talk to an Expert</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MagentoHostingPage;