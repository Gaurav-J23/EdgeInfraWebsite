import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Lock, AlertTriangle, Shield } from "lucide-react";

export default function Security() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-900 to-red-800 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Enterprise Security Solutions
          </h1>
          <p className="text-xl max-w-2xl">
            Comprehensive security measures to protect your infrastructure and data.
          </p>
        </div>
      </section>

      {/* Core Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6">
                <ShieldCheck className="w-12 h-12 mb-4 text-red-600" />
                <h3 className="text-xl font-bold mb-2">Threat Protection</h3>
                <p className="text-gray-600">
                  Advanced threat detection and prevention systems.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <Lock className="w-12 h-12 mb-4 text-red-600" />
                <h3 className="text-xl font-bold mb-2">Data Encryption</h3>
                <p className="text-gray-600">
                  End-to-end encryption for data at rest and in transit.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <AlertTriangle className="w-12 h-12 mb-4 text-red-600" />
                <h3 className="text-xl font-bold mb-2">Incident Response</h3>
                <p className="text-gray-600">
                  24/7 monitoring and rapid incident response capabilities.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Security Layers Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Comprehensive Security</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Infrastructure Security</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• DDoS Protection</li>
                  <li>• Network Security</li>
                  <li>• Firewall Management</li>
                  <li>• Access Control</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Application Security</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• Web Application Firewall</li>
                  <li>• API Security</li>
                  <li>• Vulnerability Scanning</li>
                  <li>• Security Audits</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Compliance Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Compliance & Certifications</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6 text-center">
                <Shield className="w-12 h-12 mx-auto mb-4 text-gray-600" />
                <h3 className="text-xl font-bold mb-2">ISO 27001</h3>
                <p className="text-gray-600">
                  Information security management system certification.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <Shield className="w-12 h-12 mx-auto mb-4 text-gray-600" />
                <h3 className="text-xl font-bold mb-2">SOC 2</h3>
                <p className="text-gray-600">
                  Service organization control compliance.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <Shield className="w-12 h-12 mx-auto mb-4 text-gray-600" />
                <h3 className="text-xl font-bold mb-2">GDPR</h3>
                <p className="text-gray-600">
                  European data protection regulation compliance.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Secure Your Infrastructure</h2>
          <p className="text-xl text-gray-600 mb-8">
            Learn how our security solutions can protect your business.
          </p>
          <Button size="lg" className="bg-red-600 hover:bg-red-700">
            Schedule Security Assessment
          </Button>
        </div>
      </section>
    </div>
  );
}
