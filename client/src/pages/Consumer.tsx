import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Zap, Users, Globe } from "lucide-react";

export default function Consumer() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-green-900 text-white py-20">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Consumer Infrastructure Access
          </h1>
          <p className="text-xl max-w-2xl">
            Discover and deploy infrastructure built for developers and consumers alike.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6">
                <Zap className="w-12 h-12 mb-4 text-green-600" />
                <h3 className="text-xl font-bold mb-2">Quick Deploy</h3>
                <p className="text-gray-600">
                  Launch infrastructure in minutes with simple configuration steps.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <Users className="w-12 h-12 mb-4 text-green-600" />
                <h3 className="text-xl font-bold mb-2">Community Backed</h3>
                <p className="text-gray-600">
                  Tap into resources maintained and verified by the EdgeInfra community.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <Globe className="w-12 h-12 mb-4 text-green-600" />
                <h3 className="text-xl font-bold mb-2">Global Reach</h3>
                <p className="text-gray-600">
                  Access infrastructure from providers around the world.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Join the EdgeInfra Movement</h2>
          <p className="text-xl text-gray-600 mb-8">
            Start building on powerful, decentralized infrastructure today.
          </p>
          <a href="/become-provider">
            <Button size="lg">Become a Provider</Button>
          </a>
        </div>
      </section>
    </div>
  );
}
