import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Server, Shield, Zap } from "lucide-react";

export default function Provider() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-blue-900 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Enterprise Infrastructure Solutions
          </h1>
          <p className="text-xl max-w-2xl">
            Reliable, scalable, and secure infrastructure services for your business needs.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6">
                <Server className="w-12 h-12 mb-4 text-blue-600" />
                <h3 className="text-xl font-bold mb-2">Cloud Infrastructure</h3>
                <p className="text-gray-600">
                  Scalable cloud solutions with high availability and performance.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <Shield className="w-12 h-12 mb-4 text-blue-600" />
                <h3 className="text-xl font-bold mb-2">Security Framework</h3>
                <p className="text-gray-600">
                  Enterprise-grade security with advanced threat protection.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <Zap className="w-12 h-12 mb-4 text-blue-600" />
                <h3 className="text-xl font-bold mb-2">Performance Optimization</h3>
                <p className="text-gray-600">
                  Optimized infrastructure for maximum performance and efficiency.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Contact our team to learn more about our provider solutions.
          </p>
          <a href="/become-buyer">
            <Button size="lg">Become a Buyer</Button>
          </a>
        </div>
      </section>
    </div>
  );
}
