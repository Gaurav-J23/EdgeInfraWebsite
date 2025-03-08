import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Lock, Key, Shield } from "lucide-react";

export default function SignOn() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-900 to-green-800 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Secure Single Sign-On Solutions
          </h1>
          <p className="text-xl max-w-2xl">
            Enterprise-grade authentication and identity management powered by xSignon.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6">
                <Lock className="w-12 h-12 mb-4 text-green-600" />
                <h3 className="text-xl font-bold mb-2">Single Sign-On</h3>
                <p className="text-gray-600">
                  Seamless authentication across all your applications and services.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <Key className="w-12 h-12 mb-4 text-green-600" />
                <h3 className="text-xl font-bold mb-2">Access Management</h3>
                <p className="text-gray-600">
                  Granular access control and user permission management.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <Shield className="w-12 h-12 mb-4 text-green-600" />
                <h3 className="text-xl font-bold mb-2">Identity Protection</h3>
                <p className="text-gray-600">
                  Advanced security measures to protect user identities.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Our SSO</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Enterprise Ready</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• SAML 2.0 Support</li>
                  <li>• OAuth 2.0 / OpenID Connect</li>
                  <li>• Multi-factor Authentication</li>
                  <li>• Directory Integration</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Developer Friendly</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Comprehensive APIs</li>
                  <li>• SDK Support</li>
                  <li>• Custom Workflows</li>
                  <li>• Detailed Documentation</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Secure Your Applications?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Get started with our SSO solutions today.
          </p>
          <Button size="lg" className="bg-green-600 hover:bg-green-700">
            Start Free Trial
          </Button>
        </div>
      </section>
    </div>
  );
}
