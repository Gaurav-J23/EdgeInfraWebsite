import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SiBlockchaindotcom, SiOpenid, SiReact } from "react-icons/si";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
          <section className="bg-gradient-to-r from-blue-800 to-blue-950 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Powering Next-Gen Infrastructure
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            Your gateway to secure, reliable provider and consumer infrastructure solutions.
          </p>
          <Link href="/provider">
            <Button size="lg" className="bg-white text-gray-900 hover:bg-gray-100">
              Explore Our Solutions
            </Button>
          </Link>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-grey-300">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Infrastructure</h3>
                <p className="text-gray-600 mb-4">
                  Scalable and reliable infrastructure solutions for modern applications.
                </p>
                <Link href="/provider">
                  <Button variant="outline" className="w-full">Learn More</Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Consumer Solutions</h3>
                <p className="text-gray-600 mb-4">
                  User-friendly interfaces and services for end-user applications.
                </p>
                <Link href="/consumer">
                  <Button variant="outline" className="w-full">Learn More</Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4">Security</h3>
                <p className="text-gray-600 mb-4">
                  Enterprise-grade security solutions to protect your data and services.
                </p>
                <Link href="/security">
                  <Button variant="outline" className="w-full">Learn More</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Partners Section - Dark Theme */}
        <section className="bg-gradient-to-r from-slate-800 to-blue-950 text-white py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-white">Our Technology Partners</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="bg-gray-900 text-white">
              <CardContent className="p-6 text-center">
                <SiOpenid className="w-12 h-12 mx-auto mb-4 text-blue-400" />
                <h3 className="text-xl font-bold mb-2">xSignon</h3>
                <p className="text-gray-300 mb-4">
                  Secure identity management and single sign-on solutions for enterprise applications.
                </p>
                <a 
                  href="https://xsignon.com" 
                  target="_blank" 
                  rel="noopener"
                  className="text-blue-400 hover:text-blue-200 font-semibold"
                >
                  Learn More →
                </a>
              </CardContent>
            </Card>

            <Card className="bg-gray-900 text-white">
              <CardContent className="p-6 text-center">
                <SiBlockchaindotcom className="w-12 h-12 mx-auto mb-4 text-green-400" />
                <h3 className="text-xl font-bold mb-2">Rubix</h3>
                <p className="text-gray-300 mb-4">
                  Enterprise blockchain platform enabling secure and efficient transactions.
                </p>
                <a 
                  href="https://rubix.net" 
                  target="_blank" 
                  rel="noopener"
                  className="text-green-400 hover:text-green-200 font-semibold"
                >
                  Learn More →
                </a>
              </CardContent>
            </Card>

            <Card className="bg-gray-900 text-white">
              <CardContent className="p-6 text-center">
                <SiReact className="w-12 h-12 mx-auto mb-4 text-purple-400" />
                <h3 className="text-xl font-bold mb-2">Trie Network</h3>
                <p className="text-gray-300 mb-4">
                  Decentralized network infrastructure for next-generation applications.
                </p>
                <a 
                  href="https://www.trie.network" 
                  target="_blank" 
                  rel="noopener"
                  className="text-purple-400 hover:text-purple-200 font-semibold"
                >
                  Learn More →
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

