import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Globe, Cpu } from "lucide-react";
import Link from 'next/link';

export default function Consumer() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-900 to-purple-800 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Consumer Infrastructure Solutions
          </h1>
          <p className="text-xl max-w-2xl">
            Seamless, user-friendly infrastructure solutions designed for consumer applications and services.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6">
                <Users className="w-12 h-12 mb-4 text-purple-600" />
                <h3 className="text-xl font-bold mb-2">User Management</h3>
                <p className="text-gray-600">
                  Comprehensive user management with authentication and authorization.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <Globe className="w-12 h-12 mb-4 text-purple-600" />
                <h3 className="text-xl font-bold mb-2">Global Delivery</h3>
                <p className="text-gray-600">
                  Fast and reliable content delivery across global networks.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <Cpu className="w-12 h-12 mb-4 text-purple-600" />
                <h3 className="text-xl font-bold mb-2">Edge Computing</h3>
                <p className="text-gray-600">
                  Advanced edge computing capabilities for optimal performance.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Integration Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Easy Integration</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">API-First Design</h3>
                <p className="text-gray-600 mb-4">
                  RESTful APIs and SDKs for seamless integration with your applications.
                </p>
                <Button variant="outline">View Documentation</Button>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Developer Tools</h3>
                <p className="text-gray-600 mb-4">
                  Comprehensive development tools and resources for rapid implementation.
                </p>
                <Button variant="outline">Access Developer Portal</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Start Building Today</h2>
          <p className="text-xl text-gray-600 mb-8">
            Get started with our consumer infrastructure solutions.
          </p>
          <Link href="/become-provider">
            <Button size="lg" className="bg-purple-600 hover:bg-purple-700">
              Request Demo
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}